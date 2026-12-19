// Media spaces in Jump Trajectory Lab (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'jump-trajectory-lab', sport: 'mtb',
  spaces: [
    { route: 'overview', n: 1, after: null,
      title: 'A rider in the air over a dirt jump',
      watch: 'Follow the rider from the lip to the landing. What shape does their path through the air make?',
      film: 'A rider hitting a dirt jump filmed exactly side-on from a distance, with the lip and the landing both in frame.' },
    { route: 'explore', n: 1, after: null,
      title: 'Changing the jump changes the flight',
      watch: 'How would the rider’s path change if they left the lip faster or slower? What stays the same?',
      film: 'The same jump hit at two different speeds from one fixed side-on spot, so the two flights can be compared.' },
    { route: 'learn', n: 1, after: null,
      title: 'The highest point of a jump',
      watch: 'Where is the rider highest above the ground? Is the path up the same shape as the path down?',
      film: 'A side-on shot of a jump with a marker stake of known height beside the landing, the whole flight in frame.' },
    { route: 'decoder', n: 1, after: null,
      title: 'Measuring a jump’s gap and height',
      watch: 'What distances would you need to measure here to write down an equation for the rider’s path?',
      film: 'A dirt jump with a tape measure laid from lip to landing and a stick of known length upright for height.' },
    { route: 'challenges', n: 1, after: null,
      title: 'Landing on the downslope',
      watch: 'Where on the landing does the rider touch down? What would they need to change to land earlier or later?',
      film: 'A rider landing a dirt jump, side-on from a distance, so the landing slope and touchdown point are clear.' }
  ]
};
