# Process notes

1. Read the skill at `.claude/skills/research-mathlete-lesson/SKILL.md`. Its first step is to resolve the sport and the slug before doing any research.
2. Sport: the request says "a skiing application", so the sport is Mathlete Ski (`ski`), not the MTB default.
3. Read `content/sports.mjs`. Ski is `status: 'available'` with `courses: ['alg1']`, so it offers Algebra 1 only.
4. Read the parts of `curriculum/workflow.md` on sports and slugs. They confirm "Ski offers Algebra 1 for now" and give the slug pattern `<sport>-<course>-u<n>-<unit-slug>`. The would-be slug is `ski-geometry-u1-foundations-of-geometry`.
5. Read `curriculum/course-map/geometry.md`. It says "Not offered by: Ski (add the course to its `courses` in `content/sports.mjs` first)". Unit 1 is Foundations of Geometry (Points/Lines/Planes, Segments and Angles, Angle Relationships, Parallel and Perpendicular Lines). Circles are Unit 7. No MTB lab covers Unit 1.
6. Listed `curriculum/ski-research/`: README.md, sources.md and used-concepts.md exist, and there's no existing brief for this slug. `curriculum/mtb-research/` has no geometry brief either.
7. Read `curriculum/ski-research/used-concepts.md`. Carve Lab already uses sidecut, turn radius and edge angle, which matters for the owner's "circles on a ski" idea.

## Decisions
- Stopped, as the skill directs ("If the sport doesn't offer the course yet ... stop and tell the owner ... ask whether they want it added before researching. Don't write a brief.").
- Wrote no brief and did no web research, and edited no `sports.mjs`, nothing generated and no SQL.
- In the reply, flagged that circles belong to Unit 7, not Unit 1, and that ski-circle ideas overlap with Carve Lab, so the owner can choose the unit when they answer.
- Ended with the question: add Geometry to Ski, and which unit (1 or 7)?
