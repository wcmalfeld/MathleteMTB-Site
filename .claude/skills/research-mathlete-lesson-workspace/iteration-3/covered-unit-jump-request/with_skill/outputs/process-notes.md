# Process notes

## Read, in order
1. `.claude/skills/research-mathlete-lesson/SKILL.md` (the skill).
2. `curriculum/workflow.md`: stages, gates, sports, slug rules, approvals.
3. `curriculum/mtb-research/used-concepts.md`: jump trajectories are listed first under **Heavily used** (Jump Lab physics, Jump Trajectory Lab Algebra 1 quadratics, Trail Dynamics Lab Algebra 2 quadratics, plus about 23 topic hooks). Pump tracks and rollers are also heavily used (Pump Track Architect is Algebra 1 quadratics).
4. `curriculum/course-map/algebra-1.md`, Unit 8 "Quadratic Equations and Functions": 5 topics (graphing-quadratics, vertex-and-axis-of-symmetry, solving-quadratics-by-factoring, quadratic-formula, applications-of-quadratic-functions). Every topic is covered for MTB by Pump Track Architect (Lessons 1 to 5). Ski: nothing yet.
5. `curriculum/lesson-library/index.md`: Pump Track Architect is live (mtb, all five Unit 8 topics). Jump Trajectory Lab (mtb, Algebra 1 quadratics) is also live at `learning-lab/jump-trajectory-lab/` but `listed: false` (not on topic pages); confirmed in `content/classes/activities.mjs` lines ~590-614.
6. `content/sports.mjs`: mtb available, all courses; ski available, offers alg1.
7. Checked `curriculum/mtb-research/` for an existing brief and `lesson-specifications/drafts/` for a draft: none for this unit.

## Resolve sport and slug
- No sport named; "mtb" in the request anyway. Sport: Mathlete MTB.
- Course: Algebra 1, Unit 8 (quadratics). Slug: `algebra-1-u8-quadratic-equations-and-functions`; brief path would be `curriculum/mtb-research/algebra-1-u8-quadratic-equations-and-functions.md`. No existing brief at that path.

## Decisions
- Skill rule "Already covered in this sport": the course map shows Unit 8 covered by a live MTB lab (Pump Track Architect, all five topics), so I must say so and ask whether to continue. Stopped there.
- Additional reason to check with the owner before researching: the requested concept (jumps) is the most heavily used MTB concept, and an Algebra 1 jump-quadratics lab already exists (Jump Trajectory Lab, retired from topic pages when Pump Track Architect replaced it). The skill requires a stated strong reason to use a heavily used concept as the central scenario.
- Did NOT run web searches, generate/score candidates, or write a brief: all of that depends on the owner's answer (continue or not, and whether jumps are a hard requirement).
- Noted for the owner that Unit 8 is open for Mathlete Ski (Ski offers Algebra 1), but that a ski-jump lab would just move the MTB jump scenario onto skiing, which the skill also warns against without a reason.
- No files written in the repository. Only `response.md` and `process-notes.md` in the outputs folder.
