# Mathlete lesson skills

Four Claude Code skills take a lab from an idea to a reviewed lab, with an owner approval between each stage. The rules they share (stages, gates, file names, approvals, evidence) are in [`curriculum/workflow.md`](../../curriculum/workflow.md). The teaching knowledge they use is in [`curriculum/`](../../curriculum/), not in the skills.

## The workflow

| Stage | Skill | How to start it | It writes | Then you… |
|---|---|---|---|---|
| 1 Research | `research-mathlete-lesson` | Ask: *"Research an MTB lesson for Geometry unit 1"* or *"Research a Mathlete Ski lesson for Algebra 1 unit 3"* (or type `/research-mathlete-lesson ski algebra 1 unit 3`) | `curriculum/<sport>-research/<slug>.md` (proposed): five or more candidate applications, a recommendation, sourced facts kept separate from assumptions | **Gate A:** approve a concept by name: *"Approved: go with the trail-drainage concept."* |
| 2 Author | `author-mathlete-lesson` | *"Author the spec for geometry-u1-…"* (or `/author-mathlete-lesson <slug>`) | `lesson-specifications/drafts/<slug>.md`: Part A educational content, Part B implementation requirements, with verified answer keys | **Gate B:** read it, then approve by name: *"Spec approved: geometry-u1-…"*. It moves to `approved/<course>/`. |
| 3 Implement | `implement-mathlete-lesson` | **Manual only:** type `/implement-mathlete-lesson <slug>` | the lab in `learning-lab/<id>/`, its site wiring, tests and docs, and `lesson-specifications/reports/<slug>-implementation.md` (every file changed, check output, what's incomplete) | Re-run the SQL it lists in Supabase. Decide on commits. |
| 4 Review | `review-mathlete-lesson` | *"Review <slug>"* (or `/review-mathlete-lesson <slug>`) | `lesson-specifications/reports/<slug>-review.md`: PASS / NEEDS REVISION / FAIL for 8 categories, with findings and evidence | **Gate C:** sign off, or send findings back to stage 2 or 3 |

## Teacher lesson plans

Two more skills write and review the Teacher Curriculum's class lesson plans: one 50-minute lesson per topic, after which students do that topic's lab as homework. The standard is [`curriculum/lesson-plans/framework.md`](../../curriculum/lesson-plans/framework.md), built on the sourced evidence in [`research.md`](../../curriculum/lesson-plans/research.md). The plans themselves are private (`private-content/lesson-plans/`), because they hold the answer keys.

| Step | Skill | How to start it | It writes | Then you… |
|---|---|---|---|---|
| Plan | `plan-mathlete-unit` | *"Plan Algebra 1 unit 1"* (or `/plan-mathlete-unit algebra 1 unit 1`) | the unit's plans (status review) and their math check, in `private-content/`; the rebuilt pages; `lesson-specifications/reports/lesson-plans/<course>-u<n>-plans.md` (no answers) | **Gate P:** read the plans on the site (logged in), then *"approve the Unit 1 plans"* |
| Review | `review-mathlete-lesson-plans` | *"Review the Algebra 1 unit 1 plans"* | `…-plans-review.md`: PASS / NEEDS REVISION / FAIL for 8 categories ([`rubric.md`](../../curriculum/lesson-plans/rubric.md)) | **Gate Q:** sign off; the plans are published, then upload them with `node scripts/admin.mjs lessons-upload` |

## Photos

`mathlete-visual-researcher` finds real photos for a lab, unit or course. Ask, for example, *"Build a photo pack for Wayfinder"*, *"Find a cover photo for Center Line"* or *"Photos for the Geometry course"*. It reads what the lab teaches and searches openly licensed sources: Openverse and Wikimedia Commons, plus Unsplash and Pexels when their keys are set. It looks at and scores every candidate, and downloads full-size files only when their licence allows commercial use.

Mountain-bike packs are held to an industry standard: photos a freerider, racer, mechanic or trail builder would recognise as the real thing. The skill translates the lab's concepts into real disciplines, events and builds, digs through event categories and photographers' openly licensed work, and studies MTB media for reference only (never downloaded).

It writes a pack to the git-ignored `photo-packs/<course>/<lab>/`:
- the numbered photos
- `sources.csv` (source, photographer, licence and credit for each)
- a README (with why the photos are industry-credible, and the pack's authenticity score) and a contact sheet
- a ZIP

It also keeps `photo-packs/library/` (approved assets apart from reference-only finds), a photographer directory, and a log of your photo decisions (`references/visual-preferences.md`), so later packs follow your taste.

It never puts photos on the site. You choose the photos, then ask for them to be added to the lab.

**Sports:** every lesson is for one sport (`content/sports.mjs`); a request that names none is Mathlete MTB. Each sport has its own research folder (`curriculum/<sport>-research/`) and its own coverage in the course map.

**Slugs:** `<course>-u<unit>-<unit-slug>` for MTB, for example `geometry-u1-foundations-of-geometry`; `<sport>-<course>-u<unit>-<unit-slug>` for another sport, for example `ski-algebra-1-u3-linear-relationships`. Find unit numbers and titles in [`curriculum/course-map/`](../../curriculum/course-map/). Topics with no lab yet are marked "nothing yet".

## Guarantees

- **Gates are enforced.** Each skill checks the previous gate before starting and stops if it isn't passed. Only you approve; the skill records your words in the file's frontmatter.
- **Nothing is redone.** Research owns the real-world facts, authoring owns the pedagogy and answers, implementation owns the code, and review owns the judgement. Each skill refuses to do another stage's job and sends problems back to the right stage.
- **Evidence, not claims.** Nothing is called complete without the actual output of its checks. Anything unchecked is listed as "not verified".
- **Implementation never starts by itself.** Its frontmatter has `disable-model-invocation: true`, so Claude can't run it unless you type the command.

## Files

```
.claude/skills/
  README.md                          this file
  research-mathlete-lesson/SKILL.md  stage 1 (any sport)
  author-mathlete-lesson/SKILL.md    stage 2
  implement-mathlete-lesson/SKILL.md stage 3 (manual)
  review-mathlete-lesson/SKILL.md    stage 4
  plan-mathlete-unit/SKILL.md        lesson plans for one unit (the lab as homework)
  review-mathlete-lesson-plans/SKILL.md  review of a unit's plans
  mathlete-visual-researcher/       photo packs: SKILL.md, references/ (industry standard, disciplines, sources, photographers, preferences, scoring, licences, subject map), scripts/ (search, preview grid, download, validate, pack)
lesson-specifications/templates/     the output templates (research brief, lesson spec, implementation and review reports, lesson-plan report)
curriculum/                          the shared knowledge (see curriculum/README.md)
```
