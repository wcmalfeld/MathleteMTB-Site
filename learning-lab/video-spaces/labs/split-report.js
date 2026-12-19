// Media spaces in The Split Report (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'split-report', sport: 'mtb',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'Timed runs at a race',
      watch: 'A race timer records every rider on every run. What could all those times tell you about the riders and the course?',
      film: 'The finish area of a race or timed practice, with a timing board or start gate in view and riders seen from a distance.' },
    { route: 'audit', n: 1, after: null,
      title: 'One rider, many practice runs',
      watch: 'A rider never does two runs exactly the same. What makes one rider more consistent than another?',
      film: 'The same section of trail with a rider passing several times, filmed from one fixed spot from a distance.' },
    { route: 'scan', n: 1, after: null,
      title: 'Riders lapping in practice',
      watch: 'If you tracked laps ridden and sector time for many riders, what pattern would you expect to see?',
      film: 'Several riders lapping a practice course, seen from a distance, with a lap counter or timing post in frame.' },
    { route: 'signal', n: 1, after: null,
      title: 'What else changes a rider’s time',
      watch: 'Two things can rise together without one causing the other. What else here could change how fast a rider goes?',
      film: 'One trail section shown in different conditions, for example dry and wet, or busy and quiet, from the same spot.' },
    { route: 'forecast', n: 1, after: null,
      title: 'Splits on the timing screen',
      watch: 'Could you predict a rider’s next time from their earlier ones? How close would you expect the prediction to be?',
      film: 'A timing screen or results board with split times, shot so the times show but rider names are not readable.' }
  ]
};
