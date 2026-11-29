Good news: jumps for Algebra 1 quadratics are already built. The site has three tools for this unit, so before I research anything new I need to know what gap you want to fill.

**What's there now**

- **Jump Trajectory Lab** (`/learning-lab/jump-trajectory-lab/`). This is the jump lesson you're describing, built from `lesson-specifications/approved/algebra-1/alg1JumpLab.md`. Students set a jump's length L and height H. One model, y = −(4H/L²)·x(x − L), then drives the vertex (takeoff to apex), the zeros (takeoff and landing), the axis of symmetry, and how *a* changes the shape. It has five learn modules, an Equation Decoder for vertex, standard and factored form, and six missions. It's live and progress is tracked. However, it **no longer appears on the topic pages**: when Pump Track Architect was built, its PRD asked for it to replace this lab there, so the lab is now set to `listed: false` in `content/classes/activities.mjs`.
- **Pump Track Architect** (`/learning-lab/pump-track-architect/`). This is what the five Unit 8 topic pages link to now (Graphing, Vertex, Solving by Factoring, Quadratic Formula, Applications). It uses pump-track roller profiles, a 60 ft fencing optimization, and a dirt-roost projectile problem.
- **Jump Lab** (`/learning-lab/jump-lab/`). This is the older physics game: launch speed, angle and landing prediction. It's projectile motion, not Algebra 1 quadratics.

**Which one do you want?**

1. **Put jumps back on the topic pages.** Delete the `listed: false` line for the Jump Trajectory Lab so it shows next to Pump Track Architect, probably on Graphing Quadratics and Vertex. This costs no research and no new lesson.
2. **A new jump lesson for the topics the current jump lab doesn't teach.** It covers graphing, vertex and zeros, but not the **quadratic formula, the discriminant, or time-based projectile models** (h(t) = −16t² + v₀t + h₀). For example: "will the rider clear the knuckle?", "when is the rider 3 ft above the lip?", or using the discriminant to decide whether a jump's arc ever reaches a given height. This would be a new research brief with real jump specs (lip angles, gap and table dimensions from bike-park design guides) and real sources.
3. **A different MTB application for Unit 8 entirely,** so the unit gets more variety beyond jumps and pump tracks.

Tell me 1, 2 or 3 (or something else). If it's 2 or 3, I'll research candidate applications with sources and bring you a recommendation before anyone writes a spec.
