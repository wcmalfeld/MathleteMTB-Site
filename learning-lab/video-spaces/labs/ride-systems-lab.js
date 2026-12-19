// Media spaces in Functions (ride-systems-lab) (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'ride-systems-lab', sport: 'mtb',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'A ride as inputs and outputs',
      watch: 'Pick one thing the rider controls here. What does it change, and could you write that as a function?',
      film: 'A rider pedalling along a rolling trail with the bike and the trail ahead both in view, from the side or behind.' },
    { route: 'trail', n: 1, after: null,
      title: 'Elevation along a trail',
      watch: 'As the rider moves along this trail, how does the height change? Is there one height for every distance?',
      film: 'A long trail with clear climbs and descents seen from the side, or a GPS head unit showing an elevation profile.' },
    { route: 'gearbox', n: 1, after: null,
      title: 'From pedals to wheel speed',
      watch: 'The pedals turn the chainring, and the chain turns the cog. What two steps take the rider’s cadence to the bike’s speed?',
      film: 'Close up of the drivetrain while pedalling: chainring, chain and rear cog all in frame. Bike on a stand is fine.' },
    { route: 'transform', n: 1, after: null,
      title: 'Same trail, different scale',
      watch: 'If you measured these heights from a different starting level, or in a different unit, what about the trail’s shape would stay the same?',
      film: 'A trail profile with a marked reference height, such as a trailhead sign or a valley floor, and the slope above it in view.' },
    { route: 'reverse', n: 1, after: null,
      title: 'Working back from the speed',
      watch: 'You know how fast the rider is going here. How could you work backward to how fast they are pedalling?',
      film: 'A bike computer or head unit showing speed and cadence on the handlebars while riding on a smooth trail.' }
  ]
};
