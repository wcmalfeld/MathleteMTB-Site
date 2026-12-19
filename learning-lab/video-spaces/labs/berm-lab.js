// Media spaces in the Banked Turns Lab (berm-lab) (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'berm-lab', sport: 'mtb', unit: 'circular-motion-and-gravitation',
  spaces: [
    { route: 'simulator', n: 1, after: null,
      title: 'Riding a banked berm',
      watch: 'How does the rider lean as they go round the berm? What pushes them toward the inside of the turn?',
      film: 'A rider carving a banked berm, shot from the outside or front of the turn so the bank angle and the lean both show. From a distance.' },
    { route: 'challenges', n: 1, after: null,
      title: 'Fast and slow through a turn',
      watch: 'If the rider took this turn faster, would they need a steeper bank or a wider turn? Why?',
      film: 'The same berm from a fixed spot, ridden at two different speeds, or a tight berm next to a wide one. Riders from a distance.' },
    { route: 'model', n: 1, after: null,
      title: 'Measuring a berm',
      watch: 'Which measurements of this berm would you need to work out the best speed for it?',
      film: 'An empty berm with a level or angle gauge on its face and a tape across the turn, shot from above the inside of the turn.' }
  ]
};
