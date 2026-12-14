---
slug: physics-u10-oscillations-waves-and-sound
stage: review
verdict: needs-revision
previous: lesson-specifications/reports/physics-u10-oscillations-waves-and-sound-implementation.md
reviewed_on: 2026-12-14
---

# Review: Good Vibrations

**Spec:** `lesson-specifications/approved/physics/physics-u10-oscillations-waves-and-sound.md` · **Lab:** `learning-lab/good-vibrations/` · **Rubric:** `curriculum/review-rubric.md`

The lab was committed by the owner (4ccf2445) before this review. The review reads the working tree.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | The spec's A10.1 script reproduces A10.2 exactly (2473 checks). An independent review script recomputes every bank value with its own formulas, plus final rounds A and D and all 179 practice-sheet items. The lab's answers match everywhere: 3758 checks, 0 failed. |
| 2 | Answer keys and checking | NEEDS REVISION | Checkers were run on every item (right answer, 3 s.f., the full value, the bare number, every trap, a random wrong value and a wrong-kind unit), and all behave. Two items break "hints don't give away the answer before the third": `bm-res-speed` (I1) and final round D's `f-bm-damp` (I2). |
| 3 | Instructional quality | PASS | All four lessons follow the framework sequence (hook, objectives, simple and advanced cards, predict, worked examples with different numbers, bench, guided practice, knowledge check, practice sheet, written note, badge). Difficulty rises, and every trap names an A8 misconception. |
| 4 | Sport authenticity and honesty | PASS | Every lab fact matches brief F1–F22. 11 of 12 source pages re-opened confirm their quotes; PubMed (F13, F14) is behind a cookie gate. The five disclaimers and the truing caution are word for word and placed (check-site). There is no setup, riding or hearing advice, no maker is named, and the team is labelled fictional. |
| 5 | Curriculum alignment | PASS | 18 of 18 skills are tracked by `questionKinds()` and listed in `activities.mjs`. There are 100 kinds, matching `curriculum.sql`. The standards links (NGSS HS-PS4-1, AP Physics 1 and 2) return 200. |
| 6 | Functionality | PASS | Lab tests 2543/0, `waves.js` 28/0, check-site 842/842, 59 offline suites passed. The four topic pages open `#bounce`, `#bumps`, `#spokes` and `#buzz`. The browser walk-through passed 43/43, with no page errors. |
| 7 | Accessibility | PASS | Sliders work by keyboard and keep focus. Every bench has a text description. The three damper traces differ by solid, dashed and dotted lines, not by colour alone. Reduced motion is handled on every bench. At 390 px there is no sideways scroll, controls are at least 44 px and labels at least 13 px. |
| 8 | Student experience | PASS | One test day, one bike and four benches lead to a Test Sheet. The tone is encouraging. The time estimate is 4 × 35 + 20 + 10 minutes, about 3 hours. Nits N1–N2. |

**Overall verdict: NEEDS REVISION.** Category 2 needs revision, and no category fails. Both findings are small, and both are spec wording or spec numbers, so each needs a short spec addendum before the build changes.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| I1 | important | 2 | `logic/questions.js:229` (`bm-res-speed`); spec A7 row, line 408 | Hint 2 gives the answer. The bumps are 1.0 m apart, so v = f × 1.0 has the same number as the given frequency, and hint 2 says "Set it to 2.52." | Take one hint and type "2.52 m/s": it is marked right, without ever multiplying by the spacing. | Spec Addendum 1: hint 2 → "v = f × d: speed is frequency times spacing." Hint 3 stays "v = 2.52 × 1.0." Add to the solution: "Over 1.0 m bumps the number stays the same; the unit changes from Hz to m/s." |
| I2 | important | 2 | Final round D, `f-bm-damp` (spec A9/A10: "4.0 J, 0.25, 2 → 0.250 J") | The answer equals the fraction kept per cycle (4 × 0.25² = 0.25), so hints 1 ("× 0.25") and 2 ("× 0.25²") print the answer. A student who types the given 0.25 is also marked right. | Round D: type "0.25 J" straight from the prompt's "keeping 25%": it is marked right. | Spec Addendum 1: round D becomes 4.8 J, keeps 0.25, 2 cycles → **0.300 J** (traps: one-step 1.2 J, multiplied 2.4 J). This repeats no worked example (6.0 J, 0.50), and its window is clear of round D's other energy answer (6.125 J). |
| N1 | nit | 8 | `good-vibrations.js`, Lesson 4 | The sound note appears three times in the page: before the decibel items, right after them, and after the knowledge check. It also sits beside the meter and beside every "Hear it", so it reads as repetition. | In Lesson 4 the same sentence appears five times on screen. | Keep it before the decibel items, on the meter and beside "Hear it". Drop the copy right after the decibel items, and the one after the knowledge check. Adjust check-site's placement check if it counts these copies. |
| N2 | nit | 8 | `logic/model.js:41` | `FICTION_NOTE` is exported but used nowhere; the lab uses `TEAM_NOTE` and `SETUP_NOTE`. | — | Delete it. |
| N3 | nit (kit, pre-existing) | 2 | `lesson-kit/quantity.js` | A spelled-out unit ("4.5 joules") isn't read; it's marked unreadable and not counted. "J" works. Every lab using the kit behaves the same way. | "4.5 joules" in `bn-energy` → "Type a number and its unit". | Optional, outside this lab: add spelled-out unit names (joule(s), newton(s), hertz, metre(s)/meter(s), second(s)) to the kit's unit table. |

## Spec vs build

- **A1–A4 (story, roles, data, disclaimers):** as specified: Halden Test Works, Noor Castell (they/them) and Teo (he/him). Facts F1–F22 are paraphrased or quoted faithfully. The maker in F18 is described, not named (B7 #12).
- **A5 (model):** as specified. Every value comes from `waves.js` plus `kinematics.js` (g = 9.8).
- **A6 (four lessons):** all ten framework steps are present in each lesson. The predicts are `push-deeper`, `worst-speed`, `four-tight` and `pass-pitch`. The worked examples use the spec's different numbers.
- **A7 and A8:** 80 bank items, every trap code named, practice sheets of 42, 49, 40 and 48 items (as the spec), and 4 written items.
- **A9:** a 12-item final in 4 rounds, passing at 10. The Test Sheet prints on one Letter page. Badges: Spring Reader, Resonance Spotter, Wave Reader, Sound Tracker.
- **B1 (placement and routes):** as specified. The Unit 10 card and the four topic pages list the lab first.
- **B2 (reuse):** two deviations, both recorded in the implementation report:
  - **`plot.js` and `energybars.js` are not used.** Both print values, which B3 forbids on a bench. **Reviewer: acceptable.** B3 is the stronger requirement, and Hot Rotor set the precedent. Please approve this deviation at Gate C.
  - **A second replacement example (frequency).** The kit's "2.4 Hz" is one practice sheet's answer, and B2's own rule ("no example is ever an answer") requires the change. **Reviewer: acceptable.**
- **B3 (benches):**
  - Controls, ranges and presets are as listed.
  - "Hear it" plays only on a press, for 1 s, at 2,000 Hz or less, and is muted under Lock In.
  - Beyond the spec, it is also silent below 20 Hz. **Reviewer: acceptable**, since below 20 Hz is outside hearing (F10).
  - The pass drawing's 10× speed exaggeration is labelled on screen. **Reviewer: acceptable.**
- **B4–B5:** kinds and XP as specified, the rewards row and the final's 12 ids are present, and the accessibility criteria are met (category 7).
- **B6:** the disclaimers are verbatim and placed as listed. The extra placements on the benches are welcome.
- **B7 (acceptance criteria):** all met except the two hint issues (I1, I2).
- **B8 (non-goals):** respected: no setup advice, no audio autoplay, no maker named.

## Evidence log

**The spec's script against its own printed output:**

```
$ node gv-a101.mjs "$PWD" --show > gv-a101-out.txt ; diff <(sed '/^$/d' gv-a101-out.txt) <(sed '/^$/d' gv-a102.txt) && echo IDENTICAL
IDENTICAL
Checks: 2473 passed, 0 failed.
```

**The independent review script** (scratchpad `gv-review.mjs`). It uses its own formulas, parses the spec's printed A10.2, and runs the kit checkers on every item:

```
NOTE  bm-res-speed hint 2 contains 2.52: "Set it to 2.52."                (→ I1)
NOTE  final r4 f-bm-damp hint 1 contains 0.25: "Each cycle: × 0.25."      (→ I2)
NOTE  final r4 f-bm-damp hint 2 contains 0.25: "2 cycles: × 0.25²."       (→ I2)
NOTE  bn-energy: equivalent "4.5 joules" not accepted (unreadable)        (→ N3, and the same for every J item)
Review checks: 3758 passed, 0 failed.
```

Equivalent unit forms the script found accepted: mm↔m↔cm, s↔ms, N/m↔N/mm and "hz".

**Lab and site checks:**

```
$ node scripts/test-good-vibrations.mjs   → Checks: 2543 passed, 0 failed.
$ node scripts/test-waves.mjs             → Checks: 28 passed, 0 failed.
$ node scripts/check-site.mjs             → 842/842 checks passed.
offline suites (all scripts/test-*.mjs except the 11 live ones): 59 passed, 0 failed
```

**Topic links** (from the generated pages):

```
classes/physics/oscillations/          → learning-lab/good-vibrations/?from=…#bounce
classes/physics/damping-and-resonance/ → #bumps
classes/physics/waves/                 → #spokes
classes/physics/sound/                 → #buzz
```

**Browser walk-through** (headless Chrome against a local server, 1280 px and 390 px): `43/43 passed`, ending `PASS  No page errors`. Screenshots looked at: each bench, the three dampers, the interference strip, the sound meter, the pass bench, the final, the Test Sheet, the report and the 390 px pages.

**Source pages re-opened** (via a fetch agent):

| Source | Result |
|---|---|
| Sheldon Brown (F16) | both quotes found |
| bikexprt (F17) | the square-root quote found; the equation is an image whose alt text matches |
| BikeRadar freehubs (F19) | all three quotes found. The page names the maker; the lab describes it as "one maker" |
| BikeRadar sag (F15) | the definition and the ÷ travel × 100 method found |
| OpenStax §16.8, §16.10, §17.3, §17.4 (F6, F8, F11, F12) | quotes, Example 17.4 (167 and 136 Hz), Tables 17.2 and 17.3 found. The 70 dB row reads "Noisy office, busy traffic" |
| O*NET 17-3027, 17-2141, 49-3091 (F20–F22) | tasks found |
| PubMed 24735505 (F13, F14) | **not loaded**: a cookie gate |

**Standards links:** NGSS HS-PS4-1, AP Physics 1 and AP Physics 2 course pages all returned 200.

## Not verified

- **PubMed's abstract (F13, F14)** couldn't be re-read: the site returns a cookie gate to automated fetches. The brief records it as read on 2026-12-14. The lab uses it only as context ("not advice on wheels").
- **"Hear it" was not listened to.** Headless Chrome has no audio output. Its timing, the Lock In mute and the frequency limits were checked by script.
- **A screen reader was not used.** Labels, live regions and keyboard paths were checked by script only.
- **Saving progress to an account** (the live database) was not exercised. The live suites weren't run, per CLAUDE.md.

## Changes made during review

**To the lab:** none.

**Unrelated to the lab, at the owner's request mid-review (2026-12-14):** the home page's "Pick a lab" section (eyebrow "The Lab") was removed. Specifically:

- `index.html`: the `#labs` section was removed, and its header comment updated.
- `scripts/build-lab.mjs`: it fills the lab tiles only where a home page still has the markers. The MTB lab pages' back link now reads "← All tools" and goes to `resources/#tools`.
- The four rebuilt MTB lab pages: `learning-lab/{engineering,trail-crew,race-team,bike-workshop}/index.html`.
- `about.html`: its two "Explore … labs" links point to `resources/#tools`.
- `scripts/check-site.mjs`: two checks updated for the new home page.

After the change, check-site passed 842/842. A home-page screenshot shows Courses → Math Coaching → Let's talk, with no page errors. Mathlete Ski's home page keeps its own section.

## Fixes applied (2026-12-14)

**Approved in chat:** "approve all fixes, delete the orphaned lab pages".

| # | Fix | Where |
|---|---|---|
| I1 | `bm-res-speed` hint 2 → "v = f × d: speed is frequency times spacing." The solution adds "Over 1.0 m bumps the number stays the same; the unit changes from Hz to m/s." | spec A7 *(Addendum 1)*; `logic/questions.js` |
| I2 | Final round D `f-bm-damp`: 4.8 J, keeps 25%, 2 cycles → **0.3 J** (traps: one-step 1.2 J, multiplied 2.4 J) | spec A9/A10.1/A10.2 *(Addendum 1)*; `logic/model.js`; the test's copy of A10.1 |
| N1 | The sound note no longer repeats right after the decibel items or after Lesson 4's knowledge check. It stays before the decibel items, on the sound meter, beside every "Hear it" and on the sheet. | `good-vibrations.js`; check-site's placement check |
| N2 | The unused `FICTION_NOTE` is removed | `logic/model.js` |
| N3 | The kit reads spelled-out unit names: joule(s), newton(s), hertz, milli/centi/kilometre(s) (and -meter), kilogram(s), gram(s), millisecond(s), kilojoule(s), megajoule(s), kilowatt(s), "newtons per metre", "metres per second". A spelled-out unit of the wrong kind is still `wrong-unit`. | `lesson-kit/quantity.js`; 2 new checks in `test-quantity.mjs` |

The spec now records Addendum 1 in its frontmatter (`addendum_1`) and in a closing section.

**Orphaned MTB lab pages deleted** (owner's request):
- **Deleted:** `learning-lab/{engineering,trail-crew,race-team,bike-workshop}/index.html`.
- **`build-lab.mjs`** no longer generates MTB lab pages (`catPages: false`). The categories still drive the filters in All tools, and Mathlete Ski's lab pages are unchanged.
- **Berm Lab's** default back link now reads "Back to All tools" and goes to `resources/#tools`, instead of the deleted Engineering Lab page.
- **Check-site:** the Berm Lab check no longer looks for the Engineering Lab page. A new check confirms the four pages are gone and nothing links to them.

**Re-run results:**

```
spec A10.1 vs A10.2 (re-extracted)           → IDENTICAL · Checks: 2473 passed, 0 failed.
review script (gv-review.mjs, own formulas)  → Review checks: 3758 passed, 0 failed.  (no hint-leak or "joules" notes left)
node scripts/test-good-vibrations.mjs        → Checks: 2543 passed, 0 failed.
node scripts/test-quantity.mjs               → 158/158 passed
node scripts/check-site.mjs                  → 839/839 checks passed.  (fewer than 842: the deleted pages' own checks are gone; one new check added)
offline suites                               → offline suites: 59 passed, 0 failed
browser walk-through (gv-e2e.mjs)            → 43/43 passed
home page (headless Chrome)                  → sections: courses, private-tutoring, subjects, contact · errors: 0
```

**Checked by hand:**
- **Round D:** "4.8 J of bounce, keeping 25% of its energy each cycle (model). After 2 cycles?" → 0.3. Hints: "× 0.25", "× 0.25²", "4.8 × 0.0625".
- **`bm-res-speed`'s hints:** "f_drive = v ÷ d." / "v = f × d: speed is frequency times spacing." / "v = 2.52 × 1.0."

All findings are resolved.

## Gate C

Signed off by the owner in chat, 2026-12-14: "Gate C signed off, commit and push". The sign-off covers the review fixes, spec Addendum 1, the kit change (spelled-out units in `quantity.js`) and the build's B2 deviation (benches draw their own unnumbered SVG instead of `plot.js` and `energybars.js`).
