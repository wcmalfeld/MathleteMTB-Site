// Media spaces in Cycle Count (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'cycle-count', sport: 'mtb',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'An e-bike battery’s working life',
      watch: 'What counts would help you track how much this battery delivers on each ride and over its whole life?',
      film: 'An e-MTB with its battery visible, being charged or ridden, with the display showing charge level if possible.' },
    { route: 'laps', n: 1, after: null,
      title: 'Battery charge lap by lap',
      watch: 'If each lap uses about the same energy, what pattern would the battery readings follow from lap to lap?',
      film: 'An e-MTB display showing battery charge at the end of a lap, or riders on a guided loop seen from behind.' },
    { route: 'fade', n: 1, after: null,
      title: 'Batteries that age',
      watch: 'After hundreds of charges, why might a battery lose about the same fraction each time rather than the same amount?',
      film: 'An e-bike battery on a charger, or a workshop shelf of older and newer batteries. Use generic shots with no logos in view.' },
    { route: 'lifetime', n: 1, after: null,
      title: 'Recharging a fleet',
      watch: 'Each bike here used a different amount of energy. What is the quickest way to add it all up?',
      film: 'A row of e-bikes or batteries charging after a day of rides, all in one frame. Keep chargers in a dry, ventilated spot.' },
    { route: 'sigma', n: 1, after: null,
      title: 'Keeping a fleet log',
      watch: 'How could you write every total in this log as one short line instead of a long list?',
      film: 'A clipboard, whiteboard or screen with a hand-written fleet or charge log next to the bikes. No real names in view.' }
  ]
};
