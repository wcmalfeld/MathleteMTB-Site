// Media spaces in Enduro Route Intelligence Lab (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'enduro-route-lab', sport: 'mtb',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'An enduro race route',
      watch: 'An enduro route has timed stages and untimed transfers. What would you need to know to plan a rider’s day?',
      film: 'An enduro course: a stage start, course tape or a route sign, with riders seen from behind or at a distance.' },
    { route: 'clock', n: 1, after: null,
      title: 'Speed and stage time',
      watch: 'If the rider went twice as fast on this stage, what would happen to their time? Could the time ever reach zero?',
      film: 'A rider on a timed stage or crossing a finish line, from the side at a distance, with the course in view.' },
    { route: 'console', n: 1, after: null,
      title: 'Smooth and technical sections',
      watch: 'Which part of this trail would be slower? How would you add up the time for both parts?',
      film: 'A trail where a smooth flowing section leads into a rocky or rooty technical one, both visible in the same frame.' },
    { route: 'survey', n: 1, after: null,
      title: 'Straight-line distance on a slope',
      watch: 'You can measure across and up. How would you find the straight distance between two points on this slope?',
      film: 'Two marked points on a straight sloping trail, with a tape, flags or a measuring wheel in view, shot from the side.' },
    { route: 'wheel', n: 1, after: null,
      title: 'The circle of a wheel',
      watch: 'Pick a point on this wheel’s rim. How does its height depend on how far across from the hub it is?',
      film: 'A bike wheel side-on with the whole rim and hub in frame, on a truing stand or the bike on a stand.' }
  ]
};
