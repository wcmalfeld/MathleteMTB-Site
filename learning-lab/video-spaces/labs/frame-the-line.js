// Media spaces in Frame the Line (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'frame-the-line', sport: 'mtb',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'Filming a mountain bike edit',
      watch: 'What does a film shoot like this cost to run? Which costs are paid once, and which grow with every day of shooting?',
      film: 'A camera operator filming a rider on a trail, shot from behind the camera so both the camera and the rider show.' },
    { route: 'plan', n: 1, after: null,
      title: 'Planning the shots on location',
      watch: 'If you knew the cost on two different shoot days, how could you work out the cost of any day?',
      film: 'A film crew’s gear laid out at a trailhead: cameras, tripods, batteries, memory cards, in one tidy frame.' },
    { route: 'budget', n: 1, after: null,
      title: 'Gear that costs money every day',
      watch: 'Which costs here are paid once at the start, and which add up for each day of filming?',
      film: 'Rental-style camera gear and a vehicle at a filming spot, with the crew setting up seen from a distance.' },
    { route: 'checkpoint', n: 1, after: null,
      title: 'Halfway through a shoot',
      watch: 'Partway through a shoot you know today’s total and the daily rate. How could you work back to the start, or ahead to the end?',
      film: 'A crew reviewing footage on a monitor or laptop at the trail, mid-shoot, with the trail behind them.' },
    { route: 'graph', n: 1, after: null,
      title: 'Memory cards filling up',
      watch: 'As the camera records, how does the space left on the card change? Would that make a straight line on a graph?',
      film: 'A camera screen showing recording time or card space left, close enough to read, with a rider in the background.' },
    { route: 'limits', n: 1, after: null,
      title: 'Daylight and limits on a shoot',
      watch: 'What limits a shoot like this: hours of light, batteries, budget? Which values make sense, and which are impossible?',
      film: 'A filming spot at golden hour or dusk, with a camera on a tripod and the light clearly fading.' },
    { route: 'direct', n: 1, after: null,
      title: 'The director calling the shot',
      watch: 'For each take, one number goes in and one comes out, like take number and run time. Does each input give exactly one output?',
      film: 'A director and a rider talking through a line at the top of a feature, filmed from a distance or from behind.' }
  ]
};
