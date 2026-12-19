// Media spaces in Quad Sheet (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'quad-sheet', sport: 'mtb',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'A trail map out on the ride',
      watch: 'How does a flat map stand for real trails? What on the map tells you how far the real ride is?',
      film: 'A paper or printed trail map held open by a rider at a viewpoint, with the real terrain behind it. Blur or crop real place names.' },
    { route: 'scale', n: 1, after: null,
      title: 'Reading a map’s scale bar',
      watch: 'How could you use the scale bar to turn a length on the map into a real distance on the trail?',
      film: 'Close-up of a map’s scale bar and ratio, with a ruler laid along it. Crop out real place names and publisher logos.' },
    { route: 'proportion', n: 1, after: null,
      title: 'Measuring a route on the map',
      watch: 'If a trail is twice as long on the map, how much longer is it on the ground? How sure can you be from a printed map?',
      film: 'A string or ruler laid along a trail line on a map, from above, with the scale bar in frame.' },
    { route: 'similar', n: 1, after: null,
      title: 'The same map, bigger',
      watch: 'When the map is enlarged, which things stay the same: the angles, the lengths or the shapes?',
      film: 'Two copies of the same map at different sizes laid side by side, shot from directly above.' },
    { route: 'factors', n: 1, after: null,
      title: 'A relief model of a ridge',
      watch: 'If a model were made twice as big in every direction, would it need twice as much material, or more?',
      film: 'A raised relief model or a small sand or clay model of a hill, shot from the side and above, with a ruler for scale.' }
  ]
};
