The research brief for Precalculus Unit 5 (Trigonometric Functions) is written: `curriculum/mtb-research/precalculus-u5-trigonometric-functions.md`, status **proposed**. I assumed Mathlete MTB, since you didn't name a sport (and Mathlete Ski doesn't offer Precalculus yet).

**I haven't written the lesson spec yet, on purpose.** The workflow needs you to approve a concept (Gate A) before authoring starts, and you haven't seen the concept until now, so "write up the spec too" can't count as that approval. Once you approve, the spec is the next step.

**Recommended: "Crank Clearance"** (working title, 23/25). Students check a fictional trail bike's geometry. A pedal goes around the bottom bracket in a circle, so its height above the ground is a sine curve:
- the midline is the bottom-bracket height (real geometry charts list 335–344 mm; the lesson uses 340)
- the amplitude is the crank length (170 mm, compared with 165)
- the period comes from cadence (60–90 rpm; published XCO studies report a 68 rpm race average and 84–111 rpm in short efforts)
- the left pedal is the same curve half a turn later

The payoff is a pedal strike. "For which crank angles is the pedal lower than this rock?" becomes cos φ > (340 − R)/L, which students solve with arccos on its restricted range. For example, against a 180 mm rock, going from 170 mm to 165 mm cranks shrinks the strike window from ±19.8° to ±14.1° per revolution. The concept needs every skill in all five topics, builds on the existing topic hooks, and gives you rotation with a real problem attached.

**Runner-up: daylight and night-riding windows** (20/25). Students model day length through the year as a sinusoid and solve for when after-school daylight gets too short for a ride. The sources are strong (NOAA, and agency trail hours that run "sunrise to sunset"), but it's the standard textbook example and the MTB link is thin. It's sourced well enough to finish if you prefer it.

**Your wheel idea** (valve-stem height and the speed sensor) scored 18. Three things held it back:
- Ride Systems Lab already uses wheel circumference.
- Inverse trig has no natural real question in it.
- The rolling-wheel point is already Unit 8's cycloid hook.

**What I couldn't verify** (these are in §11 of the brief and kept out of the fact tables):
- two engineering job listings (Cannondale, SRAM)
- the BLS Bicycle Repairers page and a SRAM support page (both blocked the fetch)
- the US Naval Observatory daylight table (wouldn't open)
- a source for "ratcheting" pedaling technique

PubMed also blocked the fetch for one cadence study, so I confirmed it through its Europe PMC record instead.

**Open questions:**
1. Should one mission use the wheel as well, or keep the wheel for Unit 8?
2. The tangent and reciprocal-graph skill is covered by the crank arm's slope (tan θ), labelled as a math extension. Is that OK?
3. Should the model stay at the static bottom-bracket height, or add a "ride height" slider with clearly fictional values?

**Do you approve "Crank Clearance" (or another candidate) for Unit 5?** Once you reply naming the concept, I'll mark the brief approved, and the next step is `author-mathlete-lesson` to write the full spec.
