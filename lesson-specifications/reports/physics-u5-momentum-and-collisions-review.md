---
slug: physics-u5-momentum-and-collisions
sport: mtb
stage: review
verdict: fail
previous: lesson-specifications/reports/physics-u5-momentum-and-collisions-implementation.md
reviewed_on: 2026-12-12
---

# Review: Two Bodies

**Spec:** `lesson-specifications/approved/physics/physics-u5-momentum-and-collisions.md` · **Lab:** `learning-lab/two-bodies/` · **Rubric:** `curriculum/review-rubric.md`

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | **FAIL** | My own recompute, independent of the lab's model and tests, passes 10,250 checks with 0 failures: every number is right. But Lesson 3 describes, and draws, the cart pull as the two bodies "pushing apart". In the setup the rider pulls the bike towards them, so they roll *towards* each other (B1). |
| 2 | Answer keys and checking | PASS | 51 quantity, 3 number and 13 choice items: each accepts its three-figure key in either equivalent unit; explains a bare number; marks a wrong-kind unit `wrong-unit`; rejects every trap with its own code and a random wrong value. Every choice has exactly one right option, and each wrong option has a code and feedback. All practice sheets and all 4 final rounds were recomputed and audited the same way. Solutions are held back until 2 tries or 3 hints (`ask.js:230`). |
| 3 | Instructional quality | NEEDS REVISION | Every lesson has the framework's steps. But a few answers are on screen before their question is answered, against the spec's own rule (I1). |
| 4 | Sport authenticity and honesty | PASS | Every quoted fact (F1–F15) was found word for word in the two papers' texts. The five disclaimers are where B6 puts them. There's no riding, setup or landing advice. One citation is mislabelled (N2). |
| 5 | Curriculum alignment | PASS | 88 kinds, all mapped in `activities.mjs`; all 13 unit skills tracked. The 4 MTB topic pages open their own routes with Two Bodies first and Soft Landings under "Also in Skiing"; the Ski pages list Two Bodies under "Also in Mountain Biking". The NGSS and AP pages load and match. |
| 6 | Functionality | PASS | test-two-bodies 64/64; check-site 730/730; all 48 offline suites pass; run-through 20/20; the Hop Report prints on 1 Letter page; no console errors. |
| 7 | Accessibility | PASS | Under emulated reduced motion, 0 animations run on all four routes. Every control has a name (89 / 106 / 88 / 87 per route), and 60 Tabs per route always land on a visible outline. No sideways scroll at 390 px. Drawings and graphs have labels, descriptions and tables. |
| 8 | Student experience | PASS | The story holds from the box question to the Hop Report, and the tone is calm and encouraging. Only nits remain (N1, N6). |

**Overall verdict: FAIL.** By the rubric, a category fails where a student would learn something false, and B1 does that. The fix is a few words in the spec plus one drawing change. With B1 fixed, the verdict would be NEEDS REVISION, because of I1.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| B1 | **blocker** (spec + build) | 1 | **Spec:** A6 L3 ("bodies pushed apart by muscles"), A7 `co-type-pull` (right option and the "inelastic" feedback), A8 `moving-together`. **Build:** `logic/questions.js:79`, `:303–304`; `components/labs.js:213–217` (carts stage: rider drawn left, bike right, arrows pointing away from each other, footnote "pushed apart"); `logic/workbench.js:51` | The cart test is a **pull**: "the rider pulls the bike, which rolls towards them", and the rider rolls back the opposite way, towards the bike. The two bodies approach each other. Yet the right answer to `co-type-pull` says "the bodies push apart". The wrong option's feedback says "They moved apart.", and the pull table draws and captions them moving apart. The physics (momentum stays 0, kinetic energy comes from the muscles) is right; the description of what happens is false. | `co-recoil`: the bike rolls towards the rider at 2.0 m/s, and the rider at −0.32 m/s in the bike's direction, i.e. towards the bike. Then `co-type-pull` marks "an explosion: the bodies push apart…" right and tells a student who picked "they move together" that "They moved apart." The pull table's carts stage shows the same thing (screenshot `twb-pull-bench.png`). | **Spec addendum (authoring):** describe a kinetic-energy-gaining interaction by what happens: "from rest, the two are set moving in opposite directions, and kinetic energy is gained, from the rider's muscles (an explosion-type interaction)". The `moving-together` feedback becomes "They moved in opposite directions, not at one speed." A8's description becomes "Calls bodies set moving in opposite directions 'moving together'", and A6 L3 "(bodies pushed apart by muscles)" becomes "(bodies set moving by the muscles)". **Build (`/implement`):** in carts mode draw the bike on the left and the rider on the right, so the arrows point towards each other, with the footnote "pulled towards each other". Keep "pushed apart" for the 2-D push, where it's true. |
| I1 | important (mostly spec) | 3 | A6 L2 worked example; `logic/workbench.js` (Lesson 2 "landing" card); A6 L4 hook; `two-bodies.js` L4 card 3; L2 card 1 (F13 fact) | The spec's own rule is "the guided items use different numbers from the worked examples". A few answers are still on screen before their question is answered (beyond the chained prompts, see the note below). **(a)** `im-mass` (884.8 ÷ 9.8 = 90.3 kg) is worked in full in L2's worked example (A6), and again in the build's workbench card ("with the study's 90.3 kg", "its mass is 884.8 ÷ 9.8"). **(b)** `cm-rise` (0.282 m) is in the L4 hook ("rises 28 cm", accepted at 0.28 m), the predict prompt and the `cm-write` prompt, all on the same card as `cm-rise`. **(c)** `im-peak-x` (7.69): the lesson's F13 fact says "7.6 times", and a student who types the paper's 7.6 gets "Close. Check your rounding". That's defensible, but it's the answer on the page with a different rounding. | Open #landing and the workbench, then lock in the prediction: the worked example shows "m = 884.8 ÷ 9.8 = 90.3 kg", and `im-mass` below asks for exactly that. Open #box: "rises 28 cm" is in the hook, and "rises 0.282 m" is printed twice on `cm-rise`'s own card. | **(a)** Spec: give the worked example another system (e.g. "a rider and bike weighing 931 N"), or move `im-mass` above the worked example. Build: drop "90.3 kg" and "884.8 ÷ 9.8" from the workbench card. **(b)** Spec: keep the hook's question but say "rises less than the box". Move `cm-peak-t`, `cm-vup` and `cm-rise` to their own card above the prediction, or say "the rise you found" in the later prompts. **(c)** Spec: word the prompt as a check: "The study rounds this to 7.6 (F13). Check it: 6800 ÷ 884.8, to three figures?" |
| N1 | nit | 8 | `logic/questions.js` practice and final prompts | "A 80 kg rider", "a 18 kg bike": 310 generated prompts, 6 of them in the final, use "a" before 80, 85 and 18. This was Soft Landings' N1 too. | `f-mo-p` round B: "A 80 kg rider on a 14 kg bike…"; `f-co-recoil` round D: "a 18 kg bike". | An article helper ("an" before 8, 11, 18 and 80–89). |
| N2 | nit | 4 | `components/sheet.js` (Hop Report, "The landing") | The weight row is cited "Study weight (F10)". The 884.8 N is F13; F10 is the force platforms. | Printed Hop Report, landing block. | "(F13)". |
| N3 | nit | 4 | `components/labs.js` `forceTrace` | With "25° downslope" chosen, the graph still draws "measured peak at 48 cm (F11)". That peak was measured on flat plates (F9: "land flat"), so it can read as a downslope measurement. | Drop bench → 48 cm → 25° downslope. | When the slope is on, label it "measured peak at 48 cm, flat plates (F11)". |
| N4 | nit (spec) | 3 | A7 `cm-tuck` prompt; A5 | "The center of mass can't move." It does move, along its parabola. What can't change it is the tuck. | `cm-tuck` prompt. | "The tuck can't move the center of mass. How far does the bike rise relative to it?" |
| N5 | nit (spec) | 3 | A6 L4 order; `two-bodies.js` card 3 | The "wheels-higher" prediction comes after the workbench, which says (advanced) "the bike can still rise higher than the center of mass, if the body moves down", and after 8 guided items. It's per the framework's order (workbench before predict), but the prediction is answered above it. | #box, Advanced workbench view. | Move the prediction to the top of card 3, or keep that sentence out of the workbench until after the reveal. |
| N6 | nit (spec) | 2 | A7 hints | Several second hints are the full arithmetic, so hint 3 adds nothing: `kc-cm-1` "64.8 ÷ 72.", `kc-cm-2` "140 ÷ 100.", `kc-im-1` "240 ÷ 0.15.", `mo-j` "680 × 0.30.". | `kc-cm-1`, second hint. | Hint 2 sets up the step ("multiply each mass by its height"); hint 3 has the numbers. |
| N7 | nit (kit rule) | 2 | `cm-clear` (0.048 m) | The kit's window is ±1%, at least ±0.01, so this answer accepts 0.038 to 0.058 m, about ±21%. 0.04 and 0.05 are both marked right. Harmless (0.33 − 0.28 = 0.05 is reasonable), but it's the loosest window in the lab. | Type "0.04 m". | Optional: a tolerance of 0.002 m on this item. |
| N8 | nit (site-wide, known) | 6 | `css/whiteboard.css` | The Whiteboard/Scratch dock prints over the Hop Report's last lines. This is the open site-wide print rule (Runoff N10, Soft Landings N5). | Print preview of #extension (`twb-print.png`). | The one-line print rule already proposed for `css/whiteboard.css`. |

**A note on chained prompts (not a finding):** many items quote the previous answer in the next prompt. For example, `im-dp` says "90.3 kg moving down at 3.07 m/s", which gives `im-v` and `im-mass`. A7 requires this ("the key is computed from the value shown"), and it works as a check on the step before. Because a whole card is visible at once, a student can read ahead. I flagged only the cases outside that pattern (I1).

## Spec vs build

- **A1 metadata:** the name, id, role, artifact and time (about 2¾ hours) are as specified.
- **A2 objectives:** each lesson's objectives line paraphrases A2 in plain words.
- **A4 context and disclaimers:**
  - The facts are worded as A4 has them, with F-numbers. They were checked against the papers (evidence log).
  - The five disclaimers appear where B6 says, and check-site enforces them:
    - 1: every mission and the report
    - 2: beside F15
    - 3: the drop bench, the strobe, the pull table and the report
    - 4: beside each study value, the drop bench and the report
    - 5: the opening and the report
- **A5 model:** every value was recomputed from scratch and matches, including the triangle (0.110 s) and the tuck split.
  - Small spec slip, with no effect on the lab: the spec's opening notes say the brief's A5 triangle "lasts about 0.11 s". The brief says about 0.10 s, for its 87 kg pair; 0.11 s is right for the spec's 90.3 kg.
- **A6 lessons:**
  - The hooks are word for word. The predictions, worked examples, practice pools (324 / 13 + 100 / 180 / 180) and badges match.
  - **Order deviations (harmless, not approved):**
    - L1 and L2 show the bench before the worked example.
    - L3 shows the worked example before the prediction.
    - L4 puts eight guided items before the prediction (N5).
- **A7 bank:**
  - All 67 items are present with the spec's ids, and there are no extras.
  - The keys match within each item's window. Shown rounded values (2.35, 3.07, 90.3) are used as A7 says.
  - `co-type-pull` carries B1. `kc-co-3` merges the spec's ambiguous six-phrase option list into four options; the meaning is kept.
- **A8 misconceptions:**
  - Every spec trap fires with its code.
  - `moving-together` carries B1's wording.
  - The `wrong-unit` feedback is the kit's ("That's a unit of energy. This answer is a momentum (or impulse)."), close to A8's template.
- **A9 assessment:**
  - 12 items, rounds A–D equal to the A7 table, pass at 10. In my recompute, no two same-kind answers in a round share a window.
  - The Hop Report has every A9 block, prints on one Letter page in black and is filled only from saved answers.
- **B1 placement and B4 wiring:** as specified, including the rewards row and the `two-bodies.final` row with the 12 ids.
- **B2 reuse:** no kit change. **Deviation for the owner to approve:** the lab draws its own unnumbered kinetic-energy bars instead of `energybars.js`, because that chart always prints values and B3 forbids numbers. I recommend approving it.
- **B3 interactives:**
  - **Deviation for the owner to approve:** the strobe draws the dot every 0.04 s and the figures every 0.08 s, because figures every 0.04 s overlap into a smear. I recommend approving it.
  - The force–time graphs keep their axis numbers (B5 requires axes). A tick reading can't reach a 1% window: `im-ground` needs the peak to ±64 N on a 16 000 N axis. I recommend accepting it.
  - No bench prints a number any question asks for. The only on-screen ratio is 6.25, which no question asks for.
  - **Not as specified:** the carts drawing (B1).
- **B5, B6, B7:** met, except B1, I1 and the site-wide print dock (N8).
- **B8 non-goals:**
  - No technique, setup or landing advice; the tuck is presented as physics.
  - No crashes or rider-to-rider collisions.
  - No rotation.

## Evidence log

- **Gate check:** `reports/physics-u5-momentum-and-collisions-implementation.md` exists with `status: complete`, and no earlier review exists.
- **Independent recompute:** I wrote `node <scratchpad>/twb-review.mjs "$PWD"` (plain arithmetic from the given values, then the kit's `checkQuantity`, `checkNumber` and `checkChoice`):
  ```
  Quantity items 51, number items 3, choices 13; kinds 88; ideas 13; mapped skills 13
  Practice sheets (distinct): {"momentum":324,"landing":100,"pull":180,"box":180}
  Probes:
    im-peak-x "7.6" → wrong (wrong: Close. Check your rounding, or carry more decimal places through.)
    im-peak-x "7.7" → RIGHT · cm-rise "0.28 m" → RIGHT · cm-clear "0.04 m" → RIGHT · cm-clear "0.05 m" → RIGHT
    mo-angle "27°" → RIGHT · im-mass "90.3 kg" → RIGHT
  Review checks: 10250 passed, 0 failed.
  ```
  - **Lesson keys:** every one was compared with my own value and with the spec's printed key.
  - **Every lesson, practice and final item:**
    - its shown key and the three-figure key in the equivalent unit are accepted
    - a bare number is explained and not counted
    - a wrong-kind unit is caught
    - each trap is outside the window and returns its code
    - a random wrong value is rejected
  - **Spec checks (B7.3, B7.4):**
    - `co-recoil`: −0.32 m/s is accepted, and +0.32 is marked `sign`.
    - `mo-pull-rider`: −0.4 m/s is accepted.
    - `im-dp`: 277 kg·m/s is accepted, and 277 J is marked `wrong-unit`.
    - `im-ground`: 3.19 kN is accepted.
    - `mo-ke-bike`: 0.0375 kJ is accepted.
  - **Final rounds:** the A–D values match the spec's table, and the same-kind windows are separate in each round.
- **The lab's tests and site checks:**
  ```
  node scripts/test-two-bodies.mjs   → 64/64 passed
  node scripts/check-site.mjs        → 730/730 checks passed.
  every scripts/test-*.mjs except the live-Supabase suites → offline suites: 48 run, 0 failed
  ```
- **Topic pages:**
  - The `classes/physics/{momentum-and-collisions, impulse-and-force, conservation-of-momentum, center-of-mass}` pages link to `two-bodies/…#momentum`, `#landing`, `#pull` and `#box`, with Soft Landings under "Also in Skiing".
  - The `ski/classes/physics/…` pages list Two Bodies under "Also in Mountain Biking".
- **Browser:** local server, puppeteer-core, Chrome.
  - **The implementer's run-through, re-run** (`twb-e2e.mjs`), 20/20 PASS:
    - wrong answers get named feedback in each lesson
    - badges after 18 / 22 / 17 / 15 cards
    - a reload keeps 4/4 missions
    - final round 1 at 9/12 isn't passed; round 2 is certified at 10/12
    - the Hop Report and the session report render
    - no NaN, undefined or null on any page
    - no console errors
  - **My own walk-through** (`twb-rv.mjs`), with reduced motion emulated:
    - 0 animations on every route
    - per route: 89 / 106 / 88 / 87 focusable controls, 0 unnamed; 60 Tabs gave 60 focused elements, 0 without a visible outline
    - 390 px: scrollWidth 390 / clientWidth 390 on every route
    - no console or page errors
    - its "answer visible outside its card" scan gave I1's list; the other hits are chained prompts
  - **Print** (`twb-print.mjs`): the PDF has 1 page (`pdf pages: 1`). The Whiteboard dock appears at the bottom (N8).
  - **Screenshots looked at:**
    - the momentum bench: arrows to scale; momentum bars equal and opposite; KE bars 6.25 : 1
    - the drop bench on the 25° downslope: arrow directions correct, with v⊥ pointing into the slope
    - the strobe with the tuck: dot on one parabola; wheels over the box at the peak frames
    - the pull table in carts mode: B1
    - the printed Hop Report
- **Physics, recomputed by hand:**
  - v⊥ = 3.07 cos 25° − 4.6 sin 25° = 2.782 − 1.944 = 0.838 m/s. This is the same as the dot product with the slope's inward normal (−sin α, −cos α).
  - Triangle: ½ × 6800 × 0.11 − 884.8 × 0.11 = 374 − 97.3 = 276.7 N·s, which matches Δp = 90.3 × 3.07 = 277.
  - Tuck: 75/87 × 0.25 = 0.2155 m and 12/87 × 0.25 = 0.0345 m. The center of mass at the peak is unchanged: (75 × 1.2475 + 12 × 0.9475) ÷ 87 = 1.2062 m = 0.924 + 0.282.
- **Sources:**
  - **Studies:** both OJS pages load, with the citation titles and authors as cited. Every quoted phrase in the lab was found in the papers' texts (research-stage extracts): "no ramp or other means of launching", "21 years, 185 cm and 75 kg", "12.0 kg", "airborne phase lasted 0.476", 0.578, 0.340, 4.6032, "0.034 seconds prior", F6's and F7's sentences, "transfer of momentum within an airborne system", "Eight male", 76.6, 884.8, "6.1, 7.6, and 8.9", both F14 phrases, "130 mm", and the three Table 1 peaks.
  - **Other links:**
    - The 7 OpenStax links and the NGSS HS-PS2-2 and HS-PS2-3 pages load (200), as does the AP Physics 1 course page.
    - The BLS pages return 403, and the Common Core pages return a bot check (511), to automated requests.
- **Scenario repeats:** checked against `used-concepts.md` (row 38 is this lab). No other MTB lab uses a bunny hop's two-body momentum or force-plate drop landings.

## Not verified

- **BLS and Common Core pages:** these block automated requests (403 and 511). The career quotes and CCSS codes weren't re-read; they were confirmed at the research and authoring stages (2026-12-08 and 2026-12-11).
- **Screen reader:** no real one was used. Labels, roles, live regions and spoken notation were checked through the DOM.
- **Live progress saving** (signed in, Supabase): not run, by the rule against running the live suites.
- **Print:** checked as a Chrome PDF only.

## Changes made during review

None. The fixes above await the owner's approval.

## Fixes applied (2026-12-12)

The owner approved: "approve fixes B1, I1, N1, N2, N3, N4, N5, N6, N7". Each change is recorded in the spec as **Addendum 1** (`lesson-specifications/approved/physics/physics-u5-momentum-and-collisions.md`), with the changed A5–A8 rows marked *(Addendum 1)*.

| Fix | What changed | Files |
|---|---|---|
| **B1** | The cart pull is now called and drawn correctly. The bike and rider roll **towards each other**, in opposite directions. The pull table's carts mode draws two carts with arrows pointing at each other and the center-of-mass dot between them. `co-type-pull`'s right option, the A8 "moving together" feedback, the workbench's explosion wording and the bench caption all say "set moving in opposite directions". | `logic/questions.js`, `logic/workbench.js`, `components/labs.js`, `styles/two-bodies.css` |
| **I1** | No answer appears before its question. Lesson 2: `im-mass` moved onto the first card, right after the landing workbench, and the workbench now says to divide the study's weight by g. `im-peak-x` now gives the study's rounded 7.6 and asks the student to check it. Lesson 4: the cards were reordered (the center of mass in the air → the hop strobe with its predict → the reveal questions → the written answer). `cm-clear` gives the 0.33 m box and asks for the difference. | `two-bodies.js`, `logic/questions.js`, `logic/workbench.js` |
| **N1** | "a 8…" / "a 11…" / "a 18…" now read "an …": a shared `an()` helper picks the article from the number. | `logic/model.js` + 5 files that write numbers into sentences |
| **N2** | The Hop Report label reads "Study weight (F13)". | `components/sheet.js` |
| **N3** | The drop bench's dashed line says "measured peak at … cm, flat plates (F11)" on the slope, and its description says the study measured flat landings. | `components/labs.js` |
| **N4** | `cm-tuck`'s right option reads "The tuck can't move the center of mass." | `logic/questions.js` |
| **N5** | Lesson 4's advanced explanation says the rise and the time to the peak are both set at takeoff by the center of mass's upward speed. | `logic/workbench.js` |
| **N6** | 14 hint ladders: hint 2 is now the step in words, and hint 3 the arithmetic with its unit. | `logic/questions.js` |
| **N7** | `cm-clear` accepts 0.048–0.052 m (its stated ±0.002), so 0.05 m from rounded inputs is accepted and 0.04 m is not. | `logic/questions.js`, spec A7 |

**Tests:** `scripts/test-two-bodies.mjs` gained 9 checks, one per fix group (73 in all).

### Checks re-run after the fixes

- **Spec key script (A10.1, re-extracted from the edited spec):** `Checks: 783 passed, 0 failed.` The printed output is identical to A10.2.
- **`node scripts/test-two-bodies.mjs`:** 73 passed, 0 failed.
- **`node scripts/check-site.mjs`:** 730 passed, 0 failed (the existing Frame the Line photo-credit note still shows).
- **Offline unit suites:** 48 run, 0 failed.
- **Review recompute (scratchpad):** 10,250 passed, 0 failed. `cm-clear` rejects 0.04 m and accepts 0.05 m.
- **Browser:**
  - full student run-through: 20/20 (wrong answers, badges, reload, final 9/12 not passed then 10/12 passed, Hop Report, report, no NaN, no console errors)
  - reduced motion: 0 animations; keyboard: every control named and outlined; 390 px: no sideways scroll
  - print: the Hop Report is 1 page
  - **Screenshots looked at:** the carts strip (bike arrow right, rider arrow left, dot nearer the rider); the Lesson 4 card order (twb-cm-3 "The center of mass in the air", twb-cm-4 "The hop strobe" with its predict); the slope label "measured peak at 48 cm, flat plates (F11)".

### Still open

- **N8** (the site-wide Whiteboard dock printing) was not taken.
- **The two deviations** (the lab's own energy bars instead of the kit's `energybars.js`, and strobe figures every 0.08 s instead of 0.04 s): **approved by the owner 2026-12-12** ("approve both deviations") and recorded in the spec after Addendum 1. No code change was needed.
- **Gate C** is the owner's: not given.

## Gate C

**Signed off 2026-12-12** by the owner, in chat: "sign off two bodies". That covers:
- Two Bodies itself, with the approved fixes above (B1, I1, N1, N2, N3, N4, N5, N6, N7), recorded in the spec as Addendum 1
- the two deviations, approved 2026-12-12: the lab's own unnumbered kinetic-energy bars, and strobe figures every 0.08 s (the dot every 0.04 s)
- no kit change (the lab added none)

Left open, outside this sign-off:
- N8: the site-wide Whiteboard dock printing over the Hop Report, not taken
- not verified: the BLS and Common Core pages (they block automated requests), a real screen reader, signed-in progress, physical printing
- the SQL re-runs: `supabase/curriculum.sql`, `supabase/catalog.sql` and `supabase/rewards.sql`
- the commit
