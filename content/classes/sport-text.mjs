// ============================================================
// CLASSES: a sport's own wording for shared units, topics and skills (data only).
//
// The units, topics and skills (and their ids) are the same for every sport;
// their titles and descriptions are written for the default sport (MTB). Where
// that wording is about the bike ("Gears and Drivetrains", "Describe a mountain
// bike as a physical system"), another sport gives its own here, keyed by id:
//   '<unit id>':  { title?, desc? }      unit id  = <course>.u.<unit slug>
//   '<topic id>': { title?, desc? }      topic id = <course>.<topic slug>
//   '<skill id>': 'skill text'           skill id = <course>.<topic slug>.<skill slug>
// Only that sport's pages (e.g. ski/classes/) show it. Ids, progress, the
// database (curriculum.sql keeps the default wording) and the default sport's
// pages are unchanged. model.mjs fails the build on an unknown id or field.
//
// Same rules as sport-hooks.mjs: classroom wording only, no real-world
// statistic, place, event or brand as fact, and no terrain, snow-safety, speed,
// technique or equipment-setting advice. After editing, run
//   node scripts/build-classes.mjs
// ============================================================

export const SPORT_TEXT = {
  ski: {
    // ---------------------------------------------------------------- Physics (added 2026-12-10)
    // Units
    'phys1.u.measuring-the-mountain': { desc: 'How can we measure a run well enough to reason about it?' },
    'phys1.u.kinematics': { desc: 'What exactly happens to a skier’s position and speed, on the snow and in the air?' },
    'phys1.u.forces-and-newtons-laws': { desc: 'Why does a skier speed up, slow down, slide, or hold an edge?' },
    'phys1.u.work-energy-and-power': { desc: 'Where does a skier’s energy come from, and where does it go?' },
    'phys1.u.momentum-and-collisions': { desc: 'Why are some landings so much harder than others, and how does safety engineering soften them?' },
    'phys1.u.circular-motion-and-gravitation': { desc: 'What keeps a skier on a carved arc, and why do you get light over a roller?' },
    'phys1.u.rotation-and-torque': { desc: 'How does a skier spin in the air, and how does a lift turn a motor’s rotation into cable speed?' },
    'phys1.u.fluids-and-hydraulics': { desc: 'Why do wide skis float in deep snow, and how does a snowcat lift its blade?' },
    'phys1.u.thermal-physics': { desc: 'Where does all that speed go on a long run, and what warms the snow under a ski?' },
    'phys1.u.oscillations-waves-and-sound': { desc: 'Why do skis chatter, a lift cable sway, and a carved turn make a sound?' },
    'phys1.u.electricity-and-magnetism': { title: 'Electricity, Magnetism, and the Mountain', desc: 'How do electric motors drive a chairlift, and how does an avalanche beacon’s radio signal travel?' },
    'phys1.u.engineering-and-design': { title: 'Engineering, Experimental Physics, and the Future of Skiing', desc: 'Can you use physics to make a real skiing problem better, and prove it?' },

    // Topics
    'phys1.introduction-to-physics': { desc: 'What physics studies, how scientists build models and laws, and why a skier and their skis make a physical system.' },
    'phys1.kinematics': { desc: 'Position, distance and displacement, speed and velocity, and average and instantaneous velocity on a straight run.' },
    'phys1.applications-of-newtons-laws': { title: 'Friction on Snow', desc: 'The normal force, static and kinetic friction, the coefficient of friction, and why a ski glides so much more easily than a boot.' },
    'phys1.inclines': { desc: 'Gravity’s components along and across a slope, the normal force on a hill, and sliding down with and without friction.' },
    'phys1.air-resistance': { desc: 'The drag force, how it grows with speed, terminal speed, body position, and drag versus snow friction.' },
    'phys1.center-of-mass': { desc: 'The center of mass of a skier, and why it follows a parabola in the air even while the skier spins.' },
    'phys1.flat-turns': { title: 'Turns on Flat Snow', desc: 'Where the inward force comes from in a turn on flat snow, the fastest speed friction allows, and the lean angle.' },
    'phys1.banked-turns': { title: 'Banked Turns', desc: 'How a banked turn’s tilt lets the normal force push inward, the design speed of a bank, and skiing faster or slower than it.' },
    'phys1.vertical-circles': { title: 'Rollers and Compressions', desc: 'Curved paths up and down: the normal force at the top of a roller and the bottom of a compression, and leaving the snow.' },
    'phys1.rotational-kinematics': { desc: 'Angle, angular velocity and angular acceleration, rpm and spin rate in the air, and how a turning bullwheel drives a lift cable.' },
    'phys1.torque-and-levers': { desc: 'Torque from a force and a lever arm, levers and mechanical advantage, from ski poles to a lift’s bullwheel.' },
    'phys1.rotational-dynamics': { title: 'Gearboxes and Lift Drives', desc: 'Gear ratios, how torque and speed trade through a gearbox, and finding a lift’s cable speed from its motor and bullwheel.' },
    'phys1.static-equilibrium': { desc: 'Balancing forces and torques, how a skier’s weight is shared along the skis, and the torque that tips a skier backward.' },
    'phys1.rotational-inertia': { desc: 'Moment of inertia, rotational kinetic energy, and conservation of angular momentum in a spin.' },
    'phys1.fluids': { title: 'Pascal’s Principle and Hydraulics', desc: 'How a fluid passes pressure along, hydraulic force multiplication and its cost in travel, and a snowcat’s hydraulic blade.' },
    'phys1.specific-heat': { desc: 'Heating with Q = mcΔT, why small, thin parts heat fast, and estimating how much a ski base warms from friction.' },
    'phys1.heat-transfer': { desc: 'Conduction, convection and radiation, and how layers of clothing, a snow cover and the wind move heat.' },
    'phys1.thermodynamics': { desc: 'The ideal gas law for compressed air and for air at altitude, internal energy, and the first law of thermodynamics.' },
    'phys1.oscillations': { desc: 'Hooke’s law, spring rate, the period of a spring-mass system, and energy in an oscillation.' },
    'phys1.electrical-power': { desc: 'Electrical power, energy in watt-hours and kilowatt-hours, and a lift motor’s power on a climb.' },
    'phys1.capstone': { title: 'Capstone: Design a Better Terrain-Park Jump', desc: 'An engineering challenge that uses physics from three or more units, with analysis and an evidence-based recommendation.' },

    // Skills
    'phys1.introduction-to-physics.what-physics-studies': 'Describe what physics studies, with examples from skiing',
    'phys1.introduction-to-physics.phenomena': 'Identify the physical phenomena happening during a run',
    'phys1.introduction-to-physics.matter-energy': 'Tell matter, energy, motion and interactions apart in a skiing situation',
    'phys1.introduction-to-physics.systems': 'Describe a skier and their skis as a physical system of interacting parts',
    'phys1.introduction-to-physics.physics-of-the-bike': 'Name the physics each piece of ski equipment depends on',
    'phys1.introduction-to-physics.branches': 'Name the main branches of physics and connect each to skiing',
    'phys1.accelerated-motion.multi-stage': 'Solve a motion in stages, such as speeding up down an inrun and then slowing on a run-out, where one stage’s final speed is the next stage’s starting speed',   // Landing Zone spec B8 (approved 2026-12-17)
    'phys1.projectile-motion.predict-landing': 'Predict where a skier lands, including on a sloped landing',
    'phys1.newtons-laws.third-law': 'Identify action-reaction pairs, such as ski and snow',
    'phys1.free-body-diagrams.free-body': 'Draw a free-body diagram for a skier',
    'phys1.inclines.incline-motion': 'Find a skier’s acceleration on a slope, with and without friction',
    'phys1.inclines.grip-limit': 'Find the slope angle at which a resting ski starts to slide, and a modeled stopping distance on a slope',
    'phys1.conservation-of-energy.pumping': 'Explain how a skier’s legs can add energy in a halfpipe or over rollers without pushing with poles',
    'phys1.work-and-power.power-to-weight': 'Compare skiers climbing uphill using power-to-weight ratio',
    'phys1.banked-turns.design-speed': 'Find the design speed of a banked turn from its bank angle and radius',
    'phys1.vertical-circles.leave-ground': 'Find the speed at which a skier leaves the snow over a roller',
    'phys1.torque-and-levers.crank-torque': 'Explain how the torque from a pole push changes with the pole’s angle',
    'phys1.rotational-dynamics.gear-ratio': 'Calculate a gearbox’s gear ratio and explain mechanical advantage',
    'phys1.rotational-dynamics.drivetrain': 'Follow rotation from motor to gearbox to bullwheel to find a lift’s cable speed',
    'phys1.rotational-dynamics.wheel-torque': 'Find the torque at the bullwheel and the pull on the cable',
    'phys1.rotational-dynamics.gear-choice': 'Choose a gear ratio for a lift drive and explain the trade-off between torque and speed',
    'phys1.rotational-inertia.bike-stability': 'Evaluate claims about why a skier spins faster when they pull their arms in',
    // Spin Theory (Unit 7, spec B9, approved 2026-12-17)
    'phys1.static-equilibrium.weight-distribution': 'Find how a skier’s weight is shared between the front and back of their skis',
    'phys1.static-equilibrium.pitch-over': 'Find the hardest slowdown before a skier tips forward, and explain how slope changes it',
    'phys1.rotational-inertia.moment-of-inertia': 'Explain moment of inertia and why mass far from the spin axis, such as skis, matters',
    'phys1.rotational-inertia.rotational-energy': 'Calculate rotational kinetic energy, including a spinning skier’s',
    'phys1.fluids.pascal': 'Use Pascal’s principle to explain a snowcat’s hydraulic blade',
    'phys1.fluids.brake-chain': 'Follow the force from the control lever to the blade through a snowcat’s hydraulic system',
    'phys1.thermodynamics.gas-law': 'Use the ideal gas law for compressed air or a sealed bottle carried up the mountain',
    'phys1.sound.doppler': 'Explain the Doppler effect for a skier or snowmobile passing by'
  }
};
