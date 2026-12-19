// Media spaces in Assist Mode (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'assist-mode', sport: 'mtb', unit: 'rotation-and-torque',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'An e-bike at work',
      watch: 'What spins on this bike, and which spinning parts help it climb?',
      film: 'An e-MTB climbing a steep pitch, with the cranks, chainring and rear wheel in view.' },
    { route: 'spin', n: 1, after: 'asm-sr-1',
      title: 'Wheels and cranks turning',
      watch: 'Count the turns of the crank and of the wheel. Which turns more times?',
      film: 'Close up, side on: the rear wheel and cranks of a bike being pedaled, with bright tape on one spoke and one crank arm.' },
    { route: 'torque', n: 1, after: 'asm-ct-1',
      title: 'Where the pedal push counts',
      watch: 'At which crank position does a downward push turn the crank most? Where does it hardly turn it at all?',
      film: 'Close up, side on: feet and cranks during a slow, hard pedal stroke.' },
    { route: 'loop', n: 1, after: 'asm-tl-1',
      title: 'Changing gear on a climb',
      watch: 'After the shift, do the feet turn faster or slower? Does each push look easier or harder?',
      film: 'Side on: a rider shifting to an easier gear on a climb.' },
    { route: 'balance', n: 1, after: 'asm-tp-1',
      title: 'Front wheel, back wheel',
      watch: 'Where is the rider’s body when the front wheel starts to lift? Where is it when the wheel stays down?',
      film: 'Side on: a rider on a steep climb, sitting forward and then sitting back.' },
    { route: 'inertia', n: 1, after: 'asm-sm-1',
      title: 'Slow to start, slow to stop',
      watch: 'Does the wheel start at once, or build up speed? What would make it harder to spin up?',
      film: 'Close up: a wheel in a stand being spun up by hand, then left to slow down.' }
  ]
};
