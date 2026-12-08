# Classes

Curriculum-aligned learning, built from
[product-specs/curriculumBasedClassesUpdate.md](../product-specs/curriculumBasedClassesUpdate.md).
Classes sits next to the Lab (the standalone tools on the home page) in the
main nav. The Lab is unchanged.

**Classes → Course → Unit → Topic → Skill**, with **activities** linked to skills.

| Page | Address |
|---|---|
| Classes (the four courses) | `/classes/` |
| A course: one card per unit (its lab, Launch, and a button per topic into the lab at that topic's stage) | `/classes/algebra-1/` (`#unit-slug` scrolls to a unit) |
| A topic: objectives, MTB connection, activities, progress | `/classes/algebra-1/slope-and-rate-of-change/` |

Four courses (Algebra 1, Algebra 2, Geometry, Precalculus), 36 units, 168
topics and 506 skills, exactly as listed in the PRD. One activity so far:
the Slope & Linear Relationships Lab, at its own address
(`/learning-lab/slope-lab/`), shown on Algebra 1 → Linear Relationships →
Slope and Rate of Change and on six related topics (including Geometry →
Slope Review). Topics without activities say so plainly; there are no
placeholder cards.

**Course pages are unit cards (2026-12-07).** Each unit is one card: its lab's
cover photo (or its name), pitch, stage count and time, a Launch button, and
"Jump to a topic": one button per topic that opens the lab straight at that
topic's stage (the activity's `stages`), so a student goes Courses → course →
topic button → the right stage. A topic the lab doesn't teach links to its topic
page. Topic pages stay (objectives, standards, every activity), listed under
"What you'll learn in this unit". A unit with no lab of this sport is one short
row ("Lab coming soon", or "Coming to Mathlete Ski" with the other sport's lab).
The physics pathway's course pages keep the expandable list. Signed-in students
see a ✓ on each topic button they've practised.

**Straight to the right page.** A topic button opens its stage directly (the lab's
`stages`). The Algebra 2 labs' stages (added 2026-12-07) send each topic to the
mission whose graded questions practise its skills most, with two set by the
mission's own focus (Remainder and Factor Theorems → Diagnostics Center;
exponential Applications → Decode the Sound); topics no mission practises open
at the start. "Launch lab" has no stage: a first visit shows the opening screen
(the lab's story); a returning student goes straight to the mission board
(`lesson-kit/missions.js`).

## How it's built

Same pattern as the Lab pages: the content is data, a script turns it into
plain HTML that's committed, and the site check fails if the two drift.

```
content/classes/curriculum.mjs   courses, units, topics, skills (data only)
content/classes/activities.mjs   activities and the skills they practice
content/classes/model.mjs        loads both, checks ids and references
content/sports.mjs               the one list of sports (mtb, ski, …)
scripts/build-classes.mjs        writes classes/**/index.html and supabase/curriculum.sql
css/classes.css, js/classes.js   look, and a signed-in student's progress
```

After any change to the content:

```
nvm use 20
node scripts/build-classes.mjs
node scripts/check-site.mjs
```

## Sports

Every sport shares the same courses, units, topics and skill ids
(`product-specs/multiSportPlatform.md`). A sport adds its own topic hooks,
course copy and activities, so a student's answers count toward the same
skills whichever sport they practise in. The model gives each course
`base` (sport-neutral copy) and `copy[sport]`, and each topic `hooks`;
`course.card`/`.description`/`.intro`/`.cover`/`.art` and `topic.mtb` are
the MTB values the existing pages show. Tests: `node scripts/test-sports.mjs`.

**Each sport's pages.** `classes/` is Mathlete MTB's view of every course.
A sport that lists courses in `content/sports.mjs` (`courses`) also gets
its own pages under its home, e.g. `ski/classes/` and
`ski/classes/algebra-1/<topic>/`, built by `build-classes.mjs` from the
same data (`sportView()`):

- its own course copy (falling back to the course's sport-neutral copy)
  and only its own hooks, under its own heading ("The skiing connection");
- its own activities first, and the other sports' activities for the same
  skills under "Also in Mountain Biking", so no topic is a dead end;
- units with none of its activities yet say "Coming to Mathlete Ski";
- crumbs, pager and topic links stay inside the sport; the labs' `?from=`
  back links accept `ski/classes/…` (each lab's `main.js`).

check-site checks each sport's pages exist, show no other sport's hook,
have no broken links, mark the units still to come, and that every lab on
them links back.

**Catalog and schools.** In `supabase/catalog.sql` (built from
`content/sports.mjs`), math courses are sport-neutral: no sport, and their
shared description. Each activity has its own `sport` and requires that
sport's context (`sport.ski`), so a school needs the sport in its plan to
use the sport's labs. Every Classes page names its sport on `<body
data-sport>`, and so does each "Also in …" group. For a student in a
school, `js/classes.js` adds "Mathlete Ski isn't part of <school>'s
Mathlete plan." where the plan leaves that sport out.

## Ids are permanent

Progress is stored against skill ids, so:

- **Never change an id** (a topic's `slug`, a skill's slug before the `:`).
  Change the title instead.
- Topic id = `<course>.<topic slug>`; skill id = `<topic id>.<skill slug>`,
  e.g. `alg1.slope-and-rate-of-change.calculate-two-points`.
- Ids don't include unit numbers, so units and topics can be reordered or
  moved between units freely.
- The topic slug is also its address, so changing it would break links.

## Adding things

- **A topic:** add a `T(slug, title, desc, hooks, skills)` line to the right
  unit in `curriculum.mjs`. `hooks` is the mountain biking connection as a
  plain string, or one per sport: `{ mtb: '…', ski: '…' }`. Leave a sport
  out (or pass `null`) rather than inventing a connection that isn't real.
- **A course:** add an object to `COURSES` with its units, sport-neutral
  `card`, `description` and `intro`, and a `sports: { mtb: { … } }` block
  with each sport's own copy, `cover` and card `art` (one of `climb`,
  `jump`, `frame`, `wheel`, or add a drawing in `build-classes.mjs`).
- **An activity:** add it to `activities.mjs` with its `route`, its optional
  `cover` (a photo the lab already shows, for its unit card), its
  `sport` (left out means `mtb`) and the `skills` it practices. It then appears on every topic that has one of
  those skills. To count its answers toward skill progress, give it a
  `tracking` block (game id + each question kind → skills), make the game
  call `MathleteProgress.recordQuestionAttempt` with question ids
  `<gameId>:<kind>`, rebuild, and run the new `supabase/curriculum.sql`.

## Progress

- `supabase/curriculum.sql` (generated) adds `curriculum_skills`,
  `curriculum_question_skills` (which question practices which skills) and
  `curriculum_progress()`, and registers the Slope Lab's 32 questions.
  **Run it in the Supabase SQL Editor after progress.sql**, and again
  whenever it changes.
- Attempts are linked to skill ids through their question, so any number
  of activities can add to the same skill.
- Signed-in students see, per skill, how many questions they've answered
  and how many were right first time; per topic, how many skills they've
  practiced; per course, how many topics they've started. It's practice,
  never "mastery". Guests see the pages as they are, with a log-in prompt
  on topics that have activities.
- Slope Lab answers also appear on the student dashboard (under Algebra)
  and in Review My Mistakes, like any other game.

## Continue where you left off

- The mission shell (`lesson-kit/missions.js`) announces each page it
  shows as a `mathlete:place` event (lab, stage, label). Not the opening
  screen; a Fresh start sends `route: null`.
- `js/continue.js`, loaded on every mission lab before its module,
  remembers the latest place in this browser (`localStorage`
  `mathlete-continue`): the lab page's own URL including `?from=`, so
  Exit still goes back where the student came from.
- On pages with a `[data-continue]` slot (home, Ski home, Courses, Ski
  Courses, every math course page) it shows a "Pick up where you left
  off" card with a Continue button and ×. It shows only if the place is
  under 30 days old, belongs to whoever is signed in now (or nobody), and
  is a lab URL on this site. × hides it until a lab is opened again.
- Per browser only, nothing is sent to the server, and no SQL.
  check-site checks the script tags, the slots and the safeguards.

## My course

- Every course page (both sports, Physics too) has a `[data-my-course-pick]`
  slot: "Make this my course", or "Your course" with Unpick.
- `js/my-course.js` loads right after `auth.js` on every page that has it
  (the builders emit it). When a course is picked, the nav's Courses link
  goes straight to that course page (the breadcrumb and "All courses"
  still reach the list). The home pages and Courses pages show a "Your
  course" card above the Continue card (`[data-my-course]`) and badge that
  course's card in the list.
- Kept in this browser only (`localStorage` `mathlete-my-course`), for
  whoever is signed in now (or nobody), and only for a course page on this
  site. No SQL. check-site checks the tags, the pick slots and the
  safeguards.

## Find your topic

- `build-classes.mjs` writes `classes/topic-index.json` (every MTB topic,
  Physics included) and `ski/classes/topic-index.json` (the Ski courses):
  each topic's title, unit, course, description and skills, and where to
  go: the same place as its unit card's button (`unitLab()`: the lab at
  that topic's stage, else the topic's own lab, else the topic page).
- A search box (`[data-topic-search]`) sits on both Courses pages and every
  course page. `js/topic-search.js` fetches the index the first time it's
  used and matches in the browser: every word typed must start a word of
  the topic (title words count most, then unit and course, then
  description and skills; plurals are folded). On a course page that
  course's topics come first, and a lab opened from there gets Exit back
  to that page. Enter opens the first result; arrows move through them.
- check-site checks that every page has the box, every index lists every
  topic, and every result matches its unit card. No SQL.

## Physics

Built from [lesson-specifications/approved/physics/collegePhysics.md](../lesson-specifications/approved/physics/collegePhysics.md), Phase 1
(the curriculum architecture). It lives inside Classes as two more courses:

| Page | Address |
|---|---|
| The pathway dashboard: both courses, 9 units, 28 modules, the lab library | `/classes/physics/` |
| Trail Physics (Mechanics & Energy, units 1–6, 17 modules) | `/classes/trail-physics/` |
| Trail Technology (Electricity, Magnetism & Optics, units 7–9, 11 modules) | `/classes/trail-technology/` |
| A module | `/classes/trail-physics/uniform-circular-motion/` |

- **Content:** `content/classes/physics.mjs`. A module is a Classes topic
  with extra fields: `hook`, `concepts`, `math`, `experiences` (lab ids),
  `category`, `status` and an optional `note` on the model's assumptions.
  Ids are permanent, as for every topic.
- **Status:** each module has a content status (Planned → … → Published).
  Until a module is Published its pages say "Lesson coming". All 28 are
  Planned for now. `docs/PHYSICS-ROADMAP.md` is generated with the status,
  category and labs of every module, for the content team.
- **Labs already linked:** Jump Lab (Module 6), Berm Lab (Module 9, plus the
  skills it touches in Modules 2, 3 and 8) and Gear Ratio Lab (Module 13).
  They're Lab tools (`tool:` in `activities.mjs`), so their question kinds
  stay registered in `progress.sql`; `curriculum.sql` only links them to
  physics skills.
- **Progress states** (js/classes.js `moduleState`): Not started, In
  progress (some skills), Practiced (every skill), Mastered (every skill,
  with at least 2 of its 5 most recent first tries counted and 80% of them
  right). `curriculum_progress()` now also returns `recent` and `recent_ok`
  per skill, so newer work replaces older.
- **Lessons** (type `lesson`, built on the [lesson kit](LESSON-KIT.md), both
  status `review`): Module 1, [Introduction to Physics](INTRO-TO-PHYSICS-LESSON.md),
  and Module 7, [Newton's Laws of Motion](NEWTONS-LAWS-LESSON.md).
- **Not built yet:** lesson content for the other 26 modules, the 21 planned labs, the Explore,
  Apply and Engineer levels inside lessons, and teacher assignments (these
  wait for classes and assignments in the multi-org plan).

After a change: `node scripts/build-classes.mjs`, then
`node scripts/build-catalog.mjs`, then re-run `supabase/curriculum.sql`
and `supabase/catalog.sql` in the SQL Editor.
