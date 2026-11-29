I've written the research brief for Precalculus Unit 5. I recommend a pedal-clearance lab: it treats a bike's cranks as a turning wheel. I haven't written the lesson spec yet, because the repo's workflow needs your approval of a named concept before authoring starts (Gate A), and you couldn't name it before seeing this.

**The concept: Crank Clearance Lab (working title)**

The student plays a junior frame-geometry analyst at a fictional bike company. A fictional test rider keeps hitting a rock with their pedals on a technical climb, and the question is when a pedal is low enough to strike.

Each pedal's height is a cosine curve, and every part of y = a cos(b(t − h)) + k is a real part of the bike:

| Part of the equation | What it is on the bike |
|---|---|
| Amplitude | Crank length (170 mm, with 165 and 160 mm to compare) |
| Midline | Bottom-bracket height (the height of the crank axle), 340 mm, which drops to 320 mm when the suspension sags |
| Period | 60 ÷ cadence: 1 s at 60 rpm |
| Phase shift | The left pedal is the same curve shifted half a turn |
| Inverse cosine | Finds where the pedal reaches the rock's height |

With a 235 mm rock, 320 + 170 cos θ = 235 gives cos θ = −1/2, so θ is 120° or 240°. The right pedal is below the rock for a third of every stroke, and both pedals are clear for only a third of the time. The model covers all 15 skills in the unit's five topics. A rolling valve stem appears briefly in the Periodic Functions lesson as a second example where the input is distance instead of time.

**Why this one**

- It keeps clear of the overused concepts (jumps, pump tracks), and cadence is used only to set the period, not converted to speed as in Ride Systems Lab.
- It's sourced:
  - bottom-bracket heights of about 330–356 mm (BikeRadar, Singletracks)
  - the common crank lengths of 170, 172.5 and 175 mm, and that shorter cranks reduce pedal strikes (road.cc, Cycling UK)
  - left and right cranks installed 180° apart (Park Tool)
  - cadences measured in a peer-reviewed study of cross-country (XCO) racers
  - Fox's 25% sag starting point
  - BLS career data for mechanical engineers
- I evaluated five other ideas in the brief: valve-stem height, wheel-sensor pulses, brake-bump vibration, a rhythm section and freehub engagement. None covered the unit as well.

**Things to know**

- **The sag number is mine.** No source says how far the bottom bracket drops when the bike sags, so the 20 mm drop is a labelled classroom value.
- **No bike-company job listing was usable.** The ones I found were closed, missing or didn't load, so careers rest on BLS for now.
- **Some sources didn't load.** Pinkbike, Wahoo and Marin pages failed, so I left their claims out.

I wrote the brief to the test outputs folder as `precalculus-u5-trigonometric-functions.md`. In the repo it would go in `curriculum/mtb-research/`, with status `proposed`.

**To start the spec, I need you to:**
1. Approve the concept by name, e.g. "Approved: author the Crank Clearance Lab spec", or pick another candidate from the brief.
2. Answer, or wave through, the open questions:
   - the lab name and the fictional company name
   - mm and seconds, or inches
   - whether to keep the 20 mm sag drop as a labelled assumption
   - whether to find a specific bike-industry job listing before authoring, or let BLS cover careers

Once you approve, I'll write the full spec in `lesson-specifications/drafts/` from the template: lessons, a question bank with hints and traps, and computed answer keys.
