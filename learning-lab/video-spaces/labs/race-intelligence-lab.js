// Media spaces in Enduro Race Intelligence Lab (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'race-intelligence-lab', sport: 'mtb',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'Race results as data',
      watch: 'What could you count or time here, and what questions could that data answer about the riders?',
      film: 'An enduro finish area or results board with riders milling around, seen from a distance. No names or faces readable.' },
    { route: 'race', n: 1, after: null,
      title: 'Wet stage, dry stage',
      watch: 'How might the course conditions here change a rider’s chance of hitting a target time?',
      film: 'The same stage in wet and in dry conditions, or a muddy section and a dusty one, with riders seen from behind.' },
    { route: 'fast', n: 1, after: null,
      title: 'Consistent or just fast once?',
      watch: 'Two riders can have the same average time. What else would you want to know to say who is faster?',
      film: 'Several riders crossing the same point of a stage one after another, filmed from one fixed spot at a distance.' },
    { route: 'sample', n: 1, after: null,
      title: 'Asking a sample of riders',
      watch: 'If you only asked some of the riders here, how would you choose them so the answer is fair to everyone?',
      film: 'A crowd of riders at an event or trailhead, wide and from a distance, maybe with a volunteer holding a clipboard.' },
    { route: 'experiment', n: 1, after: null,
      title: 'Testing a race strategy',
      watch: 'To test whether a preview of the course helps, how would you split riders into groups so the test is fair?',
      film: 'Riders walking or previewing a course section before racing, seen from behind, with the course tape in view.' }
  ]
};
