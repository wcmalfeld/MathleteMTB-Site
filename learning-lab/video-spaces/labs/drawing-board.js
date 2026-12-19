// Media spaces in Drawing Board (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'drawing-board', sport: 'mtb',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'A frame’s geometry, side on',
      watch: 'Which straight lines and angles here would a frame designer need to know before building this bike?',
      film: 'A complete mountain bike, dead side on, on flat ground with the camera at axle height and level, so the angles aren’t distorted.' },
    { route: 'plane', n: 1, after: null,
      title: 'Points, lines and a flat frame',
      watch: 'Where could you put points on this bike? Which tubes lie in the same flat plane, and which parts stick out of it?',
      film: 'A bare frame or full bike from a three-quarter view, showing the main triangle as one flat shape and the bars, cranks and hub ends sticking out of it.' },
    { route: 'chart', n: 1, after: null,
      title: 'Measuring a bike on the floor',
      watch: 'Which lengths here could you measure straight off with a tape, and which would you have to work out from other parts?',
      film: 'A tape measure laid along the floor between the two axles of a bike, side on, with a level or square standing at one axle.' },
    { route: 'angles', n: 1, after: null,
      title: 'The steering axis and the head angle',
      watch: 'If the fork leaned out further, which other angles around the head tube would change, and which would stay the same?',
      film: 'Close side view of the head tube and fork on a level bike, with a digital angle gauge or a phone level held against the head tube.' },
    { route: 'parallel', n: 1, after: null,
      title: 'Is the top line level?',
      watch: 'Is that line really parallel to the ground? Which angles would you measure to know for sure?',
      film: 'Side on, level camera: a bike on flat ground with a straight edge or string run horizontally from the head tube back to the seat tube.' }
  ]
};
