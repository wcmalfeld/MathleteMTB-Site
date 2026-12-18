---
slug: ski-physics-u5-momentum-and-collisions
sport: ski
stage: implementation
status: complete
previous: lesson-specifications/approved/physics/ski-physics-u5-momentum-and-collisions-addendum-1.md
---

# Implementation report: Soft Landings, Spec addendum 1 (the same-momentum question)

Built 2026-12-17. Lab: `learning-lab/soft-landings/` (id `soft-landings`), Mathlete Ski Physics Unit 5. Not committed.

## 1. Gate check

- **The spec:** `lesson-specifications/approved/physics/ski-physics-u5-momentum-and-collisions-addendum-1.md`, `status: approved`, approved on 2026-12-17.
  - Approval note: "Approved in chat (Gate B): "I approve on both" … Approved as written; open question 1 keeps the drafted wording, and open question 2 (new numbers for the guided items) is not taken up."
- **Not already built:** there was no `reports/ski-physics-u5-momentum-and-collisions-addendum-1-implementation.md`. The base lab's report covers the original build only.

## 2. Spec verification (before coding)

The addendum's A10 values were recomputed by hand and with the lab's model, then checked again by the new unit tests:

```
node --input-type=module -e "import * as m from './learning-lab/soft-landings/logic/model.js'; console.log('p', m.momentum(50,12), m.momentum(m.M,8), 'KE', m.ke(50,12), m.ke(m.M,8), 'ratio', m.ke(50,12)/m.ke(m.M,8), 'M', m.M)"
p 600 600 KE 3600 2400 ratio 1.5 M 75
```

| Spec item | Spec value | Recomputed | Method | OK? |
|---|---|---|---|---|
| p, 50 kg at 12 m/s | 600 kg·m/s | 600 | 50 × 12; `momentum(50, 12)` | yes |
| p, 75 kg at 8 m/s | 600 kg·m/s | 600 | 75 × 8; `momentum(M, 8)` | yes |
| KE, 50 kg at 12 m/s | 3600 J | 3600 | ½ · 50 · 144; `ke(50, 12)` | yes |
| KE, 75 kg at 8 m/s | 2400 J | 2400 | ½ · 75 · 64; `ke(M, 8)` | yes |
| Distance ratio, same push | 1.5 | 1.5 | 3600 ÷ 2400 | yes |
| M | 75 kg | 75 | `MASS.body + MASS.gear` | yes |

No spec problems were found.

## 3. What was built

1. **`mo-write` (A7, §2 of the addendum)** in `logic/questions.js`:
   - The new prompt, word for word.
   - The three hints, word for word.
   - The new model answer. Its numbers are computed (`ke(50, 12)`, `ke(M, 8)`, `momentum(50, 12)`, `ke(50, 12) / ke(M, 8)`), never typed. The cat-track sentence is gone.
2. **Showing the hints.** The shared written-answer card (`learning-lab/dream-line-project/components/labs.js`, `writtenResponse`) has no hints. Rather than change a component that about 30 lab files use, this lab's own `write` wrapper in `soft-landings.js` adds a "Get a hint" button and a numbered list above the sample. It shows one hint at a time ("Next hint (n left)", then "No more hints"), the same pattern and classes as the kit's `ask.js` (`ls-hints`, `ls-btn--quiet`). Hints for written answers aren't recorded, since the card isn't marked.
3. **`cm-line` hint 2 (review N6):** already built on 2026-12-11. It was checked and is unchanged.
4. **The Landing Report** prints the student's answer under the question's label, which is unchanged. No code change was needed, as the addendum expected.

**Also changed, outside the lab:** `scripts/check-site.mjs`. Its secrets scan crashed (`EISDIR`) before finishing, because the newly installed `supabase-postgres-best-practices` skill is a link to a folder (`.claude/skills/… → .agents/skills/…`), and the scan read every listed path as a file. One condition now skips anything that isn't a regular file (`statSync(...).isFile()`). Nothing else in check-site changed. Without this fix, check-site can't run at all in the current working tree.

## 4. Files created or modified

- **Modified:**
  - `learning-lab/soft-landings/logic/questions.js` (`WRITTEN['mo-write']`)
  - `learning-lab/soft-landings/soft-landings.js` (the `write` wrapper shows written hints)
  - `scripts/test-soft-landings.mjs` (8 new checks)
  - `scripts/check-site.mjs` (the secrets scan skips links to folders)
  - `docs/SOFT-LANDINGS.md` (a Spec addendum 1 section and the new test count)
- **Created:** this report.
- **Not changed:** question ids, skills, `content/classes/activities.mjs`, and every generated file. **There is no SQL to re-run for this addendum.**

## 5. Checks run (actual output)

**Unit tests:** `node scripts/test-soft-landings.mjs`

```
186/186 passed
```

That's 178 before the addendum plus 8 new. The new checks:
- the prompt no longer claims the heavier skier is harder to stop in a short distance
- it asks the new question, with the "more room (a longer run-out or a deeper pad)" wording
- p, KE and the 1.5 ratio, computed
- the sample gives 3600 J, 2400 J, 600 kg·m/s and 1.5 times as far
- no cat track, and no "same speed" switch
- three hints in the spec's wording
- the sample's numbers are computed in the source, not typed
- the lab renders a written question's hints

**Site checks:** `node scripts/check-site.mjs` (after the EISDIR fix above)

```
900/900 checks passed.
```

**Mistake names:** `node scripts/build-mistakes.mjs --check`. This exits 0. The only lines are the two existing notes for intro-to-physics and newtons-laws, which are unchanged.

**Offline suites:** every `scripts/test-*.mjs` except the 11 live-Supabase suites in CLAUDE.md.

```
ran 65; failing: none
```

**Browser run-through** (scratchpad puppeteer-core and local Chrome; the local server was stopped afterwards):

```
PASS  1280: the same-momentum card shows the new prompt
PASS  1280: no hints shown at first, a Get a hint button before the sample
PASS  1280: three hints, one at a time, then "No more hints"
PASS  1280: sample reads 3600 J against 2400 J, 600 kg·m/s, 1.5 times as far; no cat track
PASS  390: the same-momentum card shows the new prompt
PASS  390: no hints shown at first, a Get a hint button before the sample
PASS  390: three hints, one at a time, then "No more hints"
PASS  390: sample reads 3600 J against 2400 J, 600 kg·m/s, 1.5 times as far; no cat track
PASS  No page errors

9 passed, 0 failed
```

The first run failed one check at 390 px: going to the same `#momentum` address didn't reload the page, so the 1280 px hints were still showing. Forcing a real reload fixed the test; the lab itself was fine. I looked at the screenshot at 390 px. The prompt, the textarea, the hint button, the three hints and the closed sample all read clearly.

## 6. Not done or not verified

- **When the sample can be opened (not in this addendum's scope).** The spec's A7 row says "A model answer is shown after submitting", but the shared card lets a student open the sample at any time, before writing anything. This was true of every written question in this lab before the addendum, and it's the same issue as Landing Zone's review finding F1, which was fixed there with a lab-level gate. The addendum didn't ask for it, so it isn't changed. The review should decide whether to apply the same gate here.
- **A full student run-through of the whole lab** wasn't repeated. Only the changed question was checked in the browser, and the unit tests cover the rest.
- **Keyboard:** the new hint button is a native `<button>`, so it works with Tab and Enter, but this wasn't tested by keyboard in the browser.
- **The Node warning.** Every Node run now prints `MODULE_TYPELESS_PACKAGE_JSON`. It comes from the new root `package.json` (added with the Supabase packages), which has no `"type": "module"`. It's harmless and was left alone; it's your call whether to add `"type": "module"` there.

## 7. Owner actions

- **SQL:** none for this addendum. The Landing Zone re-runs from earlier are still pending: `curriculum.sql`, `catalog.sql`, `rewards.sql`, `mistakes.sql`.
- **Decision for the review:** whether to gate the written samples until the student has saved an answer, as in Landing Zone.
- **Next step:** `review-mathlete-lesson ski-physics-u5-momentum-and-collisions` (a re-review, which will be `-review-2.md`). The addendum's acceptance test is that B1 no longer fails the lab.
