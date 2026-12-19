// Media spaces in Project Evolve (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'project-evolve', sport: 'mtb',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'A mountain bike from design to resale',
      watch: 'A bike is designed, tested, sold and then sold again used. At which of these stages do numbers grow, and where do they shrink?',
      film: 'A new mountain bike next to a well-used one of a similar style, both side-on and fully in frame, logos turned away or covered.' },
    { route: 'prototype', n: 1, after: null,
      title: 'Scaling a bike part',
      watch: 'If a part is made twice as long in every direction, what happens to its area and its volume? How could you check?',
      film: 'A small and a large version of the same part, such as two frame sizes or two chainrings, side by side with a ruler in frame.' },
    { route: 'testlab', n: 1, after: null,
      title: 'A frame on a test rig',
      watch: 'A rig can load a frame thousands of times. What here is very large, and what is very small and hard to measure?',
      film: 'A frame or fork clamped in a test rig or a bench vise, with a measuring tool like a caliper in view. No logos.' },
    { route: 'launch', n: 1, after: null,
      title: 'A new bike in the shop window',
      watch: 'Interest in a new bike can spread rider to rider. Why might it grow faster and faster instead of at a steady rate?',
      film: 'A new bike on display in a shop or at an event stand, with a small crowd looking at it from behind. No logos.' },
    { route: 'market', n: 1, after: null,
      title: 'A used bike for sale',
      watch: 'A bike loses some of its value each year. Does it lose the same amount every year, or the same share?',
      film: 'A well-used mountain bike leaning against a wall with a blank for-sale tag, worn parts visible. No logos or prices.' }
  ]
};
