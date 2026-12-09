---
slug: physics-u2-kinematics
stage: implementation
status: complete
previous: lesson-specifications/approved/physics/physics-u2-kinematics.md
---

# Implementation report: Frame by Frame

## 1. Gate check

- **The spec:** `lesson-specifications/approved/physics/physics-u2-kinematics.md`, `status: approved`, approved on 2026-12-08. Approval note: "Approved in chat (Gate B): "approve the frame by frame spec". Approved as written; the four open questions keep their drafted defaults: the name Frame by Frame, a 15-item final covering 12 of 22 skills, 32.2 ft/s² in Jump Lab feet mode, and sim.js deferred."
- **Read in full:** yes.
- **Not already built:** no implementation report existed before this one.

## 2. Spec verification (before coding)

Every A10 value was recomputed with the spec's key script, using the kit's `frac.js` with g = 49/5 and floats for angles. The command was `node frame-by-frame-keys.mjs "$PWD"` (scratchpad copy of A10.1). Result: **435 checks passed, 0 failed.** It was re-run after the build with the same result.

The table shows a sample. `scripts/test-frame-by-frame.mjs` rechecks all of them independently, with its own formulas.

| Spec item | Spec value | Recomputed | Method | OK? |
|---|---|---|---|---|
| Drop-in end speed, distance | 7.5 m/s, 11.25 m | 7.5, 11.25 | v = at, ½at² (Frac) | ✓ |
| Gate time, frames | 0.40 s, 96 | 0.4, 96 | 3 ÷ 7.5; × 240 | ✓ |
| Takeoff components | 6.495, 3.75 m/s | 6.4952, 3.75 | 7.5 cos/sin 30° | ✓ |
| Airtime, peak, range | 0.765 s, 0.717 m, 4.97 m | 0.76531, 0.71747, 4.9708 | 2vy/g, vy²/2g, vx·T | ✓ |
| Touchdown on the landing | (6.10, −0.80) | (6.0999, −0.79995) | quadratic, later root | ✓ |
| Braking zone | 2.0 s, 7.5 m | 2, 7.5 | v/a, v²/2a | ✓ |
| g from the glove | 9.8 m/s² | 9.8 | 2h/t², t = 120/240 | ✓ |
| Start to lip | 21.3 m, 18.4° | 21.345, 18.435 | √(20.25² + 6.75²), tan⁻¹ | ✓ |
| Final rounds A–D (60 values) | A10 table | all equal; no two in one window | per-item formula | ✓ |
| Practice pools | 44 / 38 / 84 / 38 / 10 / 40 / 24 / 35 / 42 | same | A10.1 rules | ✓ |
| Jump Lab card | 27 km/h, 30°, 0 m, −0.80 m | 27, 30, 0, −0.80 (on its 0.05 m grid) | from the model | ✓ |

**Corrections needed:** none.

## 3. What was built

One mission-shell lab, `learning-lab/frame-by-frame/`, with root class `.fbf`, five lessons (routes `#frames`, `#graphs`, `#brakes`, `#vectors`, `#air`), the 15-item final "Ride-Data Analyst" and the Run Report. See `docs/FRAME-BY-FRAME.md` for the full tour.

**Kit:**
- three new pure modules: `quantity.js`, `vec.js` and `kinematics.js`
- a new `quantity` question type in `ask.js`, with one box or several

**Decisions within the spec's latitude:**

1. **Multi-box practice sheets.** The spec's sheets ask for several answers under one kind. For example, `p-m-gate` asks for a time and a velocity, and `p-p-flight` asks for airtime, peak and range. So the quantity type takes `fields`: each box is graded on its own, and the sheet is right when every box is.
2. **Extra unit spellings.** `quantity.js` also accepts mm, km/hr, m/s/s, sec, and the word forms (meter(s), metre(s), second(s), degree(s)), beyond B2's list. These are more forgiving and never wrong.
3. **The F3 source** (a phone's slow-motion spec) is listed in the Run Report's sources without a link, so no brand appears in the lab. The spec says no brand is named.
4. **The projectile "components" skill** (`phys1.projectile-motion.components`) is tracked under the idea `launch-components`, because "components" is also a Vectors skill. `skillOf` maps it back to the full skill id, so tracking uses the spec's id.
5. **Listing order on Projectile Motion.** Topic pages list the activity whose home is the topic first, so Jump Lab (home Projectile Motion) would have outranked Frame by Frame there, against B1.
   - I added an opt-in field, `leadsOn: [topicIds]`, in `content/classes/model.mjs`. It ranks an activity with the home lab on the topics it names; between them, the order in `activities.mjs` decides.
   - Frame by Frame sets it for Projectile Motion and sits before Jump Lab.
   - A first attempt applied this to every lab with a stage on a topic, but that reordered three Algebra pages. The opt-in version changes only the physics pages (diffed against the pages built before the change).
6. **Jump Lab card.** The settings come from the model: 27 km/h is 7.5 × 3.6 rounded to Jump Lab's 0.5 km/h step, and −0.80 m is the touchdown on its 0.05 m step.

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/frame-by-frame/index.html` | new | the lab's page (Runoff's structure) |
| `learning-lab/frame-by-frame/main.js` | new | site connection: progress, session, exit and course links, breadcrumb |
| `learning-lab/frame-by-frame/frame-by-frame.js` | new | `LAB` config, five lesson pages, final, Run Report, report |
| `learning-lab/frame-by-frame/logic/model.js` | new | Clip 01, disclaimers, facts, refs, practice pools, final rounds |
| `learning-lab/frame-by-frame/logic/questions.js` | new | A7 bank (73 lesson items), practice generators, final, misconceptions, slip groups, skills |
| `learning-lab/frame-by-frame/logic/workbench.js` | new | 21 workbench cards (simple and advanced) |
| `learning-lab/frame-by-frame/components/labs.js` | new | the drawings and the seven interactives, plus the Jump Lab card |
| `learning-lab/frame-by-frame/components/sheet.js` | new | opening art and the Run Report |
| `learning-lab/frame-by-frame/styles/frame-by-frame.css` | new | lab styles, scoped under `.fbf`; print rules |
| `learning-lab/lesson-kit/quantity.js` | new | quantities with units (B2) |
| `learning-lab/lesson-kit/vec.js` | new | 2-D vectors (B2) |
| `learning-lab/lesson-kit/kinematics.js` | new | constant-acceleration solver and projectiles (B2) |
| `learning-lab/lesson-kit/ask.js` | modified | the `quantity` type |
| `learning-lab/jump-lab/index.html` | modified | g = 9.8: `G`, "9.8 m/s²", "32.2 ft/s²" (B1); nothing else |
| `content/classes/activities.mjs` | modified | the activity entry and its question map |
| `content/classes/model.mjs` | modified | the opt-in `leadsOn` ordering (decision 5) |
| `supabase/rewards.sql` | modified | activity row and `frame-by-frame.final` row |
| `scripts/check-site.mjs` | modified | LABS entry, B6 placement, topic pages, Jump Lab g, link-out, kit engines, kit-coupling names |
| `scripts/test-frame-by-frame.mjs` | new | lab tests (173, with the review-fix checks) |
| `scripts/test-quantity.mjs`, `test-vec.mjs`, `test-kinematics.mjs` | new | kit tests (54, 17, 36) |
| `curriculum/mtb-research/used-concepts.md` | modified | new row (video analysis of a ride); Frame by Frame added to the jumps row |
| `docs/FRAME-BY-FRAME.md` | new | build write-up |

**Generated files:**
- `classes/index.html`, `classes/physics/index.html`, and the five Unit 2 topic pages (`kinematics`, `motion-graphs`, `accelerated-motion`, `vectors`, `projectile-motion`)
- `classes/topic-index.json`, `index.html` (the course cards' activity count)
- `supabase/curriculum.sql`, `supabase/catalog.sql`
- `curriculum/course-map/physics.md`, `curriculum/lesson-library/index.md`, `curriculum/mtb-research/sources.md`, `curriculum/standards/index.md`

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Spec keys | `node frame-by-frame-keys.mjs "$PWD"` | `Checks: 435 passed, 0 failed.` |
| Lab unit tests | `node scripts/test-frame-by-frame.mjs` | `169/169 passed` |
| Kit tests | `node scripts/test-quantity.mjs` · `test-vec.mjs` · `test-kinematics.mjs` | `54/54 passed` · `17/17 passed` · `36/36 passed` |
| Site checks | `node scripts/check-site.mjs` | `678/678 checks passed.` (Frame by Frame lines below) |
| Offline unit suites | every `scripts/test-*.mjs` except the live-Supabase ones | 44 suites, all exit 0 (below) |
| Browser run-through | puppeteer-core + local Chrome, `http://127.0.0.1:8780` (scratchpad `e2e/fbf-e2e.mjs`) | `50/50 browser checks passed.` `console errors: []` |
| Screenshots reviewed | opening, each lesson, final, Run Report (screen and print PDF), 390 px | reviewed (findings in §6) |

**check-site, the Frame by Frame lines:**
```
PASS  Frame by Frame styles are all scoped under .fbf, braces balanced
PASS  Frame by Frame module doesn’t depend on the site (only its page connects it)
PASS  Frame by Frame page loads progress tracking in order, then the kit and mission-shell styles, then its own, then the module
PASS  Frame by Frame runs on the shared mission shell
PASS  Frame by Frame practice sets are wired the way the shell expects
PASS  Frame by Frame never builds HTML from strings
PASS  Frame by Frame question kinds are registered in supabase/curriculum.sql (102)  (lab: 102 | sql: 102)
PASS  Frame by Frame is linked from its home topic and a related one
PASS  Frame by Frame earns lab XP on certification, and its final counts as an assessment
PASS  Frame by Frame carries its four disclaimers word for word (fiction, physics not riding, the model leaves things out, never film a jump)
PASS  Frame by Frame shows the disclaimers where the spec says: 1 and 2 on the opening and the Run Report, 3 beside the frame scrubber and the air frames, 4 beside the Tracker mention in Lesson 1 and on the Run Report
PASS  Each Physics Unit 2 topic page opens Frame by Frame at its own lesson, listed first; Jump Lab is still listed on Projectile Motion
PASS  Jump Lab uses g = 9.8 (Physics course-wide): G is 9.8 and no 9.81 or 32.17 remains on its page
PASS  Frame by Frame computes its clip and every key from the model with the kit (kinematics.js and vec.js); its Jump Lab card links out in a new tab
PASS  Typed quantities, vectors and constant-acceleration kinematics live in the kit, pure and with no eval, and ask.js grades the quantity type
PASS  Lesson kit doesn’t depend on the site or on any one lesson
678/678 checks passed.
```

**Offline suites:**
```
test-berm-lab (exit 0): 67/67 passed
test-bike-park-blueprint-lab (exit 0): 66/66 checks passed.
test-calculator (exit 0): 155 passed, 0 failed.
test-carve-lab (exit 0): 83/83 passed
test-center-line (exit 0): Center Line: 124 passed, 0 failed.
test-circles (exit 0): 37 passed, 0 failed.
test-congruence (exit 0): congruence.js: 28 passed, 0 failed.
test-cycle-count (exit 0): 53 passed, 0 failed.
test-drawing-board (exit 0): 51/51 checks passed.
test-dream-line-goes-pro (exit 0): 86/86 checks passed.
test-dream-line-project (exit 0): 90/90 checks passed.
test-enduro-route-lab (exit 0): 71/71 checks passed.
test-frame-by-frame (exit 0): 169/169 passed
test-frame-the-line (exit 0): 96/96 checks passed.
test-halfturn (exit 0): 59 passed, 0 failed.
test-intro-to-physics (exit 0): 80/80 passed
test-jump-lab (exit 0): 42/42 passed
test-kinematics (exit 0): 36/36 passed
test-lift-line (exit 0): 54/54 checks passed.
test-logic (exit 0): logic.js: 23 passed, 0 failed.
test-map-the-line (exit 0): 82/82 checks passed.
test-newtons-laws (exit 0): 92/92 passed
test-panel-point (exit 0): 64/64 checks passed.
test-project-evolve (exit 0): 72/72 checks passed.
test-pump-track-architect (exit 0): 36/36 checks passed.
test-pump-track-lab (exit 0): 48/48 checks passed.
test-quad-sheet (exit 0): 58 passed, 0 failed.
test-quantity (exit 0): 54/54 passed
test-race-day-workshop (exit 0): 92/92 checks passed.
test-race-intelligence-lab (exit 0): 54/54 checks passed.
test-ride-systems-lab (exit 0): 70/70 checks passed.
test-runoff (exit 0): 195/195 checks passed.
test-slope-lab (exit 0): 161/161 passed
test-solids (exit 0): 29/29 checks passed.
test-split-report (exit 0): 42/42 checks passed.
test-sports (exit 0): 53 passed, 0 failed
test-suspension-systems-lab (exit 0): 48/48 checks passed.
test-trail-dynamics-lab (exit 0): 49/49 checks passed.
test-uplift (exit 0): 124/124 checks passed.
test-vec (exit 0): 17/17 passed
test-wayfinder (exit 0): 66 passed, 0 failed.
test-wheel-bench (exit 0): 198/198 checks passed.
test-whiteboard (exit 0): 242/242 checks passed.
test-wrap-lab (exit 0): 43/43 checks passed.
```

The live-Supabase suites were not run, per CLAUDE.md.

**What the browser run-through covers (50 checks):**
- The opening and its disclaimers.
- Typed answers:
  - 27 km/h is accepted as 7.5 m/s
  - a bare "7.5" asks for the unit and isn't counted
  - "7.5 m" is reported as a unit of length
  - +3.75 is caught and −3.75 m/s² accepted for `m-brake-acc`
  - 2.5 s gives the frames-inverted message
- The quantity hint ("a speed, e.g. 7.5 m/s"), and the never-film note beside the Tracker mention.
- The scrubber's model note; ±24 frames by button and arrow key, with focus kept on the button.
- All five lessons through the page, with 2 wrong answers first in each:
  - frames 18, graphs 14, brakes 17, vectors 15, air 18 questions
  - every badge earned, no NaN or undefined text
- The Jump Lab card: new tab, announced, with 27 km/h, 30° and −0.8 m.
- The air frames' model note.
- A reload keeps 5 of 5 and the written answers.
- The calculator steps aside on the final.
- The final:
  - 11 of 15 first tries doesn't certify, and a new round is offered
  - 12 of 15 certifies, in round 2
- The Run Report shows every saved value, the five notes, disclaimers 1, 2 and 4 and the sources. The report page shows the slip groups.
- Print: one Letter page when filled, with five long answers, and when blank; all text black.
- 390 px: no sideways scroll on any page, and every lab control is at least 44 px tall.

## 6. Incomplete or not verified

- **Missing A8 fix texts (fixed).** While writing the tests I found that 26 of A8's fix texts hadn't been copied into the lab's `FEEDBACK`. Two items then showed no feedback at all for a trap: `c-why`'s "it doesn't, it doubles" and `p-land-y`'s 0. All of A8's fix texts are now in, word for word, and the test checks that every trap and wrong option says what went wrong.
- **Opening drawing labels (fixed).** The first screenshots showed the "+ direction of travel" label clipped at the right edge, and "gates 3 m" overlapping "1.0 m board". Both labels were moved and the screenshots re-checked.
- **p-v-sum pool repeats.** The spec's own pool has 24 rows, but (3, 4)×2 and (6, 8)×1, among others, are the same legs, so it holds 20 distinct sheets. This was built exactly as A10.1 says, and the test checks against the distinct rows. A possible spec tidy-up, not an error.
- **Jump Lab feet-mode worked examples.** These were checked at g = 32.2 ft/s², as B1 asks. Every final answer still holds: 20.1 ft, 22.05 mph (22.04 at Jump Lab's actual 32.15), 32.0 ft, 24.4 and 23.3 ft, 23.8 ft. Jump Lab's five missions also accept their reference solutions at the new g (tested).
  - Five intermediate figures in the typed solution steps are now one digit off for 32.2. Examples: "32.2 × 576 = 18,532" should read 18,547; "2g·3 = 193.0" should read 193.2.
  - B1 says "no other change", so they were left as they are. **Owner decision** below.
- **No unit test for Jump Lab before.** `scripts/test-jump-lab.mjs` tests the separate Jump Trajectory Lab, not `learning-lab/jump-lab/`. Jump Lab's g change is covered by the new checks in `test-frame-by-frame.mjs` (§8: G, the displayed strings, the card's readings and the missions) and by check-site.
- **Whiteboard and Scratch buttons in print.** The site-wide buttons print over the bottom of the Run Report's disclaimer block in Chrome's print PDF. This is the same open item as Runoff's "whiteboard print-rule decision". The buttons sit outside the lab's scoped CSS, so it isn't fixed here.
- **Run Report graphs.** The three small x–t, v–t and a–t plots are readable in print but small on screen. A review item if wanted.
- **Not verified:**
  - a screen reader (aria labels and live regions are present and were checked in the DOM only)
  - the real Supabase recording of answers, since no live suites were run

## 7. Owner actions

1. **Re-run SQL** in the Supabase SQL Editor: `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql`.
2. **Decide on Jump Lab's worked-solution digits.** Either update the five intermediate figures in Jump Lab's feet-mode solutions to match 32.2 ft/s², or leave them. The final answers are unchanged either way.
3. **Decide the whiteboard print rule** (shared with Runoff): hide the floating Whiteboard and Scratch buttons in print, site-wide.
4. **Nothing is committed.** Commit when ready, with the earlier uncommitted Unit 2 brief and spec.
5. **Next:** `review-mathlete-lesson physics-u2-kinematics`.

## 8. Review fixes (2026-12-08)

The review (`physics-u2-kinematics-review.md`, NEEDS REVISION) was sent back with `/implement-mathlete-lesson`. The two important findings are fixed; the optional nits N1–N5 are not.

| Finding | Fix | File |
|---|---|---|
| F1: 4-s.f. givens shown rounded, so worked arithmetic didn't add up (2 × 1.23 ÷ 0.25 = 9.8) | `N` shows values exact to 4 dp in full (1.225, 1.764, 14.0625), otherwise 3 s.f. 188 shown strings changed across the bank, practice and final, all givens or worked steps. No answer changed. | `learning-lab/frame-by-frame/logic/model.js` |
| F2: the deceleration slider snapped 3.75 to 4 | Step 0.25 (was 0.5, per the B table, which contradicted its 3.75 preset) | `learning-lab/frame-by-frame/components/labs.js` |
| Tests for both | 4 new checks: N's display rule; no rounded drop height in any prompt, hint or solution (the check finds 134 such lines in the old text, 0 now); the glove shows 1.225 m; every braking preset on its slider grid | `scripts/test-frame-by-frame.mjs` |

**Checks after the fixes (actual output):**
```
node scripts/test-frame-by-frame.mjs   → 173/173 passed
node scripts/check-site.mjs            → 678/678 checks passed.
offline suites (live-Supabase suites skipped) → suites pass=44 fail=0
browser run-through (scratchpad fbf-e2e.mjs) → 50/50 browser checks passed. console errors: []
braking bench probe, initial state → {"ranges":["7.5","3.75"],"outs":["7.5 m/s","3.75 m/s²"],"calc":"7.5² ÷ (2 × 3.75) = 7.5 m"}
```

**Owner decision:** F2 departs from the spec's B table (step 0.5 → 0.25 for the deceleration). Approve it at Gate C, or say if the spec should be amended to match.

