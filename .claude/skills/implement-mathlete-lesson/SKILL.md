---
name: implement-mathlete-lesson
description: Stage 3 of the Mathlete lesson workflow. Build an APPROVED lesson specification into the existing site, following its architecture and reusing the lesson kit, mission shell and existing components; validate the math and answer keys; run the tests and site checks; and write an implementation report listing every file changed and anything incomplete. Run manually only, with /implement-mathlete-lesson <slug>.
argument-hint: <slug> (of an approved spec in lesson-specifications/approved/)
disable-model-invocation: true
---

# Implement a Mathlete lesson (stage 3, manual only)

**Job:** turn an approved spec into a working lab on the site, with evidence that it works.

**Boundaries:**
- Build only what the approved spec says.
- Don't redesign lessons, add or change questions or answers, or add real-world claims. A spec problem goes back to the owner.
- Don't modify unrelated courses, labs or site features.
- Don't add dependencies unless the owner approves first.
- Don't review your own work beyond the required checks: that's `review-mathlete-lesson`.

## Read first

- `curriculum/workflow.md` (gates and evidence) and `CLAUDE.md` (layout, commands, working rules, code conventions).
- **The spec:** Part A for what to teach, Part B for what to build.
- `learning-lab/lesson-kit/missions.js`: its header comment documents the `LAB` configuration.
- **The closest existing lab, as a reference** (see `curriculum/lesson-library/index.md`):

| If the unit needs… | Copy |
|---|---|
| One model across several lessons | `learning-lab/pump-track-architect/` |
| Datasets, charts, a printable report | `learning-lab/split-report/` |
| Typed algebra answers | `learning-lab/wrap-lab/` |
| Graphs and systems | `learning-lab/uplift/` |
| Exact roots | `learning-lab/trail-dynamics-lab/` |

  Read that lab's `docs/<ID>.md` too.
- **For another sport (the spec's `sport`, e.g. Ski):** build the lab the same way, from the same references. For its look, see Carve Lab (`learning-lab/carve-lab/`, `docs/CARVE-LAB.md`) and the Ski styling (`body.lab--ski` in `css/lab.css`). Labs of every sport live in `learning-lab/<id>/`; the `sport` field decides where they're listed (`product-specs/multiSportPlatform.md` D4).
- **Note for Geometry and Precalculus:** no lab exists yet. The kit has no geometry or construction engine and no trigonometry or unit-circle engine. Plan any new kit module in the report before writing it, and keep the kit free of lab names.

## Gate check (stop if it fails)

1. **The spec is approved:** `lesson-specifications/approved/<course>/<slug>.md` with `status: approved` and an approval note. Specs approved before 2026-11-28 have no frontmatter and are grandfathered (see `workflow.md`). A file in `drafts/` is **not** approved: stop.
2. **Not already built:** if `lesson-specifications/reports/<slug>-implementation.md` exists with `status: complete`, stop and point to the review.

## Workflow

1. **Inspect before coding.**
   - Confirm in the code (not from memory) how the reference lab is put together, and how `content/classes/activities.mjs`, `scripts/build-classes.mjs`, `scripts/check-site.mjs` and `supabase/rewards.sql` are wired.
   - Note anything in the spec the architecture can't do.
2. **Verify the spec's math.** Recompute every A10 value with Node and the kit's engines.
   - If something is wrong, **stop and report it to the owner** before building. Don't silently "fix" the spec.
   - Fixes the owner approves are recorded in the report.
3. **Build** in `learning-lab/<id>/`: `index.html`, `main.js`, `<id>.js`, `logic/`, `components/`, `styles/<id>.css`, following the reference lab.
   - **Reuse:** the kit engines, `ask.js` question types, `plot.js`, `controls.js`, and the shared Algebra workbench, predict, tutor and report components.
   - **Computed answers:** all answers come from the model; no typed-in values.
   - **Ids:** question ids are lowercase and unique.
   - **Isolation:** only `main.js` touches the site, and CSS is scoped under the root class.
4. **Wire it into the site** (and only these places):
   1. Add the activity and its skills map in `content/classes/activities.mjs`, with `sport: '<sport>'` for any sport other than MTB. It then appears first on that sport's topic pages (e.g. `ski/classes/…`) and under "Also in …" on the others'.
   2. If the spec says it replaces something, set `listed: false` on the old activity.
   3. Update the topic hooks in `content/classes/curriculum.mjs` (`{ mtb: '…', ski: '…' }`) only if the spec says so.
   4. Run `node scripts/build-classes.mjs`, `node scripts/build-catalog.mjs` and `node scripts/build-mistakes.mjs` (every mistake code the lab can send needs a name in its `MISCONCEPTIONS`; `docs/MISTAKES.md`).
   5. Add the activity row and the `<id>.final` assessment row to `supabase/rewards.sql`.
   6. In `scripts/check-site.mjs`: the `LABS` entry, a disclaimer check (the B6 strings), the topic → lesson link check, and the kit-coupling list.
   7. Run `node scripts/build-knowledge-base.mjs`, and add a row to the sport's `curriculum/<sport>-research/used-concepts.md`.
   8. For another sport, check the lab's `main.js` back link accepts that sport's topic pages (`?from=ski/classes/…`): check-site tests it.
   9. Every lab: add its photo and video spaces (the opening page and one per lesson, more if useful) in `learning-lab/video-spaces/labs/<id>.js`, pass `onPage: videoSpaces('<id>')` from `main.js` and link the stylesheet, as `docs/MEDIA-SPACES.md` describes.
5. **Test.**
   - **Unit tests,** `scripts/test-<id>.mjs`: every A10 value, every question in every practice set and final round (well-formed, accepts its own answer, no trap equals the answer, every misconception code named), presets, and the curriculum mapping.
   - Run `node scripts/check-site.mjs` and every **offline** unit suite. Don't run the live-Supabase suites listed in `CLAUDE.md`.
   - **Browser run-through:** there's no browser-test harness in the repo yet, and puppeteer isn't a repo dependency. If one is available (a scratchpad with `puppeteer-core` and local Chrome), run a full student run-through and look at the screenshots. Otherwise record it as **not run** in the report. Never claim it passed.
6. **Write `docs/<ID>.md`:** the spec check, the experience, kit changes, setup SQL, files and tests.

## Output

- **The lab and its wiring** (above).
- **`lesson-specifications/reports/<slug>-implementation.md`,** from `templates/implementation-report-template.md`:
  - the gate check, the spec verification table
  - **every file created or modified**
  - every check with its **actual pasted output**
  - everything incomplete or not verified
  - owner actions: the SQL to re-run (usually `supabase/curriculum.sql`, `catalog.sql`, `rewards.sql`) and decisions needed
- `status: complete` only if every required check ran and passed. Otherwise `incomplete`.
- **A plain-language chat summary** pointing to the report.
- **Don't commit.** Say that the next step is `review-mathlete-lesson`.
