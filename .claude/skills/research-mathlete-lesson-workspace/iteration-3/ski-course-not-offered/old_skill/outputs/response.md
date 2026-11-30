I haven't started the research yet. Two things need your decision first, so I haven't written a brief.

**1. Mathlete Ski doesn't offer Geometry.** In `content/sports.mjs`, Ski offers only Algebra 1 (`courses: ['alg1']`). The multi-sport spec (`product-specs/multiSportPlatform.md`, §4 Out of scope) lists "Algebra 2, Geometry, Precalculus and Physics for Ski" as not part of this build. A Ski Geometry lesson would have nowhere to go on the site until you decide to add Geometry to Ski. That means a change to `sports.mjs` and Ski Geometry course pages.

**2. This research skill only covers mountain biking.** It writes briefs to `curriculum/mtb-research/`, its candidate areas are all MTB, and it checks repeats against the MTB used-concepts list. The same spec (D9) says the workflow has to become sport-aware before the first Ski unit is researched. That means a `<sport>-<course>-u<n>-<unit>` slug, a `curriculum/ski-research/` folder with its own used-concepts and source guidance, and coverage per sport in the course map. None of that exists for this version of the skill, so a ski brief would end up in the wrong folder with the wrong slug and no ski repeat check.

**Where Geometry Unit 1 stands now:** Foundations of Geometry (`geo`, 4 topics: Points, Lines and Planes; Segments and Angles; Angle Relationships; Parallel and Perpendicular Lines) has no lab and no research brief yet, so it's an open gap. Two notes on your idea:
- Unit 1 is about points, lines, planes, angle measure, angle relationships and transversals. Circles are Unit 7, so "circles on a ski" (sidecut radius, turn arcs) fits Circles better than Foundations.
- Ski carving is already used once, by Carve Lab.

**How would you like to go ahead?** Pick one:
- **(a) MTB Geometry Unit 1.** I run this skill as it is and write `curriculum/mtb-research/geometry-u1-foundations-of-geometry.md`, with at least five candidates. Angles are a natural fit there: head-tube and seat-tube angles, and bike fit and frame geometry from the "not yet used" list.
- **(b) Ski Geometry Unit 1.** You first decide to offer Geometry on Mathlete Ski, and the research workflow is updated for Ski (D9). Then I research ski applications (edge angle, slope angle and the perpendicular stance, gate lines as transversals, …) into a ski research folder.
- **(c) Ski Algebra 1.** Stay inside what Ski offers today and research a Ski unit for Algebra 1 instead, which still needs the D9 workflow update first.
- **(d) Ski Geometry Unit 7 (Circles)** later, if circles are the real draw. It has the same prerequisites as (b).

Which would you like: a, b, c or d?
