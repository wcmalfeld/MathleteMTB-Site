---
slug: physics-u9-thermal-physics
stage: review
verdict: fail
previous: lesson-specifications/reports/physics-u9-thermal-physics-implementation.md
reviewed_on: 2026-12-14
---

# Review: Hot Rotor

**Spec:** `lesson-specifications/approved/physics/physics-u9-thermal-physics.md` · **Lab:** `learning-lab/hot-rotor/` · **Rubric:** `curriculum/review-rubric.md`

**How this review was done:**
- I built this lab, so a fresh agent with no build context did the content audit (categories 3, 4 and 8) and opened the sources. I then checked each of its findings against the code and the spec myself.
- I recomputed the math, ran the answer checkers and did the browser walkthrough with my own scripts, separate from the lab's tests and the implementation's run-through.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | All 61 numeric bank answers recomputed with plain `Math` (no kit, no lab, no spec script); all agree within 0.2%. Practice sheet 1 of each of the 5 generators, and all 15 items of final rounds A and C, were checked by hand from their prompts. The spec's A10.1 output matches A10.2 line for line. |
| 2 | Answer keys and checking | NEEDS REVISION | 2,676 checker cases over the bank, all 345 practice items and all 4 final rounds. 1 failure: "J/kgK", a spelling I added that isn't in the spec. Problems: early hints give the answer on `en-flow`, `kc-en-4` and `en-spread`, and `en-motor-heat`'s hints lead to a trap (I1, I4). |
| 3 | Instructional quality | NEEDS REVISION | Every lesson has the framework's ten steps, and every A6/A7 id is on its page. Several wrong options show feedback unrelated to the mistake (I3), and one shows a false message (I1). |
| 4 | Sport authenticity and honesty | **FAIL** | The disclaimers are placed where B6 says, and the sources opened match. But the cooling bench teaches that riding faster keeps the brake ring cooler. That is false in the lab's own model and reads as riding advice (B1). |
| 5 | Curriculum alignment | PASS | 112 kinds, all mapped, cover all 15 skills of Unit 9. The three standards links resolve and are relevant. |
| 6 | Functionality | PASS | test-hot-rotor 3395/0; check-site 824/824; 57 offline suites, none failed. My walkthrough passed 16/16: each topic page opens its lesson; the final refuses 11/15 and certifies at exactly 12/15; no undefined/NaN; no page errors. |
| 7 | Accessibility | PASS | Keyboard reaches the readout line with a visible focus ring. Arrows and End move it, with aria-valuetext in words. Every bench control is named, and each bench has a live line and a text description. Reduced motion is respected, and no page scrolls sideways at 390 px. Nit N9. |
| 8 | Student experience | NEEDS REVISION | The sequel story holds together and the tone is encouraging. One teaching line contradicts Lesson 3 (I2). Internal assumption codes and a grammar slip are visible to students (N3, N6). |

**Overall verdict: FAIL.** Category 4 fails, and by the rubric's rule one failed category makes the verdict FAIL. Every finding is a small, local fix, but B1 needs your decision first because its cause is in the spec.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix | Origin |
|---|---|---|---|---|---|---|---|
| B1 | blocker | 4 (and 3) | `components/labs.js:208` (`coolTrace`), `:239` (the speed control), `:236` (announcement), `:247` (description); spec B3 and A6 L3 ("speed … setting h") | The speed control changes only the cooling coefficient h. The brake power stays at the 10 m/s section's 1,030 W. On the same 20% grade the brakes take more power at higher speed (P = Mg·v·sinθ − ½ρC_dAv³), so the plateau barely moves: ≈ 244 °C at 5 m/s, 268 °C at 10 m/s, 245 °C at 15 m/s. | Brake on at 5 m/s, the bench announces "flattens **above** the study's line" (440 °C). At 15 m/s it says "**below**" (194 °C). At 0 m/s with the brake on it climbs off the top (≈ 1,300 °C) while standing still. A student concludes "go faster on a steep descent and the brakes stay cooler". That is false in the model and reads as braking or riding advice (B8, disclaimer 1). | Either (a) relabel the control "Airflow past the rotor (sets h, a model value)", state "brake power held at the section's 10 m/s value" beside it, and drop the 0 m/s / brake-on case; or (b) compute the brake power from the chosen speed. Reword the description and announcement to match. (a) is smaller and keeps Lesson 3's h teaching. Needs owner approval as a spec addendum (B3/A6). | spec + build |
| I1 | important | 2, 3 | `logic/questions.js:71` (`heat-of-output` default feedback), `en-motor-heat` hints | (1) Hint 2 reads "255 W." where the spec has "255.1 W". A student following hints 2 → 3 gets 255 − 250 = 5 W, which is the `heat-of-output` trap (5.00 W); the answer window is 5.05–5.15 W. (2) That trap then shows "80% of the input, not the output." That message is true for the rider (`en-body-heat`) but false for a 98% motor, where the heat is 2%. | Hints "255 W." then "− 250." → typing 5 W → "✗ 80% of the input, not the output." | Restore the spec's "255.1 W" in hint 2. Give `en-motor-heat`'s trap its own feedback: "2% of the input (250 ÷ 0.98), not 2% of the output." Keep the 80% line only on `en-body-heat`. | build |
| I2 | important | 8, 3 | `logic/workbench.js:93` (spec A6 L5 "Advanced") | "A hot rotor never cools down by spinning the wheel faster." This contradicts Lesson 3, where faster air cools faster. The intended point is that heat can't turn back into wheel speed. | A student who has just used the cooling bench reads the opposite claim two lessons later. | "A hot rotor's heat never turns itself back into wheel speed." This changes spec A6 wording, so it needs approval. | spec |
| I3 | important | 3 | `questions.js`: `kc-sp-4` (:241), `kc-ht-3` (:280), `kc-rd-4` (:191), `rd-equil` (:183) | These choice items have only a misconception code in the spec, with no feedback of their own. The build falls back to the code's default message, which doesn't fit the question. | `kc-sp-4` "a lower estimate" → "Only the front's share." `kc-ht-3` "faster air" → "Touching: conduction. Flowing: convection. Light: radiation." `kc-rd-4` "the heavier one heats the lighter" → "Something changed: work it through." | Per-option feedback, e.g. `kc-sp-4`: "Some heat leaves to the pads, centre and air, so the real rise is smaller: an upper estimate." `kc-ht-3`: "That one does speed cooling: it raises A, h or ΔT." `kc-rd-4`: "No temperature difference, no net heat flow." Optionally add an equilibrium code so the report's slip groups are right. | spec gap, build default |
| I4 | important | 2 | `en-flow` (:336), `kc-en-4` (:353), `en-spread` (:347) | The rubric asks that hints not give the answer before the third. Here hint 1 does: "Hot to cold." *is* the answer to "Heat flows…" and to "Which happens on its own?". `en-spread`'s hint 2 quotes the right option. | Press "Get a hint" once on `en-flow`; the hint states the answer. | Hint 1 → "Which is hotter?"; hint 2 → "Which way does heat go on its own?"; hint 3 as now. These are spec A7 texts, so they need approval. | spec |
| N1 | nit | 3 | `model.js:132`, `workbench.js:29`; spec A6 L1 and L2 | The worked example "20 °C → 68 °F" is `kc-rd-3` ("68 °F in °C?") run backwards. The worked stop from 12 m/s, 0.100 kg, 60% (95.6 °C) is also a row of the `p-sp-stop` sheet. | The worked example works out `kc-rd-3`, run backwards. | Use 25 °C → 77 °F, and 13 m/s for the worked stop. | spec |
| N2 | nit | 4 | `ht-write` (:398), spec A7 | "Which would you pick for a long descent" leans toward rotor-choice advice, which B8 excludes. | — | "Which model design settles cooler on the model section, and why?" | spec |
| N3 | nit | 8 | `questions.js:233,242,264,397`; `workbench.js:46,50,64,81` | Assumption codes "(A1)", "A4", "(A5)", "(A6)" appear in student text. Unlike the F-codes, they have no key on the page. | "Less heat stays, so the real rise is smaller (A1)." | Replace them with words ("model assumption: …"), or list A1–A8 beside the references. | spec + build |
| N4 | nit | 4 | `model.js:37` (DOT note; spec B6; check-site enforces it) | "Many mountain-bike brakes use mineral oil, which it doesn't cover." 49 CFR 571.116 does mention hydraulic-system mineral oil, but sets no boiling-point minimum for it. The "many MTB brakes" part isn't sourced in the brief. | — | "…mineral oil, for which it sets no boiling-point minimum." Needs approval, and check-site's string updated with it. | spec |
| N5 | nit | 4 | `hot-rotor.js:238` (board references), `model.js:81` | The board's reference list leaves out F7, which Lessons 2 and 3 cite. Only the Heat Sheet lists it. The F17 entry names the Alpe d'Huez tourist office but links only to NASA. | — | Add F7 to the board's list; link or drop the tourist-office mention. | build |
| N6 | nit | 8 | `questions.js:490` (`f-en-heat`) | Round C reads "A electric motor". | Final round C, item 14. | Choose "A"/"An" by the device name. | build |
| N7 | nit | 8 | `components/sheet.js:54` | The steep-section rows on the Heat Sheet ("rise", "Plateau, …") give no unit, unlike "The limit" ("in °C"). Large joule answers show as saved, e.g. "2580000 J". | Heat Sheet, "The steep section" block. | Add "(°C)" to those labels. Optionally group digits when displaying (display only, no recalculation). | build |
| N8 | nit | 2 | `lesson-kit/quantity.js` | "452 J/kg°C", "452 J/kgK" and "45.2 J per °C" (the prompts' own wording) can't be read. The student is told the format and the try isn't counted, so it's friction, not a penalty. | `sp-find-c` with "452 J/kg°C". | Read `J/kg°C` / `J/kgK`, and "per" as "/". | build (kit) |
| N9 | nit | 7 | readout bench at 390 px | The drawing keeps a 420 px minimum and scrolls inside its box. The °C and °F columns start off-screen with no cue that they're there. | Screenshot `rv-readout-390.png`. | Add a small "scroll →" cue, or the fade used elsewhere. | build |
| N10 | nit | 3, 8 | `questions.js:164,219,294,309,311,346,401`; `workbench.js:93` | Other code/feedback mismatches carried over from the spec, which also put slips into the wrong group in the report: `sp-compare`, `fl-tire`, `gl-why-k`, `kc-gl-1`, `en-spread`, `rd-energy-vs-temp`. Two lines are hard to read: the `gl-write` sample ends "The cold wins a little less than the thin air does.", and "a warm drink never freezes an ice cube back" is awkward and brushes phase change, which is excluded in B8. | — | Tidy alongside I3. | spec |
| N11 | nit | 4 | `model.js:56` (HEAT_FACT) | "Dry air 721" leaves out OpenStax's qualifier: that is c_v; at constant pressure it's 1015. | — | Add "(at constant volume)". | build |

## Spec vs build

| Spec section | Built | Deviation (approved?) |
|---|---|---|
| A1–A5 story, model | as specified; sequel to Glacier to Valley | none |
| A6 Lessons 1–5 | all ten framework steps on each page; hooks verbatim | Within a step, the order differs in places: `sp-ke`/`sp-front` come before Lesson 2's worked example; Lesson 1's scale questions come before its bench. Minor, not approved as such. |
| A7 bank | 87 items; every id present, none extra | `en-motor-heat` hint 2 "255 W" vs the spec's "255.1 W" (I1) — **not approved** |
| A8 misconceptions | codes present | The build uses a code's default feedback where the spec gave none (I3); `heat-of-output`'s rider-specific message became the code default (I1) |
| A9 final | 15 items, 4 rounds, pass at 12 first try | none |
| A10 keys | spec script output identical to A10.2 | none |
| B1 placement | Unit 9 card, five topic pages, Hot Rotor first; Glacier to Valley links on | none |
| B2 reuse | thermal.js, quantity.js kinds, shared components | `energybars.js` not used because it prints numbers (recorded in the implementation report; reasonable, not formally approved) |
| B3 benches | all five, with the controls listed | The readout drawing is narrower. The cooling trace models convection only. The ledger arrow sizes are illustrative. The one-way bench's "run backwards" waits for a guess. All recorded in the implementation report. The cooling bench's speed is as the spec says, but see B1. |
| B4 progress | 112 kinds → 15 skills; rewards rows; check-site; knowledge base | none |
| B5 visuals/a11y | as specified | N9 |
| B6 disclaimers | all six plus the DOT note, placed as required, enforced by check-site | none (wording issue N4 is the spec's) |
| B7 acceptance | #1–#13 met (B7 #3 unit forms all pass) | #7 (no hint prints its own answer) is met in the numeric sense; I4 is the conceptual version |
| B8 non-goals | no brands, no service steps | B1 and N2 brush the "not riding advice" non-goal |

## Evidence log

**Commands (scratchpad scripts in `/private/tmp/claude-501/s/105793505876/scratchpad/review/`):**

```
$ node review/recompute.mjs "$PWD"
band area 0.02011 drop 1.9612 PPE 1921.9 Pf 1030.0 Tv 10.497 Tt -6.572
recomputed 61 bank answers: 61 agree (within 0.2%), 0 differ []
traps inside the answer window: [] · choice items without exactly one correct: []
practice readout count 48 | sheet 1: A new reading: 0 °C in K? | p-rd-convert=273.1
practice stop count 54 | sheet 1: A new stop: 8 m/s, a 0.08 kg steel ring, front 50%. | p-sp-stop=44.25
practice cool count 108 | sheet 1: A new plateau: 400 W in, h = 2.4 W/°C, air 0 °C. | p-ht-steady=166.7
practice cold count 75 | sheet 1: A new tire: 150 kPa gauge at 15 °C, now at -10 °C. | p-gl-gauge=128.9
practice oneway count 60 | sheet 1: A new flow: 200 J from 400 K into 270 K. | p-en-entropy=0.2407
final 1 … f-en-entropy=1.159   (round A, all 15 checked by hand from the prompts: all agree)
final 3 … f-en-entropy=2.029   (round C, all 15 checked by hand from the prompts: all agree)

$ node review/checkers.mjs "$PWD"
"149 °C" in sp-front → wrong-unit | That's a unit of temperature. This answer is an energy.
    25 choice: right option accepted
    71 choice: wrong option rejected with feedback
   467 right answer (3 s.f.) accepted
   467 right answer (full) accepted
   467 random wrong rejected
   748 trap rejected with its code
   205 quantity without unit not accepted
   205 quantityText form accepted
    23 B7 #3 / unit forms
FAILS 1 [["B7 #3 / unit forms",["sp-find-c","452 J/kgK","unreadable"]]]   (my extra form, not in B7 #3 → N8)

Spec A10.1 script --show vs A10.2: IDENTICAL; Checks: 3337 passed, 0 failed.
Early-hint scan (hints 1–2 of every numeric item, bank + practice + finals) for the answer at 3 s.f.: 0 hits.

$ node scripts/test-hot-rotor.mjs   → Checks: 3395 passed, 0 failed.
$ node scripts/test-thermal.mjs     → 19/19 passed
$ node scripts/test-quantity.mjs    → 155/155 passed
$ node scripts/check-site.mjs       → 824/824 checks passed.
offline suites (all scripts/test-*.mjs except the 11 live ones): 57 run; failed: none

$ node review/walk.mjs   (headless Chrome, local server, fresh profile)
PASS  topic temperature-and-heat: first Hot Rotor link opens #readout
PASS  topic specific-heat: first Hot Rotor link opens #stop
PASS  topic heat-transfer: first Hot Rotor link opens #cool
PASS  topic thermodynamics: first Hot Rotor link opens #cold
PASS  topic entropy: first Hot Rotor link opens #oneway
PASS  Solution is held back until two tries
PASS  Keyboard: Tab reaches the readout line (role=slider) with a visible focus ring
PASS  Keyboard: arrows and End move the line; aria-valuetext in words
PASS  Every bench control has an accessible name
PASS  Each bench has an aria-live line, a text description and labelled/hidden svgs
PASS  Final at 11 of 15 first tries does NOT certify, and says what to do next
PASS  Round 2 at exactly 12 of 15 certifies
PASS  No undefined, NaN, [object or Infinity on any page
PASS  Reduced motion: the steep section shows its end state at once
PASS  390 px: no page scrolls sideways (all pages incl. sheet, report)
PASS  No page errors
16/16 passed
```

**B1, recomputed:**
- **Same grade, speed changed:**
  - P_brake(5) = 100·9.8·5·0.1961 − ½·1.15·0.357·125 ≈ 961 − 26 = 935 W; front 561 W → 10.5 + 561/2.4 ≈ 244 °C.
  - P_brake(15) ≈ 2,883 − 693 ≈ 2,190 W; front ≈ 1,314 W → 10.5 + 1,314/5.6 ≈ 245 °C. (ρ = 1.15 kg/m³ is the value that gives the spec's 205.3 W drag at 10 m/s.)
- **As built (P held at 1,030 W):** 10.5 + 1,030/2.4 = 440 °C at 5 m/s; 10.5 + 1,030/5.6 = 194 °C at 15 m/s.
- **Code:** `coolTrace` uses `P = st.brake ? SECTION.front : 0` for every speed.

**Screenshots looked at:**
- `rv-final-11.png`: 11/15 shown in amber, with the pass mark stated.
- `rv-readout-390.png`: the drawing is cut at the °C column (N9).
- `rv-oneway-390.png`, `rv-sheet-390.png`: readable.
- The implementation's 1280 px set (`hr-*.png`): the opening, every bench, the Heat Sheet and the report.

**Sources opened by the content auditor (2026-12-14):**

| Source | Supports the lab's wording? |
|---|---|
| Feier, Way & Redfield 2020 (MDPI Proceedings 49(1) 100) | Yes: 406–410 K, the 550 K halt quote, C_dA 0.357 m², heat mostly leaves from the disc, ~350–400 W |
| 49 CFR 571.116 (govinfo) | DOT values exactly as in the lab; the mineral-oil wording slightly overstated (N4) |
| OpenStax §7.6 Table 7.2 | Yes: 20/30/35/98 as representative values |
| OpenStax §13.3 Example 13.6 | Yes |
| OpenStax §15.6 | Yes; the quote is verbatim |
| OpenStax §14.2 Table 14.1 | Yes; air needs the c_v qualifier (N11) |
| O*NET 49-3091.00 | Yes; both quotes verbatim |

## Not verified

- **Sources not opened** (the lab's wording matches the brief's quotes):
  - OpenStax §13.1, §14.5–14.7, §15.1, §15.3
  - NASA Earth Atmosphere Model
  - O*NET 17-2141 and 17-2131
  - the maker's rotor page
- **Saving progress to a signed-in account** was not exercised: the walkthrough ran on device storage, and the live suites weren't run, per CLAUDE.md.
- **No screen reader was used.** Accessible names, live regions and keyboard paths were checked by script.
- **Print:** checked by the implementation's run-through (one Letter page). Not re-checked here.

## Changes made during review

None during the review itself. The approved fixes are recorded below, under "Fixes applied (2026-12-14)".

**Proposed fixes:**

- **Spec addendum** (needs your approval; changes A6/A7/B3/B6 wording):
  - B1: option (a), relabel the speed control as airflow with brake power held, and drop the 0 m/s / brake-on case
  - I2: the "spinning the wheel faster" line
  - I4: the three hints
  - N1: worked-example numbers
  - N2: `ht-write` wording
  - N4: DOT-note wording
  - N10: the remaining wording tidy-ups
- **Build fixes** (within the spec):
  - I1, I3, N3, N5, N6, N7, N9, N11
  - N8 in the kit

---

## Fixes applied (2026-12-14)

**Approved in chat:** "approve all fixes, B1 option (a)". The spec changes are recorded as **Addendum 1** in `lesson-specifications/approved/physics/physics-u9-thermal-physics.md`, with the frontmatter `addendum_1`, marked lines, and a table at the end.

| # | Fix | Where |
|---|---|---|
| B1 | **The control:** "Airflow past the rotor (sets h)", with a visible label. **The note beside it:** with the brake on, the brake power stays at the steep section's 10 m/s value, and the bench "isn't about how fast to ride". **Still air:** picking 0 m/s turns the brake off, and turning the brake on from 0 picks 10 m/s. A saved "brake on in still air" state is corrected on load. **Text updated to match:** the announcements, the description, the model line and docs/HOT-ROTOR.md. | `components/labs.js` (cooling bench), `logic/model.js` (`MODEL_LINES.cool`), spec A6 L3 and B3 |
| I1 | Hint 2 is now "255.1 W." (5.1 W is accepted). The 5.00 W trap says "2% of the input (250 ÷ 0.98), not 2% of the output." | `logic/questions.js` `en-motor-heat` |
| I2 | "A hot rotor’s heat never turns itself back into wheel speed." | `logic/workbench.js`, spec A6 L5 |
| I3 | **New codes:** `no-difference`, `capacity-mixup`, `estimate-direction` and `cooling-factor-missed`, each in its slip group. **Per-option feedback:** `kc-sp-4`, `kc-ht-3`, `kc-rd-4`, `rd-equil`, `sp-compare`. | `logic/questions.js` A8 and items |
| I4 | Hints 1–2 no longer state the answer on `en-flow`, `kc-en-4` and `en-spread`. | `logic/questions.js`, spec A7 |
| N1 | The worked examples are now 25 °C → 77 °F and a stop from 13 m/s (112.2 °C). The spec's A10.1 `WORKED` list was updated and A10.2 re-run (one line changed). | `logic/model.js` `WORKED`, `hot-rotor.js` title, spec A6/A10, `scripts/test-hot-rotor.mjs` |
| N2 | `ht-write`: "Which model design settles cooler on the model section, and why?" | `logic/questions.js`, spec A7 |
| N3 | The assumption codes (A1, A4, A5, A6) in student text are replaced with "a model choice" / "a model value". | `logic/questions.js`, `logic/workbench.js` |
| N4 | DOT note: "…for which it sets no boiling-point minimum." check-site's string was updated. | `logic/model.js`, `scripts/check-site.mjs`, spec A4/B6 |
| N5 | F7 is listed on the board, unlinked so no brand is named. F17 is split into the tourist office's link and NASA's link. | `hot-rotor.js`, `logic/model.js` |
| N6 | "An electric motor" | `logic/questions.js` `f-en-heat` |
| N7 | The Heat Sheet rows say "in °C". Long digit runs are grouped for display ("2,580,000 J"); the saved answers are unchanged. | `components/sheet.js` |
| N8 | The kit reads "J/kgK", "J/kg°C", "kJ/kgK" and "per" as "/". | `lesson-kit/quantity.js`, `scripts/test-quantity.mjs` (+1 check) |
| N9 | A pinned "Scroll sideways for °C and °F →" cue on the readout bench, shown at ≤ 640 px only. | `components/labs.js`, `styles/hot-rotor.css` |
| N10 | **Per-option feedback:** `rd-energy-vs-temp`, `gl-why-k`, `fl-tire`, `kc-gl-1`, `en-spread`, `en-flow`, `kc-en-4`. **Rewritten lines:** the `gl-write` sample's last line, and the second-law example (a hot drink cooling to the room, with no phase change). | `logic/questions.js`, `logic/workbench.js` |
| N11 | "dry air 721 at constant volume" | `logic/model.js` |

**Checks after the fixes (actual output):**

```
spec A10.1 (amended) --show vs A10.2 (amended): IDENTICAL · Checks: 3337 passed, 0 failed.
node review/recompute.mjs → recomputed 61 bank answers: 61 agree (within 0.2%), 0 differ [] · traps inside the answer window: [] · choice items without exactly one correct: []
node review/checkers.mjs  → FAILS 0 []   (was 1: "J/kgK", now read)
node scripts/test-hot-rotor.mjs → Checks: 3395 passed, 0 failed.
node scripts/test-thermal.mjs   → 19/19 passed
node scripts/test-quantity.mjs  → 156/156 passed
node scripts/check-site.mjs     → 824/824 checks passed.
offline suites: 57 run; failed: none
node scripts/build-knowledge-base.mjs → knowledge base: 5 course maps, 41 activities in the library, 287 references indexed
review walkthrough (review/walk.mjs, 7 new checks for B1, N7, N9) → 23/23 passed
implementation run-through (hr-e2e.mjs) → 46/46 passed
```

**What the new browser checks confirm:**
- **B1:**
  - the control and the held-power note are on the page
  - the announcements say "airflow"
  - 0 m/s turns the brake off ("still air")
  - turning the brake on from still air picks 10 m/s
- **N9:** the cue shows at 390 px and is hidden at 1280 px.
- **N7:** the °C labels are there, and the joules are grouped.

**Screenshots looked at:**
- the cooling bench at 1280 px: visible "Airflow past the rotor (sets h)" label and the note
- the readout bench at 390 px: the cue is visible and isn't clipped

**Status:** every finding is fixed and every check re-run. Gate C is yours: sign off, or send anything back.

## Gate C

Signed off by the owner in chat, 2026-12-14: "Gate C signed off, commit and push".
