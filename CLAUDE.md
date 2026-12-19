# Mathlete

Mathlete is an interest-driven learning platform: real math and science courses taught through the activities students already love, starting with mountain biking (Mathlete MTB, at mathletemtb.com), with Mathlete Ski alongside. This repository holds both the **website** and the **knowledge base** used to design and build its lessons.

## Repository layout

```
CLAUDE.md                  this file
.claude/skills/            the lesson workflow: research → author → implement → review
curriculum/                the knowledge base (see curriculum/README.md)
  mathlete-philosophy.md   why Mathlete teaches the way it does
  teaching-framework.md    how every lesson and lab is structured
  course-map/              GENERATED: units, topics, skills and coverage per course
  standards/               standards notes + GENERATED index of what each lab cites
  source-guidelines.md     how research sources are chosen and recorded (every sport)
  lesson-plans/            lesson plan evidence (research.md), the 50-minute standard, its rubric
  mtb-research/            MTB research briefs, areas, used concepts + GENERATED index of sources cited
  ski-research/            the same for Mathlete Ski
  lesson-library/          GENERATED: every live lab/lesson, its spec and its write-up
lesson-specifications/     lesson specs (PRDs)
  templates/               start every new spec from here
  drafts/                  specs being written or reviewed
  approved/                specs signed off (and, so far, all built)
  reports/                 implementation and review reports
product-specs/             specs for site features (rewards, tutors, organizations, …)

index.html, *.html         the website (served from the repository root)
classes/                   GENERATED course and topic pages (Mathlete Ski's in ski/classes/)
learning-lab/              every lab and lesson, plus the shared lesson kit (learning-lab/lesson-kit/)
content/sports.mjs         the sports (MTB, Ski, …): every sport shares the courses and skill ids
content/classes/           curriculum data: curriculum.mjs (courses → units → topics → skills), activities.mjs (labs ↔ skills, each with a sport)
js/, css/, assets/         site scripts, styles, images
supabase/                  SQL the owner runs by hand (curriculum.sql and catalog.sql are GENERATED)
scripts/                   builders, unit tests, check-site.mjs
docs/                      build write-ups, one per lab or feature
private-content/           git-ignored teacher answer keys: never commit
```

The website deploys to GitHub Pages from the repository root (`.github/workflows/static.yml`). The knowledge base (`CLAUDE.md`, `.claude/`, `curriculum/`, `lesson-specifications/`, `product-specs/`) is left out of the published site. **The repository is public**, so nothing secret goes anywhere in it.

## Building a lesson

Four skills, in order, with an owner approval between each. **`.claude/skills/README.md`** has how to invoke them, and **`curriculum/workflow.md`** has the gates and rules.

1. `research-mathlete-lesson` → a research brief in `curriculum/<sport>-research/` → **owner approves the concept**
2. `author-mathlete-lesson` → a spec in `lesson-specifications/drafts/` → **owner approves the spec** (moves it to `approved/`)
3. `/implement-mathlete-lesson <slug>`: **manual only**. It builds the lab and writes `lesson-specifications/reports/<slug>-implementation.md`.
4. `review-mathlete-lesson` → `reports/<slug>-review.md`, with PASS / NEEDS REVISION / FAIL per category → **owner signs off**

Never skip a gate, and never call anything complete without the output of its checks.

## Strategy (Mission Control)

`.claude/agents/mathlete-mission-control.md` is the strategic agent: "what should we work on next", daily focus, feature evaluation, pilot readiness. It keeps its files in the git-ignored `private-content/strategy/` (north star, pilot readiness, roadmap, decision log, risks, dated reviews), because the repository is public. Brief: `product-specs/missionControl.md`.

**Teacher lesson plans** (one 50-minute class lesson per topic, with the topic's lab as homework) have two more skills: `plan-mathlete-unit` (Gate P: the owner approves the drafts) and `review-mathlete-lesson-plans` (Gate Q: sign-off, then publish). The standard and its evidence are in `curriculum/lesson-plans/`. The plans are private (`private-content/lesson-plans/`), because they hold the answers. Find units with no lab yet in `curriculum/course-map/` (marked "nothing yet").

## Commands

Node lives at `~/.nvm/versions/node/v20.20.2/bin` (add it to `PATH`).

```
node scripts/build-classes.mjs           # course/topic pages + supabase/curriculum.sql (after changing content/classes/)
node scripts/build-catalog.mjs           # supabase/catalog.sql
node scripts/build-teacher-curriculum.mjs
node scripts/build-knowledge-base.mjs    # the generated parts of curriculum/
node scripts/build-mistakes.mjs          # supabase/mistakes.sql: the plain name of every lab's mistake codes
node scripts/check-site.mjs              # site-wide checks: must pass
node scripts/test-<lab>.mjs              # one lab's unit tests
```

Offline unit suites are safe to run. **Don't run the live-Supabase suites unprompted**: test-access, test-coaching, test-organizations, test-progress, test-library, test-rewards, test-teacher-curriculum, test-signup, test-classes, test-assignments, test-whiteboard-live.

## Working rules

- **Commits:** commit or push only when asked; don't stage files either.
- **SQL:** after changing curriculum, catalog or rewards, give the exact files to re-run (usually `supabase/curriculum.sql`, `catalog.sql`, `rewards.sql`). Claude can run them with `psql` (`/opt/homebrew/opt/libpq/bin/psql`), reading the connection string from `~/.mathlete-db-url` (outside the repository; never print it, never copy it into the repo), but **only after the owner approves the named files in that conversation**. Run each file with `-v ON_ERROR_STOP=1 --single-transaction`, in order, stopping at the first error, then verify with read-only queries. Otherwise the owner runs them in the Supabase SQL Editor.
- **Secrets:** never commit `private-content/` (answer keys), `.env`, or any key.
- **Pronouns:** use they/them for anyone whose pronouns aren't stated.
- **Privacy:** keep the owner's personal details out of the site, the specs and any external request.
- **Reports:** final reports in plain language: what was built, what was decided, what the owner needs to do.
- **Brands:** never present a real brand or product as one of the labs' fictional ones. When photos show brands, mention licensing.
- **Numbers:** labelled fictional or simplified wherever they are; real organizations are named as context, never as affiliation.

## Code conventions (labs)

- **Structure:**
  - Vanilla ES modules, no build step.
  - DOM only through `el()` / `svg()` from `learning-lab/lesson-kit/dom.js`, never `innerHTML`.
  - Each lab's CSS is scoped under one root class.
- **Shell:** labs run on the lesson kit's mission shell (`lesson-kit/missions.js`, `mountMissions(target, LAB, opts)`).
  - Only `main.js` talks to the site (progress, auth).
  - The rest of the module is site-independent, and check-site enforces it.
- **Math engines live once, in the kit:**
  - `frac.js` (exact fractions)
  - `expr.js` and `equation.js` (expressions and equations, no eval)
  - `poly.js` and `factor.js` (polynomials)
  - `quadratic.js` (exact roots)
  - `stats.js` (statistics, median-of-halves quartiles)
  - `powers.js` and `scinot.js` (powers and scientific notation)
  - `plot.js` (graphs)
- **Answers are computed, never typed in.** Every answer, graph and statistic derives from the lab's model, and tests recompute the spec's numbers.
- **Kit independence:** the kit must not mention any lab by name (check-site).
- **Media spaces:** every lab has a space for the owner's photo or video on its opening page and on each lesson (`learning-lab/video-spaces/labs/<id>.js`, `docs/MEDIA-SPACES.md`); check-site enforces it.
- **Answer recording:** `questionId` is `'<gameId>:<kind>'`, and ids are lowercase.

The detailed build recipe is in `.claude/skills/implement-mathlete-lesson/SKILL.md`. The pedagogy is in `curriculum/teaching-framework.md`.
