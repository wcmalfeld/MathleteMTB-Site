# Process notes (old skill, snapshot 2: research-mtb-lesson)

## Read, in order
1. skill-snapshot-2/SKILL.md: the MTB-only research skill. It writes to curriculum/mtb-research/<slug>.md and uses MTB areas only.
2. kb-old/workflow.md: slug is `<course>-u<n>-<unit>`. A skill must not start until its gate is passed, and asks when in doubt.
3. kb-old/README.md (mtb-research) and kb-old/used-concepts.md: MTB concepts only. "Ski carving: Carve Lab (Mathlete Ski)" is used once.
4. kb-old/course-map-geometry.md: Unit 1 Foundations of Geometry has 4 topics and 12 skills, all "nothing yet". Circles are Unit 7.
5. curriculum/mathlete-philosophy.md: honesty rules. Skiing is named as an extension.
6. Listed curriculum/mtb-research/: no existing brief for geometry-u1 (only README, sources, used-concepts). I didn't use curriculum/ski-research/, as instructed.
7. content/classes/curriculum.mjs (header): hooks can be `{ mtb, ski }`. Grep found no ski hooks in the file.
8. content/sports.mjs: Ski `courses: ['alg1']`, so Mathlete Ski offers only Algebra 1.
9. product-specs/multiSportPlatform.md: §4 puts Geometry for Ski out of scope. D9 says the research workflow must become sport-aware (ski slug, ski-research folder, per-sport coverage) before the first Ski unit is researched. D8 covers when a sport's course is launched.

## Searches and checks
- Pass 1: not run. Pass 2: not run. Both blockers come before candidate generation, and web research on ski would be wasted if the owner picks MTB or a different unit.
- Checked: no existing brief and no live lab for Geometry Unit 1, which is a gap.

## Decisions
- Stopped before writing a brief. Reasons:
  - (1) The requested sport/course pairing (Ski Geometry) isn't offered, and the platform spec puts it out of scope.
  - (2) This version of the skill only handles MTB. Writing a ski brief into mtb-research with an MTB-style slug would break the workflow conventions, and the spec says D9 has to come first.
- Didn't silently swap in an MTB brief, because the owner asked specifically for skiing.
- Pointed out that "circles" belongs to Unit 7, not Unit 1, and that ski carving is already used by Carve Lab.
- Ended response.md with a question offering four options (a–d). I made no repo changes and wrote no brief.
