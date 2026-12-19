// Media spaces in Pump Track Architect (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'pump-track-architect', sport: 'mtb',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'A pump track’s rollers and berms',
      watch: 'Look at the shape of each roller. What makes these curves good for keeping speed without pedaling?',
      film: 'A wide side-on view of a pump track with several rollers and a berm, a rider in frame for scale, seen from a distance.' },
    { route: 'graph', n: 1, after: null,
      title: 'The curve of a roller',
      watch: 'Trace the top edge of one roller. What shape does it make, and where is it widest?',
      film: 'One roller filmed exactly side-on at ground level so its profile is clear, with a stick or level of known length on it.' },
    { route: 'crest', n: 1, after: null,
      title: 'The crest of a roller',
      watch: 'Where is the highest point of this roller? Is the roller the same shape on both sides of it?',
      film: 'A single roller side-on at ground level, with a stake or marker standing at its highest point.' },
    { route: 'mark', n: 1, after: null,
      title: 'Where a roller meets the ground',
      watch: 'Find where this roller starts and ends at ground level. How would you measure the distance between those points?',
      film: 'A roller side-on with flags or stakes where it meets flat ground at each end, and a tape measure laid between them.' },
    { route: 'precision', n: 1, after: null,
      title: 'Measuring a roller precisely',
      watch: 'Real rollers are not perfect shapes. Where would a builder need a precise measurement, and why?',
      film: 'A builder using a level, string line or tape measure on a roller during shaping. Gloves on.' },
    { route: 'build', n: 1, after: null,
      title: 'A pump track under construction',
      watch: 'A builder has limited dirt and space. What would they want to make as large as possible, and what limits it?',
      film: 'A pump track being built, with shaped rollers, dirt piles and tools, seen from a high angle. Crew in gloves and boots.' }
  ]
};
