// Media spaces in Runoff (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'runoff', sport: 'mtb',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'Water on a trail',
      watch: 'Where does the water go on this trail? What would a trail crew have to dig, move or build to keep it off the tread?',
      film: 'A trail after rain showing water running along the tread, or a drain or culvert carrying it off. Crop out any signs naming the place.' },
    { route: 'cut', n: 1, after: null,
      title: 'A trail cut into a hillside',
      watch: 'Imagine slicing straight across this trail. What shape is the dirt that was dug out to make it?',
      film: 'A bench-cut trail on a side slope, shot looking along the trail so the cut bank and the slope show as a cross-section. A tool for scale.' },
    { route: 'wrap', n: 1, after: null,
      title: 'Wrapping a culvert pipe',
      watch: 'If you unrolled the fabric around this pipe, what flat shape would it be? Which measurements of the pipe would you need?',
      film: 'A culvert pipe on the ground before it’s laid, with fabric partly wrapped round it and a tape across the pipe’s end.' },
    { route: 'haul', n: 1, after: null,
      title: 'A pile of gravel',
      watch: 'How could you estimate how much gravel is in this pile, or how much dirt came out of a trench?',
      film: 'A gravel pile or a dug trench on a trail work day, with a shovel or a measuring stick in frame for scale. Keep clear of moving machines.' },
    { route: 'backfill', n: 1, after: null,
      title: 'A pipe in its trench',
      watch: 'Once the pipe is in, how much dirt goes back in the trench? Why isn’t it the same as the dirt that came out?',
      film: 'A culvert pipe sitting in an open trench across a trail, shot from the end so both the trench and the round pipe show.' },
    { route: 'drawings', n: 1, after: null,
      title: 'A drain dip from the side',
      watch: 'If you sliced through this drain dip, what shapes would you see? Which views would a builder need to build it?',
      film: 'A rolling drain dip across a trail, filmed side on and along the trail, with a rider or a stick of known length for scale.' }
  ]
};
