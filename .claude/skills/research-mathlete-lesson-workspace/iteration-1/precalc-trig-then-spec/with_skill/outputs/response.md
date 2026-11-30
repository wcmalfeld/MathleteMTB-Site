I've finished the research brief for Precalculus Unit 5, Trigonometric Functions. I haven't written the lesson spec yet: the workflow needs you to approve a concept by name first (Gate A), and you haven't seen the options. Once you approve one, I'll write the spec.

The brief is at `curriculum/mtb-research/precalculus-u5-trigonometric-functions.md` (`status: proposed`).

**Recommended: Pedal Clearance.** Students join a fictional bike brand's geometry team. A pedal circles the bottom bracket, so its height above the ground is a cosine curve, y = H − L cos θ:
- **Midline:** the bottom-bracket height (about 340 mm on current 29" trail bikes).
- **Amplitude:** the crank length (170 mm is one of the most common).
- **Period:** set by cadence: 60 ÷ rpm seconds per turn.
- **Phase shift:** the other pedal is the same curve shifted by half a turn.

Inverse cosine answers the real design question: for which crank angles, and for how long each turn, is the pedal low enough to hit a rock? The model covers all five Unit 5 topics. It's built from published numbers: crank lengths from SRAM, BB heights from Santa Cruz and Trek geometry charts, trade-press quotes from SRAM and Mason about lower BBs causing pedal strikes, and peer-reviewed XCO race cadence of 84–111 rpm. It doesn't reuse the gear-ratio and drivetrain labs, which treat cadence as a rate.

**Runner-up: Night-Ride Daylight Planner.** Day length through the year as a sinusoid, sourced from NOAA, with inverse trig to find the dates a ride needs lights. The math fits very well, but it isn't about wheels or rotation.

I also looked at a rolling-wheel valve-stem tracker, wheel truing on a dial gauge, and braking bumps. The brief explains why each was set aside.

**Sources I couldn't verify:**
- The Wahoo tire-circumference chart, Shimano's XT crank page and SRAM's Eagle 90 support article all refused automated access (HTTP 403), so none of them are used.
- Trek's numbers come from Bike Insights, which republishes Trek's data, because trekbikes.com didn't load.
- I found no credible source on how braking bumps form or how far apart they are.

**Before I write the spec, I need your answers on:**
1. **The concept:** do you approve **Pedal Clearance**, or would you rather have the Daylight Planner or another candidate? For example, "approved, author the Pedal Clearance lesson."
2. **Valve-stem opener:** do you want a short rolling-wheel opener before the crank model, so the lesson literally includes wheels?
3. **Tangent and reciprocal graphs:** the brief covers this skill with the crank arm's slope, tan θ, as a clearly labelled geometry extension. That's the weakest fit. Is that acceptable, or should it be a separate mini-activity?
4. **Units:** millimetres only, or inches too?
5. **Angles:** degrees for the crank-angle windows and radians for the time model, or radians throughout?
