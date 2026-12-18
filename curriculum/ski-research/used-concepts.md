# Ski concepts already used

What existing Mathlete Ski labs already use as their central scenario, and the Ski Lab tools already planned. Research checks this before recommending a concept, so lessons don't keep recycling the same few ideas. This list is maintained by hand: `implement-mathlete-lesson` adds a row when a Ski lab ships. The full list of labs is in `../lesson-library/index.md`; MTB's concepts are in `../mtb-research/used-concepts.md`.

Mountain biking labs for the same math are context, not repetition: a Ski brief may cover a unit MTB already covers. Avoid copying an MTB lab's scenario onto snow (a ski "jump trajectory" lab when three MTB labs already do jumps), unless the brief states why.

**Heavily used:** none yet.

**Used once (fine to revisit from a clearly different angle):**

| Concept | Used by |
|---|---|
| Ski carving: sidecut, turn radius, edge angle and the forces of a carved turn | Carve Lab (Ski → Tuning Bench, a standalone Lab tool, not yet linked to a course) |
| Chairlift planning: lift profile, tower survey, slope and percent grade, cable speed and hourly capacity | Lift Line (Algebra 1, Unit 3: Linear Relationships) |
| Terrain-park landing impact: a tabletop's three test landings (equivalent fall height, impulse, average force), a slow run-out bump with the crew's gear sled (conservation of momentum, elastic and inelastic), and the center of mass in a spin | Soft Landings (Physics, Unit 5: Momentum and Collisions) |
| Terrain-park jump kinematics: a speed trap at a tabletop's lip (average and instantaneous velocity), the inrun and the takeoff ramp as two stages, the run-out's stopping distance, velocity vectors at the lip, and which landing zone (deck, landing slope or flat bottom) each start pole reaches | Landing Zone (Physics, Unit 2: Kinematics) |
| Freestyle spins and a chairlift drive: a filmed 1080's spin rate in rev/s, rad/s and rpm, moment of inertia and conservation of angular momentum in a 360 (arms in, skis on), an aerialist's tuck; the Park Chair's bullwheel (v = ωr), gearbox, rope pull and bullwheel torque (P = τω), a Drive Sheet of gear ratios, Στ = 0 for the bullwheel; a pole push (τ = rF sin θ) and a pry bar; a model skier's balance on skis and the tip-forward limit | Spin Theory (Physics, Unit 7: Rotation, Torque, and Mechanical Advantage) |
| Snow and the snow lab: new and machine snow's density and how much of it is air, pressure under boots, skis and a snowcat (P = F ÷ A) in kPa, bar, psi and kgf/cm², gauge vs absolute; a snowcat's hydraulic blade (Pascal's principle, force multiplication, piston travel, lever to blade); a snowmaking line's water column (P = P₀ + ρgh) against the air at altitude (NASA model), an intake float and buoyancy in snow; a snow gun's nozzles (continuity), viscosity, a damper's ports, Bernoulli qualitatively, and air squeezed out of snow under a moving ski (trapped-air lift, qualitative, after Wu et al.) | Float (Physics, Unit 8: Fluids, Pressure, and Hydraulics) |

**Planned as Ski Lab tools (named in `js/lab-categories.js`, not built):** a course lab may use one of these, but say so in the brief, since the owner may want them kept distinct.

| Planned tool | Ski Lab category |
|---|---|
| Gravity & Friction Run | Slope Physics |
| Kicker Air Time | Slope Physics |
| Slope Angle Finder | Mountain Ops |
| Snowmaking Planner | Mountain Ops |
| Gate Timing Challenge | Race Room |

**Not yet used (candidates, unverified: research must source them):**

- lift-line queues and wait times (lift capacity and cable speed are used by Lift Line)
- grooming, snow depth and snowpack measurements
- trail difficulty ratings and slope angle on trail maps
- snowfall and temperature records (weather station or SNOTEL data)
- ski length, flex and fit
- wax and snow temperature
- lift-ticket and season-pass pricing
- ski jumping and halfpipe geometry
- alpine race scoring and FIS points
- terrain-park feature design (landing impact on a tabletop is used by Soft Landings, and a tabletop's kinematics and landing zones by Landing Zone; jump shaping, sizing and the Kicker Air Time tool aren't)
- snowmaking water and energy use
- ski patrol and resort staffing
