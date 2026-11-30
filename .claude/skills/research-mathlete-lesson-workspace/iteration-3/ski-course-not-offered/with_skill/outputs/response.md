I've stopped before starting the research, because Mathlete Ski doesn't offer Geometry yet.

**Sport:** Mathlete Ski. You said "a skiing application," so I didn't default to MTB.

**Why I stopped:** right now Mathlete Ski offers only Algebra 1 (`courses: ['alg1']` in `content/sports.mjs`), and the Geometry course map says the same: "Not offered by: Ski". Adding Geometry to Ski is a site decision. It creates Ski's own Geometry course pages under `ski/classes/`, so I need your go-ahead before I research a Ski lesson for it. I haven't written a brief.

**Two things to know before you decide:**

1. **Circles aren't in Unit 1.** Geometry Unit 1 is *Foundations of Geometry*, with four topics: Points, Lines, and Planes; Segments and Angles; Angle Relationships; Parallel and Perpendicular Lines. Angles fit Unit 1 well. Circles are their own unit, **Unit 7: Circles** (circumference, area, arc length, central and inscribed angles, tangents and secants). A brief has to cover one unit, so we'd aim the angle ideas at Unit 1 and save the circle ideas for Unit 7, or you could pick Unit 7 instead.
2. **Ski circles are partly taken.** Carve Lab (Ski → Tuning Bench) already uses sidecut, turn radius and edge angle. A Unit 7 ski lesson built on a ski's sidecut circle would need a clearly different angle on it, or a different scenario, so it doesn't repeat Carve Lab.

For context, no MTB lab covers Geometry Unit 1 yet either. That doesn't affect the Ski decision, since coverage is tracked per sport.

**What happens if you say yes:** Geometry gets added to Ski's `courses` in `content/sports.mjs`, and `node scripts/build-classes.mjs` and `node scripts/build-knowledge-base.mjs` are re-run. That builds the Ski Geometry pages and updates the course map. Then `supabase/curriculum.sql` (and probably `supabase/catalog.sql`) need re-running in the Supabase SQL Editor. After that I'll research the brief at `curriculum/ski-research/ski-geometry-u1-foundations-of-geometry.md`, with at least five candidates from different areas of skiing.

**Do you want Geometry added to Mathlete Ski so I can research it? And if so, should the brief be Unit 1 (Foundations: angles, lines and planes) or Unit 7 (Circles)?**
