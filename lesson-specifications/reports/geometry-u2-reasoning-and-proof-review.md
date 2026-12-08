---
slug: geometry-u2-reasoning-and-proof
stage: review
verdict: needs-revision
previous: lesson-specifications/reports/geometry-u2-reasoning-and-proof-implementation.md
reviewed_on: 2026-12-08
---

# Review: Center Line: The Alignment Table

**Spec:** `lesson-specifications/approved/geometry/geometry-u2-reasoning-and-proof.md` · **Lab:** `learning-lab/center-line/` · **Rubric:** `curriculum/review-rubric.md`

> **Independence:** the same session that built this lab wrote this review. To make up for that, the review didn't rely on the lab's tests or the implementation report:
> - it recomputed the answers by hand, without the lab's helpers or the `logic.js` / `congruence.js` form and partner functions
> - it read the real-world quotes from the downloaded source documents
> - it ran a separate browser pass aimed at what the build run-through didn't cover
>
> Even so, an outside reviewer might catch things this one can't.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | The spec's A10 script: 119/119. A hand recompute of every practice sheet in all six spaces and all four final rounds matches the lab (§Evidence 2). |
| 2 | Answer keys and checking | PASS | Every checker was run on the right answer, equivalent forms (135/2, " 67.5 ", 67.50, "67.5 mm"; seven typed congruence forms), each trap and a wrong value. No hint gives the answer before the third, across lesson, final and sampled practice items. The solution waits for 2 tries. |
| 3 | Instructional quality | NEEDS REVISION | All four lessons have all ten framework elements. But the mirror lacks the spec's △ABC ≅ △EFD preset (I4), and the log bench names the counterexample instead of asking for it (N2). |
| 4 | Sport authenticity and honesty | NEEDS REVISION | 20 quotes match their sources (F1–F14 and both O*NET profiles). The disclaimers are where the spec puts them. But the 2 mm guide is applied to seat-tube gaps and cited as Park Tool's F8, when Park Tool gives it for the pointer-to-dropout gap (I1). |
| 5 | Curriculum alignment | PASS | 81 kinds cover all 12 skills, and the tracking map equals `questionKinds()`. The course map shows Center Line for Unit 2. The MP3, HSG-CO.B.7 and HSG-CO.C.9 quotes were found word for word. |
| 6 | Functionality | PASS | Tests: 116 + 23 + 28 pass, check-site 653/653, 38/38 offline suites. The four topic pages open their lessons, and Exit returns to them. The page keeps answers through a reload, the final passes at 10 of 12, the report renders on 1 Letter page, and no page shows stray undefined/NaN/null text. |
| 7 | Accessibility | NEEDS REVISION | Graded items work fully by keyboard, feedback is announced, and colour is never the only cue. But every bench drops keyboard focus to the page body on each press (I2), and the proof selects' labels don't say which statement they justify (I3). |
| 8 | Student experience | PASS | The story and role hold together: you inspect, then sign off a report. The tone is encouraging. The pages are long because the log repeats under every frame item (N4). |

**Overall verdict: NEEDS REVISION.** No category fails. Three need revision, for fixable problems that don't teach anything false.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| I1 | important | 4 | `logic/model.js` FACTS.F8; `components/labs.js` log caption (line ~41) and rule bench; `center-line.js` Lesson 1 worked example; `logic/questions.js` hints and solutions of `lr-detach`, `lr-detach-2`, `kc-lr-3`, `lr-counter-2`, `f-lr-deduce`. The spec does the same (A6 Lesson 1, item 5) | Park Tool's "under 2mm … within 1mm of center" (F8) is about a small gap between the pointer and the dropout (Result #1 on the Frame Alignment page). The lab applies it to seat-tube gaps too and cites "(F8)". The F8 fact text leaves out "pointer and dropout". | Frame 9: "1.5 mm gap at the seat tube … R2 gives right of center; 1.5 mm is under 2 mm, so it passes the check" and the hint "1.5 against 2 (F8)". Final round A: "seat-tube gap 2.5 mm → … outside the guide". A student reads this as Park Tool's rule for seat-tube gaps. | Change only the wording; no answer changes. F8 becomes "a small gap between the pointer and the dropout '(under 2mm)' means 'a wheel will sit within 1mm of center'". The pass line is labelled everywhere as **the shop's rule (fictional): under 2 mm at either gap, adapted from Park Tool's guide for the dropout gap (F8)**. Record it as a spec addendum (A4/A6 wording). |
| I2 | important | 7 | `components/labs.js`: `logBench`, `ruleBench`, `statementBuilder`, `proofBench`, `mirror` (each `draw()` rebuilds its box with `put`) | Every bench control is rebuilt on every change, so keyboard focus falls to `<body>`, and the next Tab starts at the top of the page. | Tried in Chrome on four benches: focus the mirror's "Match a part" option, press Enter → focus is on BODY. Same for the statement builder's Form option, the log bench's "All ten" and the proof bench's "The template proof". | Before `put`, note the focused control's `data-key` (or its index in the box); after `put`, focus the matching new control. Or re-mark the controls in place, as `segs` already intends. Other labs that share this redraw pattern weren't checked. |
| I3 | important | 7 | `lesson-kit/ask.js` proof type (line ~106) | Each select's label is only "Reason 3" or "Statement 3". B2 says rows read aloud as "Statement 3: …; reason: …". | A screen-reader user tabbing into `gp-proof-1` hears "Reason 2, Choose…" without "LM = MR". | Label each select `Reason for statement ${i + 1}: ${spoken statement}` (and the same for statement blanks). This is a kit change, generic. |
| I4 | important | 3 | `components/labs.js` `mirror` | B3 lists the mirror's presets as △HSL ≅ △HSR and △ABC ≅ △EFD. Only the first is built; `SECOND` is imported but unused. | No way to explore the second pair's matching on the bench before `cg-write-2` and `kc-cg-2`. | Add a two-button preset for the pair (HSL/HSR, or ABC/EFD), with the parts list and matching for each. The drawing can stay on the frame, or show a plain pair of triangles. |
| N1 | nit | 7 | `lesson-kit/controls.js` `segs` | It's a `radiogroup` of `radio` buttons without arrow-key movement. B3 says "form tabs (arrow keys)" and "part picker (arrow keys)". Tab works. | Arrow keys do nothing on Form or Match a part. | Add roving tabindex and arrow keys to `segs` (a kit change: it helps every lab). |
| N2 | nit | 3 | `components/labs.js` `logBench` | B3 says "Find a counterexample" highlights the frames meeting the hypothesis and *asks* which one breaks the conclusion. The bench states "Frame 7 is a counterexample" as soon as it's on the table. | Pressing "All ten" shows the answer to `lr-counter-1`, which sits just below. | Add an ungraded "Which frame breaks it?" pick before the verdict, or hide the verdict until the student picks a frame. |
| N3 | nit | 8 | the log's materials; disclaimer 3 | B5 says the lab's own text uses the site's spelling, but the log says "Aluminium" and disclaimer 3 says "aluminium". The spec itself uses "aluminium" in B6 and A10, so this one is the owner's call. | — | Pick one spelling. If it's "aluminum", disclaimer 3 and the check-site string change together. |
| N4 | nit | 8 | Lessons 1 and 2 | The full log table repeats under every frame item. That's as the spec asks (B5), but Lesson 1 is about 11,600 px at desktop width. | Long scrolling on a phone. | Optionally show the repeated logs collapsed (`logDetails` already exists) after the first one in each section. |
| N5 | nit | — | `components/labs.js` `proofBench` (`shown`); `components/report.js` imports `LOG`, `S`; `labs.js` imports `SECOND` | Unused variables and imports. | — | Remove them (or use `SECOND` for I4). |

## Spec vs build

| Spec section | Built | Deviation | Approved? |
|---|---|---|---|
| A1 metadata, role, artifact | as specified | — | — |
| A2 objectives (12 skills) | the lessons' objective cards; all 12 tracked | — | — |
| A5 model (log, rules, triangles) | identical, field for field (test + hand check) | — | — |
| A6 lessons 1–4 | every element present | the log bench reveals the counterexample (N2) | no |
| A7 items (59 graded, 4 written) | all present, by id | f-cs-ifthen / f-cs-form wording is generated, so a few sentences differ slightly from the A10 glosses (same meaning and key) | not yet: listed in the implementation report |
| A8 misconceptions (40) | all 40 codes, exactly | — | — |
| A9 final | 12 items, 4 rounds, 10 of 12 first try | — | — |
| A9 artifact | every required section | the frame picker offers frames 4, 8 and 9 only (the frames with deduction items) | not yet |
| A10 keys | all match | the gp-solve trap follows A7 (26.25), not the A10 script's 63.75 | not yet (a spec slip; the owner should note it) |
| A10 practice spaces | sizes and rules match | the supplement trap is dropped on the 30 sheets with a 90° angle, to keep B7 | not yet |
| B1 placement and hooks | as specified | — | — |
| B2 kit modules and types | built, generic, tested | the proof rows' spoken labels are missing (I3) | no |
| B3 interactives | all five benches | no △ABC ≅ △EFD mirror preset (I4); no arrow keys (N1) | no |
| B4 progress | 81 kinds; rewards rows; the slip groups | — | — |
| B5 visuals and accessibility | tick marks, arcs and text labels; ✓/✗/— with words; 44 px; 390 px | focus loss (I2); spelling (N3) | no |
| B6 disclaimers | word for word, in the specified places | typographic apostrophes; check-site treats ’ and ' as the same | not yet |
| B7 acceptance | tests 116/116, check-site 653/653 | — | — |
| B8 non-goals | no repair or riding advice; generic gauge drawing; Park Tool named only as the source | — | — |

## Evidence log

**1. The spec's script** (extracted from the approved file, run from the repository root):

```
$ node center-line-keys.mjs "$PWD"
Round C: {"f-lr-conj":"Every frame that has parallel dropouts passes inspection",…,"f-gp-mid":75,"f-gp-solve":14,"f-cg-write":"GHK≅PQR","f-cg-part":"PR","f-cg-cpctc":117,"f-cg-cpctc-x":43}
Practice spaces: {"gpMid":55,"gpSolve":42,"cgCpctc":2663,"csForms":24,"lrLog":40}
Checks: 119 passed, 0 failed.
```

**2. Independent recompute** (`scratchpad/review-center-line.mjs`: forms built by hand from each statement's parts, partners from letter positions, numbers from the spec's rules):

```
ok   p-cs-forms: all 24 sheets' right option equals the hand-built form
ok   Lesson S1 forms equal the hand-built converse, inverse, contrapositive
ok   kc-cs-1: R3’s contrapositive equals the hand-built one
ok   Final A–D f-cs-form equals the hand-built form (4 checks)
ok   p-lr-log: all 40 sheets: hand truth table gives frame 6 as the only counterexample, and it’s the right option
ok   p-gp-mid / p-gp-solve: every sheet = w ÷ 2 and (w ÷ 2 − b) ÷ a
ok   p-cg-part / p-cg-cpctc: every sheet’s partner by letter position, and angle a·x + b with x = (d − b)/(a − c)
  sample proof 50.5 | 32 ;; 54 | 36 ;; 63 | 35.5 ;; 73 | 30 ;; 77 | 23
  sample mirror TU | 31 ;; ∠VUT | 84 ;; YZ | 128 ;; BN | 140 ;; WN | 144
ok   Final A: 71 / 33.5 / DEF≅MNP / NP / 86 (A10)   … B, C, D likewise
ok   number: 67.5, 135/2, " 67.5 ", 67.50 right; 135 → whole-not-half; 270 → doubled; 12 → wrong
  gp-mid 33.75 → quarter | 67.5 mm → correct | −67.5 → sign
ok   congruence: every typed form of the answer right (△HSL ≅ △HSR, HSL=~HSR, triangle lhs ~= triangle rhs, ΔSLH≅ΔSRH, △HSR ≅ △HSL, hsl cong hsr, HSL ≃ HSR)
ok   proof: right reasons pass; "Given" on the last row is circular; a wrong property is rejected
  hint leaks (answer in hint 1 or 2): 0
```

That run reported one failure, and it was the review script's own mistake: it treated △HLS ≅ △HRS as wrong, but it's a correct order (H↔H, L↔R, S↔S). The traps (HSL≅HRS, HSL≅SHR, HLS≅HSR) gave their codes, ABC≅DEF gave "use the triangles' own letters", and HSL≅RSH gave "That matches H ↔ R and L ↔ H…".

**3. Sources.** All 8 source links return 200. The Common Core pages answer 511 to plain requests but read fine in a browser fetch. Quotes found word for word:

| Fact | Source | Result |
|---|---|---|
| F1–F6 | FAI-2 instructions PDF (06/23) | all quotes present (steps 1, 2a–c, "Correcting Alignment") |
| F7, F8 | Frame Alignment page | present; F8 is in "Result #1", about the pointer-to-dropout gap (→ I1) |
| F9 | FFG-2 product page | present |
| F10 | FFG-2 instructions PDF | present |
| F11 | Chainline Concepts | present |
| F12 | Spoke length page | present |
| F13, F14 | O*NET 49-3091.00 and 51-9061.00 | present |
| MP3 (3 quotes), HSG-CO.B.7, HSG-CO.C.9 | Common Core | present |

**4. Suites:**
- `test-center-line` 116/0, `test-logic` 23/0, `test-congruence` 28/0
- `check-site` 653/653
- 38 offline suites, 0 failed

The live-Supabase suites weren't run.

**5. Browser** (headless Chrome, local server):

The build's run-through, re-run during the build: 33/0.

The review pass (`cl-review.mjs`, 17 of 18 passed):
- no undefined, NaN, null or [object Object] text on any of the 9 routes
- keyboard: typed an answer, tabbed to Check (focus ring visible), pressed Enter; the feedback came in a polite live region
- Space and the arrow keys work on choice options
- every control on the log page has a name
- each topic page lists Center Line first, with its hook; the link opens its own lesson, and Exit returns to the topic

The one failure was the review script's: the Lesson 1 page has no drawings to check, so they were checked on the other pages (below).

Follow-up checks:
- **`cl-review2.mjs`:** the counterexample row reads "Frame 7 … ✗ counterexample" with a dashed border. Every drawing is `role=img` with a description. The mirror shows "∠HLS matches ∠HRS" as text.
- **`cl-focus.mjs`:** focus is lost after a keyboard press in the mirror, the statement builder, the log bench and the proof bench (→ I2).

Screenshots looked at:
- the opening screen
- Lessons 1 and 3 in full
- the final after answering
- the report for frame 8
- the phone view of Lesson 4

## Not verified

- Signed-in progress saving (needs the live database).
- A real screen reader (only labels and live regions were checked).
- Other browsers than Chrome.
- Whether other labs share the bench focus loss (I2).
- How long a lesson really takes a student (stated as 30 minutes; not timed).

## Changes made during review

None.

## Changes made after review (approved 2026-12-08)

The owner approved every fix in chat: "apply all the fixes, use aluminum". The verdict above is the review's own and stays as written; Gate C is still the owner's.

### What changed

| Finding | What was done | Where |
|---|---|---|
| I1 | F8 now names its gap: a small gap between the pointer and the dropout. The 2 mm pass line is called **the shop's rule (fictional), adapted from Park Tool's guide for the dropout gap (F8)** in the log caption, the Lesson 1 worked example, the rule bench, R4, final round C's quote, and the options, hints, feedback and solutions of `lr-counter-2`, `lr-detach-2`, `kc-lr-3`, `f-lr-deduce` and the `guide-misread` feedback. No answer changed. | `logic/model.js` (`SHOP_RULE`), `logic/questions.js`, `components/labs.js`, `center-line.js`; spec addendum 1 §1 |
| I2 | Each bench redraws through `reput`, which puts focus back on the same control: matched by its name, else by its position. | `components/labs.js` |
| I3 | Every proof select is labelled with its row: "Reason for statement 3: LM = MR" (spoken form), or "Statement n, whose reason is: …". The proof bench's own selects are labelled the same way. | `lesson-kit/ask.js` (kit, generic), `components/labs.js` |
| I4 | The mirror has a second preset, △ABC ≅ △EFD, with its parts (AB, BC, AC, ∠A, ∠B, ∠C), the partner table, a plain two-triangle drawing, a description, and typed-statement feedback for that pair. | `components/labs.js` (`PAIRS`, `pairSvg`) |
| N1 | `segs` is one Tab stop (a roving tabindex). The arrow keys, Home and End move and pick, with wrap-around. The click behaviour is unchanged for every lab. | `lesson-kit/controls.js` (kit) |
| N2 | With a counterexample on the table, the log bench marks the frames that meet the hypothesis (•) and asks "Which frame breaks it?" (ungraded). Only after a pick does it name the counterexample and say whether the pick was right. | `components/labs.js` |
| N3 | The lab spells it "aluminum" everywhere, including disclaimer 3 ("Never try to bend a carbon or aluminum frame."). The check-site string and the unit test changed with it. | `logic/`, `components/labs.js`, `scripts/check-site.mjs`, `scripts/test-center-line.mjs`, `docs/CENTER-LINE.md`; spec addendum 1 §2 |
| N4 | Only a section's first log opens (Lesson 1's frames 1–6 and each final round's log). The copies under each question start closed. | `components/labs.js` (`logDetails`), `center-line.js` |
| N5 | Removed the unused `shown` in `proofBench`, and the unused `LOG` and `S` imports in `report.js`. `SECOND` is now used by I4. | `components/labs.js`, `components/report.js` |

Also:
- **The spec addendum** (`lesson-specifications/approved/geometry/geometry-u2-reasoning-and-proof-addendum-1.md`) records I1, N3 and the A10 script's `gp-solve` trap slip (26.25 per A7).
- **Eight unit tests were added** for the fixes.
- **The review's browser script was fixed.** It looked for drawings on the log page, which has none (the committed, pre-fix build fails that check the same way). It now checks the proof and mirror pages.

### Checks after the fixes

```
$ node scripts/test-center-line.mjs
Center Line: 124 passed, 0 failed.          (116 before, plus 8 for the fixes)
$ node scripts/test-logic.mjs
logic.js: 23 passed, 0 failed.
$ node scripts/test-congruence.mjs
congruence.js: 28 passed, 0 failed.
$ node scripts/check-site.mjs
653/653 checks passed.
```

All 38 offline suites exit 0. The live-Supabase suites weren't run.

```
berm-lab 67/67 · bike-park-blueprint-lab 66/66 · calculator 155 · carve-lab 83/83 · center-line 124 · circles 37 · congruence 28 · cycle-count 53 · drawing-board 51/51 · dream-line-goes-pro 86/86 · dream-line-project 90/90 · enduro-route-lab 71/71 · frame-the-line 96/96 · halfturn 59 · intro-to-physics 80/80 · jump-lab 42/42 · lift-line 54/54 · logic 23 · map-the-line 82/82 · newtons-laws 92/92 · panel-point 64/64 · project-evolve 72/72 · pump-track-architect 36/36 · pump-track-lab 48/48 · quad-sheet 58 · race-day-workshop 92/92 · race-intelligence-lab 54/54 · ride-systems-lab 70/70 · slope-lab 161/161 · split-report 42/42 · sports 53 · suspension-systems-lab 48/48 · trail-dynamics-lab 49/49 · uplift 124/124 · wayfinder 66 · wheel-bench 198/198 · whiteboard 242/242 · wrap-lab 43/43
```

**Rebuilds.** `build-classes`, `build-catalog` and `build-knowledge-base` were re-run. `supabase/curriculum.sql` and `catalog.sql` came out unchanged: no ids, kinds or skills changed.

**Browser (Chrome, puppeteer-core, local server):**

```
Run-through (cl-run):          33 passed, 0 failed   (every lesson, the final at its pass mark, the report)
Review pass (cl-review):       18 passed, 0 failed
Focus after Enter (cl-focus):  mirror "Match a part" → BUTTON HL · rules "Form" → BUTTON Converse ·
                               log "All ten" → BUTTON All ten · proof "The template proof" → BUTTON The template proof
                               (before the fix, all four went to BODY)
Fix checks (cl-fixes):         19 passed, 0 failed
```

The fix checks cover:
- I4: the second pair's parts and partners, its drawing, and both kinds of typed feedback
- N1: one Tab stop; ArrowRight, End and wrap-around
- N2: the bench asks first; a wrong pick, then the right one
- I1: the shop's-rule wording on the page and no "2 mm guide"
- N3: "aluminum" only
- N4: the first log open, the rest closed
- I3: the proof labels in the question and on the bench
- no page errors

**Screenshots at 390 px.** I checked the mirror with △ABC ≅ △EFD and the log bench asking "Which frame breaks it?". Neither page scrolls sideways (scrollWidth 390).

### Seen while checking (not changed)

- **The log table at phone width.** At 390 px the table scrolls sideways as designed, but its narrow first columns break words mid-word ("Fra/me 1", "Ste/el"). This was there before the fixes. A small CSS change (no mid-word breaks in that table) would fix it. It wasn't applied, because it wasn't among the approved fixes.
- **Other labs and `segs`.** Other labs that redraw a whole box on every change will still lose focus. `segs` now keeps focus whenever a lab re-marks rather than redraws.

### Still for the owner

- **Gate C:** sign off on the lab, or send it back. The kit changes need sign-off too: `logic.js`, `congruence.js`, and the `congruence` and `proof` ask types, plus the I3 label change in `ask.js` and the N1 keyboard change in `controls.js`.
- **SQL to re-run (unchanged from before):** `supabase/curriculum.sql`, `supabase/catalog.sql` and `supabase/rewards.sql`.
- **Nothing is committed.**

## Gate C

**Signed off 2026-12-08** by the owner, in chat: "Gate C signed off for Center Line, commit and push". That covers what was put to the owner for this gate:
- Center Line itself, with addendum 1 and the fixes above
- the kit changes: `lesson-kit/logic.js`, `lesson-kit/congruence.js` and the `congruence` and `proof` ask types (from the build), plus the `ask.js` proof labels (I3) and the `controls.js` `segs` arrow keys (N1) from this review
