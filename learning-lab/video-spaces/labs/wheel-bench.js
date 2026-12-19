// Media spaces in Wheel Bench (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'wheel-bench', sport: 'mtb',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'A wheel on the shop bench',
      watch: 'Where can you find circles here? Which parts of the wheel could you measure, and which would you have to work out?',
      film: 'A mountain bike wheel lying or standing on a workshop bench or in a truing stand, with a tape measure nearby. Avoid brand logos.' },
    { route: 'circumference', n: 1, after: null,
      title: 'Rolling a wheel one turn',
      watch: 'How far does the bike move in one full turn of the wheel? How is that distance linked to the wheel’s size?',
      film: 'Side on: a wheel with a chalk or tape mark at the bottom, rolled slowly one full turn along a tape measure laid on the floor.' },
    { route: 'arcs', n: 1, after: null,
      title: 'Spoke holes around a rim',
      watch: 'How far apart are the spoke holes along the rim? What would change on a bigger rim with the same number of holes?',
      film: 'Square-on close-up of a bare rim or a laced wheel, showing the evenly spaced spoke holes, with a flexible tape along part of the rim.' },
    { route: 'angles', n: 1, after: null,
      title: 'Angles at the hub and at the rim',
      watch: 'Compare the angle two spokes make at the hub with the angle two lines make when they meet at a point on the rim. How are they related?',
      film: 'Square on to a wheel, with two string lines from a spoke hole to two others, or a paper rim template pinned flat on a bench.' },
    { route: 'area', n: 1, after: null,
      title: 'The tire’s sidewall ring',
      watch: 'How could you work out the area of the flat ring between the rim and the tread? What would you need to measure?',
      film: 'A wheel with its tire, shot dead side on so the sidewall shows as a ring, with a ruler across the tire from rim to tread.' },
    { route: 'tangents', n: 1, after: null,
      title: 'A wheel meeting a ledge',
      watch: 'Where does the tire touch the ground, and where does it first touch the step? Would a bigger wheel meet the step at a different angle?',
      film: 'Low, side-on view of a bike’s front wheel rolling slowly up to a square step or curb, with a ruler beside the step for its height.' }
  ]
};
