# MATHLETE: Multi-Sport Platform
## Architecture specification (Phase 0)

**Product:** Mathlete
**Project:** Expanding Mathlete into a multi-sport platform, launching Mathlete Ski with Algebra 1
**Document type:** Architecture specification
**Status:** Approved (D1–D10 as recommended), owner, 2026-11-29: “Approved D1–D10 as recommended, start Step 1”
**Drafted:** 2026-11-29
**Builds on:** `Multi_Organizational.md` (§3.1 resource catalog, §3.6 sports context), `curriculumBasedClassesUpdate.md` (Classes → Course → Unit → Topic → Skill)

This spec decides how a sport plugs into Mathlete. It writes no curriculum content: it doesn't choose any Ski scenario, lesson or question. Those come later, through the lesson workflow (`curriculum/workflow.md`), one unit at a time.

---

# 1. Summary

Mathlete teaches one curriculum through several sports. **A sport is a lens on a course, not a separate course.**

- **One curriculum.** Algebra 1 keeps one set of units, topics and skill ids. That's true whether a student reaches it through mountain biking or skiing.
- **Sport-specific experiences.** Each sport brings its own activities (labs and lessons), its own topic hooks, and its own course copy and cover.
- **One progress record.** A student's mastery of `alg1.slope-and-rate-of-change.calculate-slope` is the same skill wherever they practised it.
- **One platform.** Sports are catalog contexts that organizations switch on, as `Multi_Organizational.md` §3.6 already requires: "Do not create independent applications for these sports."

Mathlete Ski Algebra 1 is therefore **the existing Algebra 1, seen through Ski activities**. It is not a new course.

---

# 2. What exists today

These facts come from the repository on 2026-11-29.

| Area | Today | Sport-aware? |
|---|---|---|
| Curriculum data (`content/classes/curriculum.mjs`) | 4 math courses; Algebra 1 has 9 units, 42 topics. Each topic has one optional `mtb` hook. | **No.** The course copy (`card`, `description`, `intro`, `cover`) is MTB-only. |
| Activities (`content/classes/activities.mjs`) | Linked to skill ids; a topic lists every activity that teaches one of its skills. | **No.** There is no `sport` field. |
| Model (`content/classes/model.mjs`) | Validates ids and links activities to topics. It already supports an alternative structure: the Physics pathway (`physics.mjs`). | No |
| Course pages (`scripts/build-classes.mjs` → `classes/`) | One page per course and per topic. | **No.** The heading "The mountain biking connection" is hard-coded. |
| Learning Lab tools (`js/lab-categories.js`, `js/tools-config.js`) | Categories carry `sport: 'mtb' \| 'ski'`. Ski has 4 categories, and its one live tool is Carve Lab. | **Yes** |
| Ski home (`ski/index.html`) | Live. Its "Courses" link goes to the shared `classes/` pages, which are MTB-themed. | Partly |
| Catalog (`scripts/build-catalog.mjs` → `supabase/catalog.sql`) | Has sport resources `sport.mtb`, `sport.ski` (available) and `sport.surf`, `sport.climb` (coming soon). Labs `require` their sport. | **Partly.** Classes activities are hard-coded `sport: 'mtb'`. |
| Entitlements (`supabase/resources.sql`) | A resource is usable only if it's in the license, switched on, and its required sport context is in the license and switched on. Courses (`course.alg1`) have no sport. | **Yes** (the rule exists) |
| Progress (`progress.sql`, `curriculum.sql`) | Attempts → question (`<gameId>:<kind>`) → curriculum skills. | Sport-neutral (good) |
| Rewards (`rewards.sql`) | XP and badges by skill, unit, course and lab. Some copy is MTB-specific (for example "Complete five interactive MTB labs"). | Copy only |
| Knowledge base and lesson workflow | `curriculum/mtb-research/`, `used-concepts.md`, the `research-mtb-lesson` skill, and the slug `<course>-u<n>-<unit>`. | **No** |
| Teacher Curriculum | MTB-tagged lesson plans. | No (out of scope here) |

The catalog and entitlement layers already model sport as a context. What's missing is sport in the **curriculum data, the course pages and the lesson workflow**.

---

# 3. Decisions

Each decision gives the recommendation, the alternative considered, and the reason. The owner approves or changes each one (§9).

## D1. Shared course and skill tree *(the foundational decision)*

**Recommendation:** Ski uses the existing Algebra 1 course, units, topics and skill ids. There are no `ski-alg1` course ids.

**Alternative:** a separate course per sport (`alg1-ski`) with copied units and new skill ids.

**Why:**
1. **Skill ids are permanent, and progress is stored against them.** Separate trees would split one student's algebra mastery into two records, and tutors would see the same skill twice.
2. **Standards are aligned once.** Algebra 1's 42 topics and their skills are already mapped. Copying them means maintaining two copies forever.
3. **It's what the platform spec says.** `Multi_Organizational.md` §3.6 treats sports as contexts, not applications.
4. **Each future sport costs only its content.** Surf or Climb would add activities and hooks, not a fourth copy of every course.

**Consequence:** "Mathlete Ski Algebra 1" is a *presentation*: the same course, filtered and themed for Ski. The course's skills are still sport-neutral, and only the hooks and activities are sport-specific.

**Escape hatch:** if a sport ever needs a topic the shared course doesn't have, the topic is added to the shared course (with an honest hook only where one exists). The course is never forked.

## D2. Sport becomes a field in the curriculum data

**Activities** get `sport: 'mtb' | 'ski' | …`, defaulting to `'mtb'`. All existing activities stay valid unchanged. The model rejects unknown sports and validates against one `SPORTS` list (D7).

**Topic hooks** move from one string to one hook per sport:

```js
// today
T('slope-and-rate-of-change', 'Slope and Rate of Change', desc, 'MTB hook text', skills)
// after
T('slope-and-rate-of-change', 'Slope and Rate of Change', desc, { mtb: 'MTB hook text', ski: 'Ski hook text' }, skills)
```

- A plain string still means `{ mtb: string }`, so the current file needs no rewrite.
- The existing rule carries over unchanged for every sport: **leave the hook out where there's no honest connection rather than invent one.**
- The `T()` signature stays the same, so no topic or skill ids change.

**Course copy** gets per-sport overrides: an optional `sports: { ski: { card, description, intro, cover, art } }` block on the course. Anything missing falls back to the base copy. The base copy is cleaned up to describe the math. Today's MTB-flavoured base copy moves under `sports.mtb`.

## D3. One generated course site per sport

**Recommendation:** `build-classes.mjs` generates one set of course pages per sport, from the same data.

| Sport | Course pages | Topic page |
|---|---|---|
| MTB | `classes/algebra-1/` (unchanged URLs) | `classes/algebra-1/<topic>/` |
| Ski | `ski/classes/algebra-1/` | `ski/classes/algebra-1/<topic>/` |

On each sport's pages:
- **Theme:** that sport's course copy, cover and hook heading ("The skiing connection").
- **Activities:** that sport's activities first. Other sports' activities for the same topic go under a smaller "Also in Mountain Biking" heading, so a Ski student never meets a dead end.
- **Progress:** the same badges and the same progress bars, because the skill ids are shared.
- **Courses on offer:** only courses with at least one activity in that sport, or that the owner marks as launched (D8). Ski at launch shows Algebra 1 only.

**Alternative:** one topic page with a sport toggle. **Rejected** for three reasons:
- it mixes two brands on one URL
- it's worse for sharing and search
- it needs a stored preference before the page can render the right copy

**URL stability:** existing `classes/` URLs don't change. MTB stays the default, root-level sport.

## D4. Labs stay in one place

Ski course labs live in `learning-lab/<id>/`, beside the MTB labs, as Carve Lab already does. (The `/ski/<id>/` in the `lab-categories.js` header comment is a Ski *category* page, not a lab's page, so it needs no change.) Reasons:
- one place for the lesson kit's relative imports
- one set of check-site rules
- ids that stay unique across sports

The `sport` field (D2) decides where a lab is *listed*, not where its files live. That header comment should be corrected to match.

## D5. Catalog and entitlements

The existing rules apply, with three fixes in `build-catalog.mjs`:
1. Classes activities use their own `sport` (today they're hard-coded `'mtb'`) and `require` that sport's resource.
2. The sport list comes from the shared `SPORTS` list (D7) instead of a local copy.
3. Courses stay sport-neutral (`course.alg1`).

Access to a Ski lab then needs, as today:
- the course or lab in the license
- the `sport.ski` context in the license and switched on
- the resource available

**What an organization needs for Mathlete Ski Algebra 1:**
- `sport.ski`
- `course.alg1`
- the Ski activities (or a plan with `all_resources`)

New plans include nothing by default, so the owner adds these to each plan that should carry Ski.

**Student-facing rule:** a sport's course pages show the "not part of your plan" note (as `js/classes.js` does for courses today) when the sport context isn't enabled, not only when the course isn't.

## D6. Progress and rewards

- **Progress:** nothing changes structurally. Ski activities register question kinds the same way (`<gameId>:<kind>`, lowercase, game ids unique across sports), and their answers count toward the shared skills.
- **Rewards:** XP, streaks and the unit and course badges work as they are. Copy that names a sport becomes sport-neutral, or counts across sports. For example, "Lab Rat: complete five interactive labs" counts labs of any sport.
- **New, optional:** a later cross-sport badge (for example, practising the same unit in two sports). **Not part of this project.**

## D7. One list of sports

A single data file, `content/sports.mjs`, lists each sport:
- id
- name
- status (`available` or `coming_soon`)
- home path (`''` for MTB, `ski/`)
- hook heading
- catalog description

The class builder, catalog builder, knowledge-base builder and check-site all read it. Today the same information lives in three places: `lab-categories.js` sports, the `SPORTS` table in `build-catalog.mjs`, and the hard-coded page heading. Adding a future sport then starts with one row here.

`js/lab-categories.js` stays as the browser's list of Lab categories, and check-site verifies that every category's `sport` exists in `content/sports.mjs`.

## D8. When a sport's course is "launched"

A sport's version of a course is listed on that sport's Classes home once **any** unit has a live activity in that sport. Each unit without one shows "Coming to Mathlete Ski", as the Physics pathway shows its module statuses.

**Alternative:** wait until all 9 units have Ski activities. That delays launch by months, and the MTB activities are linked under "Also in Mountain Biking" in the meantime anyway.

## D9. The lesson workflow becomes sport-aware

Required before the first Ski unit is researched (this is Phase 1 of the workflow plan):

| Item | Today | After |
|---|---|---|
| Lesson slug | `<course>-u<n>-<unit>` | `<sport>-<course>-u<n>-<unit>`, e.g. `ski-algebra-1-u3-linear-relationships`. Existing slugs are grandfathered as MTB. |
| Research briefs | `curriculum/mtb-research/` | One folder per sport: `curriculum/mtb-research/` stays, and `curriculum/ski-research/` is added, each with its own `used-concepts.md` and `source-guidelines.md` additions. Ski will need sources on snow safety, resort operations and equipment standards. |
| Research skill | `research-mtb-lesson`: MTB areas only | Takes a sport and uses that sport's list of areas, which lives in the sport's research README, not in the skill. |
| Course map | Coverage per topic | Coverage per topic **per sport**. Algebra 1 currently shows "42 of 42 live", which would block every Ski brief. |
| Implement skill | MTB reference labs only | Adds Ski listing and catalog wiring, and names Carve Lab as the Ski precedent for visuals. |
| Review skill | Checks against `used-concepts.md` | Checks against the sport's own file. |

These are edits to skills and the knowledge base, made with `skill-creator` and re-run against the research skill's existing evals. They aren't site code.

## D10. Branding and domain

- The domain stays `mathletemtb.com`. Mathlete Ski lives at `/ski/`, as today.
- A separate domain is a later business decision, and D3's path scheme moves to one cleanly.
- Ski pages use the site palette (`css/site.css` `:root`), with sport-specific photography and covers.
- Any photo showing a real brand (skis, resorts, lifts) needs licensing noted. Fictional resorts and products are labelled fictional, and real resorts or organizations are named only as context, never as affiliates (CLAUDE.md rules).

---

# 4. Out of scope

- Any Ski curriculum content: scenarios, lessons, questions, choice of first unit.
- Algebra 2, Geometry, Precalculus and Physics for Ski. The architecture supports them; the build doesn't include them.
- Surf and Climb beyond their existing `coming_soon` catalog rows.
- Ski Teacher Curriculum lesson plans.
- Per-student or per-class sport preference (`Multi_Organizational.md` §3.6 "later").
- A separate domain or app.
- Any change to existing skill, topic, activity or question ids.

---

# 5. Implementation plan

Five steps, each small enough to check on its own. Steps 1–3 change no student-visible MTB behaviour.

## Step 1: Sport in the data model (no visible change)

**Status: built 2026-11-29.** Rebuilding every generator gave no change to any generated file. `scripts/test-sports.mjs` passes 28/28, `check-site` passes 440/440, and every offline lab suite passes.

- Add `content/sports.mjs` (D7).
- `curriculum.mjs`:
  - allow `{ mtb, ski }` hooks, with the string form still meaning MTB
  - add the course `sports` block and move the MTB copy into it
- `activities.mjs`: add an optional `sport`, defaulting to `'mtb'`.
- `model.mjs`: validate sports and hooks, and expose `topic.hooks`, `activity.sport` and `course.copyFor(sport)`.
- **Acceptance:**
  - `node scripts/build-classes.mjs` regenerates `classes/` **byte-identical** to before. MTB pages are unchanged.
  - `check-site` passes.
  - `curriculum.sql` is unchanged.

## Step 2: Per-sport course pages

**Status: built 2026-11-29.** Ski Algebra 1 is at `ski/classes/` (a Classes home, the course page and 42 topic pages), and the Ski home links to it. The 18 math labs' back links accept `ski/classes/…`. The MTB pages are byte-identical. `test-sports` passes 41/41, `check-site` passes 446/446, and every offline lab suite passes. No browser run-through has been done.

- `build-classes.mjs` loops over the available sports and writes `ski/classes/…` (D3), with the sport's copy, hook heading and activity grouping.
- Point the Ski home's "Courses" link to `ski/classes/`.
- check-site:
  - every sport's pages exist
  - links resolve
  - no Ski page shows an MTB hook as its own
- **Acceptance:**
  - Ski Algebra 1 pages render with the units shown as "Coming to Mathlete Ski" and MTB activities under "Also in Mountain Biking".
  - MTB pages are unchanged.

## Step 3: Catalog, entitlements, rewards copy

**Status: built 2026-11-29.** In `catalog.sql`, only the Algebra 1, Geometry and Precalculus descriptions changed (to their sport-neutral copy). Activities take their sport from `activity.sport`. The note when a plan leaves a sport out is in `js/classes.js`, tested with a stubbed page but not in a browser. Lab Rat and the dashboard stat are sport-neutral. `test-sports` passes 49/49, `check-site` passes 452/452, and every offline suite passes. The owner still needs to re-run `catalog.sql` and `rewards.sql`.

- `build-catalog.mjs` reads `sports.mjs` and uses `activity.sport` (D5).
- `js/classes.js` adds the sport-context note (D5).
- `rewards.sql` copy is made sport-neutral (D6).
- **Acceptance:**
  - `catalog.sql` differs only in the expected rows.
  - `check-site` passes.
- **Owner action:** re-run `supabase/catalog.sql` and `rewards.sql`.

## Step 4: Sport-aware lesson workflow (D9)

**Status: built 2026-11-29.**
- **Skill:** the research skill is renamed `research-mathlete-lesson`. It works out the sport first (MTB when the request names none) and stops if that sport doesn't offer the course.
- **Research folders:** `curriculum/ski-research/` holds skiing's areas, source examples, limits and used concepts. The shared rules are in `curriculum/source-guidelines.md`.
- **Workflow:** `workflow.md` gives Ski slugs a sport prefix; MTB slugs are unchanged. The author, implement and review skills are sport-aware.
- **Course map:** Algebra 1 shows "MTB 42 of 42 · Ski 0 of 42".
- **Evals (iteration 3):** the new skill passes 9/9 cases (59/59 assertions), so all 7 MTB cases pass as they did in iteration 2. On the new Ski Algebra 1 Unit 3 case, the pre-change skill stopped because MTB already covers the unit (0/10); the new skill wrote a full Ski brief (10/10). Both versions pass the Ski-doesn't-offer-Geometry case.
- **Checks:** `check-site` passes 455/455.

- Knowledge base:
  - `curriculum/ski-research/` (README with Ski areas, `used-concepts.md`, source notes)
  - per-sport coverage in `build-knowledge-base.mjs`
  - the slug rule in `workflow.md`
  - the templates
- Skills: generalise `research-mtb-lesson` with `skill-creator`, re-run its evals, and update the implement and review skills.
- **Acceptance:**
  - The course map shows Ski coverage "0 of 42".
  - The research evals pass at least as well as the iteration-2 benchmark.

## Step 5: First Ski unit (pilot)

The normal lesson workflow for one Algebra 1 unit chosen by the owner:

research → Gate A → author → Gate B → `/implement-mathlete-lesson` → review → Gate C

- **Acceptance:** the unit's Ski lab is live on `ski/classes/algebra-1/`, its answers count toward the shared skills, and the review report passes.
- Lessons from the pilot are fed back into the skills before the other 8 units.

## Step 6: The whole Ski curriculum laid out

**Status: built 2026-12-02, at the owner's request ("lay out all of the curriculum, ready for each unit to have a lab built").**
- **Courses:** Mathlete Ski offers all four math courses (`content/sports.mjs`). Pages: `ski/classes/`, the four course pages and 169 topic pages.
- **Units:** every unit without a Ski lab says "Coming to Mathlete Ski". Algebra 1 Unit 3 has Lift Line.
- **Ski home:** a Courses section with the four course cards, built from the same data as the MTB home's.
- **Ski course copy:** each course's `sports.ski` block in `curriculum.mjs`.
- **Ski connections:** 157 topics, in `content/classes/sport-hooks.mjs`. The 12 left out are pure-structure topics (proof, congruence, identities).
- **A decision that departs from the Risks table below:** the hooks were written directly rather than through the research workflow. They follow the MTB hooks' rules: classroom scenarios with illustrative numbers, no real statistic, place, event or brand stated as fact, and no terrain, safety or equipment advice. `test-sports` checks for such claims. A unit's real-world facts still come only from its research brief.
- **Not offered:** the physics pathway is built around the bike, so a Ski physics course needs its own design.
- **Ready for labs:** the course maps list every unit's Ski coverage (Algebra 1 Ski 6 of 42, the other courses 0). Each unit is ready for `research-mathlete-lesson`, as in Step 5.
- **Checks:** `check-site` passes 475/475, `test-sports` 53/53, and all 25 offline suites pass.

---

# 6. Risks

| Risk | Mitigation |
|---|---|
| Step 1 accidentally changes MTB pages or ids | Acceptance requires byte-identical `classes/` output and an unchanged `curriculum.sql` |
| Ski hooks invented where no honest connection exists | The existing "leave it out" rule; hooks are written through the research workflow, never filled in to complete a grid |
| Ski topic pages feel empty before labs exist | "Also in Mountain Biking" links, and the "Coming to Mathlete Ski" status (D8) |
| Organizations licensed for MTB only see Ski pages they can't use | The sport-context note (D5); the Ski Classes home isn't linked from MTB pages |
| Ski scenarios involve safety-critical topics (avalanche terrain, speed) | Ski source guidelines require Tier A/B sources and on-page disclaimers; no lesson implies terrain decisions can be made from the model |
| Real resort or brand presented as a lab's fiction | The CLAUDE.md brand rules; the review skill already checks MTB authenticity and is extended to the sport (D9) |

---

# 7. What the owner needs to do

1. **Approve or change D1–D10** (§9).
2. After Step 3: re-run `supabase/catalog.sql` and `rewards.sql` in the Supabase SQL Editor, and add `sport.ski` plus the Ski activities to every plan that should include Mathlete Ski.
3. Before Step 5: choose the pilot Algebra 1 unit.

---

# 8. Success criteria

- A student can open Mathlete Ski → Courses → Algebra 1 and see every unit, its topics, Ski hooks where they exist, and Ski labs as they go live.
- Answers in a Ski lab show up in that student's Algebra 1 progress, alongside any MTB work, on the same skills.
- An organization can license Ski without MTB, or both, using the existing plan tools.
- Adding a third sport requires a row in `content/sports.mjs`, a research folder, a home page and its content, and no change to the course data structure or SQL schema.

---

# 9. Decisions for the owner

| # | Decision | Recommendation |
|---|---|---|
| D1 | Shared course and skill tree, or separate Ski courses | **Shared** |
| D2 | Sport field on activities, per-sport hooks and course copy | As described |
| D3 | URL scheme for Ski course pages | `ski/classes/<course>/<topic>/`; MTB URLs unchanged |
| D3 | Show other sports' activities on a sport's topic pages | Yes, under "Also in Mountain Biking" |
| D4 | Where Ski labs live | `learning-lab/<id>/`, like Carve Lab |
| D8 | When Ski Algebra 1 is listed | Once its first unit has a live Ski lab |
| D9 | Slug and research-folder scheme | `<sport>-<course>-u<n>-<unit>`; `curriculum/ski-research/` |
| D10 | Domain | Stay on `mathletemtb.com/ski/` for now |
