---
slug: physics-u2-kinematics
stage: implementation
status: complete
previous: lesson-specifications/approved/physics/physics-u2-kinematics-addendum-1.md
---

# Implementation report: Frame by Frame, Spec addendum 1 (Explore, Apply, Engineer)

Built 2026-12-13. Lab: `learning-lab/frame-by-frame/` (id `frame-by-frame`). Not committed.

## 1. Gate check

- **The spec:** `lesson-specifications/approved/physics/physics-u2-kinematics-addendum-1.md`, `status: approved`, approved on 2026-12-13.
  - Approval note: "Approved in chat (Gate B): "I approve" … Approved as written; the four open questions keep their drafted defaults: the Engineer bench optional at every level, Unit 2 only (Units 4–7 in their own addenda later), default level Apply, badge Lead Analyst."
- **Read in full:** yes, together with the base spec `approved/physics/physics-u2-kinematics.md`.
- **Not already built:** there was no `reports/physics-u2-kinematics-addendum-1-implementation.md`. The base lab's report covers the original build only.

## 2. Spec verification (before coding)

Every A10 value was recomputed twice, each time with independent formulas rather than the lab's model:
- a scratch key script: 153 checks, all passed
- the new Addendum 1 section of `scripts/test-frame-by-frame.mjs`, against the built questions

| Spec item | Spec value | Recomputed | Method | OK? |
|---|---|---|---|---|
| `e-m-range` (95 / 97 frames) | 7.58 / 7.42 m/s | 7.579 / 7.423 | 3 ÷ (frames/240) | ✓ |
| `e-m-spread30` | 1.26 m/s | 1.2587 | 3/(11/30) − 3/(13/30) | ✓ |
| `e-m-fwd` | 5.13 m/s | 5.125 | (x(2.1) − x(2))/0.1, x = 1.25t² | ✓ |
| `e-m-cable` | 2.5 m/s | 2.5 | 7.5 − 5 | ✓ |
| `e-g-mvt` | 2.0 s | 2 | slope 5 = 2.5t | ✓ |
| `e-g-second-diff` | 2.5 m/s² | 2.5 | (x₃ − 2x₂ + x₁)/Δt² | ✓ |
| `e-g-bite-v` / `e-g-bite-t` | 6.25 m/s / 1.75 s | 6.25 / 1.75 | a–t area; 0.5 + 6.25/5 | ✓ |
| `e-c-react` / `e-c-react2` | 10.5 / 36 m | 10.5 / 36 | v·0.4 + v²/7.5 | ✓ |
| `e-c-zone` | 4.69 m/s² | 4.6875 | 7.5²/(2·6) | ✓ |
| `e-c-quad` | 1.11 s (2.89 rejected) | 1.106 / 2.894 | 1.875t² − 7.5t + 6 = 0 | ✓ |
| `e-c-g-unc` | 9.97 / 9.64 m/s² | 9.966 / 9.637 | 2·1.225/(f/240)² | ✓ |
| `e-v-avg-acc` | 9.8 m/s² | 9.8 | Δv/T | ✓ |
| `e-v-touch` | 8.48 m/s at 40.0° | 8.477 / 40.03° | √(vx² + vy²), atan | ✓ |
| `e-v-perp` | 1.97 m/s | 1.971 | speed·sin(40.0° − 26.6°) | ✓ |
| `e-p-inv-vy` / `e-p-inv-v` | 3.92 / 7.84 m/s | 3.92 / 7.84 | g·(96/240); ÷ sin 30° | ✓ |
| `e-p-inv-land` | 7.19 m | 7.19 | touchdown on the 1:2 slope from 4.5 m | ✓ |
| `e-p-60` | 1.33 s / 2.15 m | 1.326 / 2.153 | 2v sin60/g; (v sin60)²/2g | ✓ |
| `e-p-max` | 5.74 m | 5.740 | v²/g | ✓ |
| Clip 03: `ch-acc` → `ch-stop` | 2.0, 8.0, 7.25, 3.38, 0.583, 6.84, 9.32, 9.6 | same | second difference; v = at; components; peak; slope touchdown; speed; 8·0.4 + 8²/10 | ✓ |

The scripts also checked that every trap value in A7 is computed as the spec describes and that no trap equals its answer. No corrections were needed after approval. The two key fixes found while building were build errors, not spec errors:
- A trap on `e-g-second-diff` equalled the answer, so it was dropped. The spec's traps for that item are `dt-not-squared`, `no-divide-dt` and `velocity-for-acceleration`, and all three are present.
- The `ch-stop` "forgot 2a" trap was first coded as 12.8 m; it is now the spec's 16 m (3.2 + 64/5).

## 3. What was built

- **Levels in the mission shell (kit).** A lab can now pass `levels`; Frame by Frame is the only lab that does.
  - The top bar gets a Level radio group (Explore · Apply · Engineer, Apply by default), and the start page gets a "Pick your level" card.
  - The level is saved with the student's progress (`progress.js`'s existing `level`).
  - Pages use `ctx.levelBlock(level, title, …)`: a `<details>` that starts open when the chosen level matches.
- **Optional missions (kit).** A mission marked `optional: true` appears on the board with a dashed "optional" card. It is left out of the progress meter, unlocking, "next mission" links and the final.
- **Each lesson** gained:
  - "In plain words" (Explore) before its hook
  - "Go deeper" (Engineer) before its third act
  - an **Engineer bench** before its completion card, with A6's text
  - The bench is optional at every level and starts open at Engineer. Its summary line reads "Engineer bench (optional) · about N min · k of n done".
- **23 graded bench items and `e-p-drag`** (Lesson 5's written item), with 29 new misconception codes grouped as an eighth slip group, "engineer". Every number comes from the new "Engineer level" section of `logic/model.js`.
- **Clip 03, the Engineer challenge:** an optional sixth mission (`#engineer`), listed after Lesson 5 and before the final.
  - It has a frame table and a labelled sketch, 8 graded parts and the written note `ch-write`.
- **Lead Analyst:** a lab badge for all five benches, `e-p-drag`, all 8 Clip 03 parts and the note.
  - It shows on the board and on the Run Report.
  - Site badges are defined in `rewards.sql`, which has no per-lab badge rows, so `rewards.sql` is unchanged.
- **Run Report:** a second, Engineer page (A9's contents), shown and printed only when Clip 03 and its note are done. It starts on a new printed page.
- **Tutor panel:** the Engineer items are grouped under "Engineer". The summary and stats report the level, benches done, the challenge and Lead Analyst.
- **Question labels:** the level names are now Explore / Apply / Engineer everywhere. The stored values (beginner / intermediate / advanced) are unchanged.
- **Opening time:** it reads "about 3½ hours with the final and the Run Report; add about 1¾ hours for the Engineer benches and challenge" (A9a).

**Decisions within the spec's latitude**
1. **When a bench counts as complete.** A bench item counts as done when it is right *or* its solution has been shown, the same "done" the kit uses everywhere. A9 says "answered correctly (any number of tries)". The kit locks a question once its solution is shown, so a strict rule would leave a student who viewed one solution unable ever to finish the bench, or to earn Lead Analyst. **Approved by the owner 2026-12-13.**
2. **The Clip 03 figure** (frame table and sketch) appears once, at the top of the challenge page, not beside each part.
3. **An "Engineer" card** on the mission board points to the benches and the challenge.
4. **Saving a written answer** now refreshes the page's live parts (a bench's count, the Lead Analyst note). This was found in the browser run-through: the Lesson 5 bench stayed at "5 of 6" until the page was redrawn. The fix is in the lab's own `write` helper, so the shared component is untouched.
5. **The shared tutor panel** (`dream-line-project/components/shared.js`) gained an optional `groupOf(id)`. Without it, ids outside any mission (the bench items) have no group. Labs that don't pass it are unchanged.
6. **The check-site "Fresh start" rule** expected `meter, freshBtn` to be the first items in the top bar. It now also allows the optional level switch in front of them. The rule's intent, Fresh start beside the meter, still holds.

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/lesson-kit/missions.js` | modified (kit) | levels (switch, start card, `ctx.level`, `ctx.levelBlock`), optional missions, summary `level` / `optionalMissions` |
| `learning-lab/lesson-kit/missions.css` | modified (kit) | optional mission card, Level switch (44 px targets), level blocks, the "Pick your level" card |
| `learning-lab/frame-by-frame/logic/model.js` | modified | the Engineer givens and every derived value (Clip 02, Clip 03 and the rest) |
| `learning-lab/frame-by-frame/logic/questions.js` | modified | level names, `LEVELS`, 23 bench items, 8 challenge parts, 2 written items, 29 codes and their feedback, `ENGINEER`, `CHALLENGE_IDS`, `ENGINEER_MINUTES` |
| `learning-lab/frame-by-frame/components/labs.js` | modified | figures: `bite`, `slope`, `clip02`, `clip03` |
| `learning-lab/frame-by-frame/components/sheet.js` | modified | the Run Report's Engineer page |
| `learning-lab/frame-by-frame/frame-by-frame.js` | modified (v1.1.0) | level text, benches, Clip 03 mission, Lead Analyst, Engineer card, tutor grouping, stats, written-save refresh |
| `learning-lab/frame-by-frame/styles/frame-by-frame.css` | modified | bench and level styles; print rules |
| `learning-lab/dream-line-project/components/shared.js` | modified (shared) | tutor panel: optional `groupOf` |
| `scripts/test-frame-by-frame.mjs` | modified | 173 → 190 checks: counts updated, plus an Addendum 1 section (A10 recompute, traps, structure, levels, Lead Analyst, B6) |
| `scripts/check-site.mjs` | modified | Fresh start rule allows the level switch (decision 6) |
| `docs/FRAME-BY-FRAME.md` | modified | Addendum 1 section, SQL note, test count |
| `docs/LESSON-KIT.md` | modified | mission-shell levels and optional missions |
| `lesson-specifications/reports/physics-u2-kinematics-addendum-1-implementation.md` | new | this report |

**Generated:** `supabase/curriculum.sql`, by `build-classes.mjs`: +99 lines, the 33 new question kinds (31 graded, 2 written) and their skill links. `build-catalog.mjs` and `build-knowledge-base.mjs` ran with no change to their outputs. `content/classes/activities.mjs` didn't need editing: it reads the kinds from `questionKinds()`.

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Lab unit tests | `node scripts/test-frame-by-frame.mjs` | `190/190 passed` |
| Answer keys (scratch) | `node …/scratchpad/fbf-addendum-keys.mjs` (from the repo root) | `Checks: 153 passed, 0 failed.` |
| Site checks | `node scripts/check-site.mjs` | `766/766 checks passed.` |
| Builders | `build-classes`, `build-catalog`, `build-knowledge-base` | `wrote 495 files (classes/, supabase/curriculum.sql, the home page's course cards)` · catalog written, unchanged · `knowledge base: 5 course maps, 39 activities in the library, 259 references indexed` |
| Offline unit suites | the 52 offline `scripts/test-*.mjs` (every one except the live-Supabase suites and `test-whiteboard-live`) | all exit 0. For example: `assist-mode 1922 passed, 0 failed` · `race-day-workshop 92/92` · `ride-systems-lab 70/70` · `bike-park-blueprint-lab 66/66` · `speed-by-design 44/44` · `two-bodies 73/73` · `soft-landings 178/178` · `whiteboard 242/242` · `quantity 140/140` · `kinematics 36/36` · `vec 17/17` |
| Browser run-through, Frame by Frame | puppeteer-core + local Chrome (scratch `fbf-e2e.mjs`, local server) | `22/22 passed`: switch defaults to Apply · start card · bench closed at Apply, open at Engineer · trap feedback on `e-m-cable` · all 23 bench items accept their answers and every bench reads done · Lesson 1's graded items untouched · optional Clip 03 card · all 8 parts right · Lead Analyst after the note · Run Report Engineer page, new printed page · Explore opens Explore blocks · 390 px: 44 px buttons, no sideways scroll · no page errors |
| Browser smoke, every other mission-shell lab | scratch `shell-smoke.mjs` | `32/32 labs passed`: every board, mission, final and extension page draws, with no page errors and no level switch |
| Screenshots reviewed | start, bench, board, Clip 03, report at 1280; Lesson 1 at 390 | they look right (one note under §6) |

## 6. Incomplete or not verified

- **The other labs' full e2e scripts** (answer every question, pass the final) were not re-run. They lived in an earlier session's scratchpad. The smoke pass above draws every page of all 32 labs, and their unit suites pass, but it doesn't answer questions on them.
- **Phone top bar:** at 390 px the top bar now wraps to three rows (the Level switch takes a row, and Exit drops to its own). It works and nothing overflows, but it is taller than before. Worth a look in the review.
- **One printed Letter page** for the Engineer page (B5) was checked as "starts a new page", not by producing a PDF.
- **Screen-reader behaviour** of the Level radio group was checked by structure only (role, label, `aria-checked`), not with a screen reader.

## 7. Owner actions

1. **SQL:** re-run `supabase/curriculum.sql` in the Supabase SQL Editor. `catalog.sql` and `rewards.sql` are unchanged.
2. **Decision, made 2026-12-13:** the owner approved decision 1 in §3 ("I approve"): a bench item counts once it is right or its solution has been shown.
3. **Commit:** nothing is committed. The approved addendum (`approved/physics/physics-u2-kinematics-addendum-1.md`) is untracked too.
4. **Next step:** `review-mathlete-lesson` on `physics-u2-kinematics` (Addendum 1).
