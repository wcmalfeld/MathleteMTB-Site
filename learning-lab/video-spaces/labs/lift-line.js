// Media spaces in Lift Line (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'lift-line', sport: 'ski',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'A chairlift running up the mountain',
      watch: 'Follow the lift from bottom to top. What could you measure to describe its position, steepness and speed?',
      film: 'A side-on view of a chairlift line from bottom terminal to top, with towers and chairs in frame, from a nearby slope.' },
    { route: 'map', n: 1, after: null,
      title: 'Reading a ski area trail map',
      watch: 'How could you describe exactly where the bottom and top of a lift are, so someone else could find them?',
      film: 'A ski area trail map board or paper map with lifts and runs readable, the map filling the frame. Crop out any resort name.' },
    { route: 'towers', n: 1, after: null,
      title: 'Lift towers in a line',
      watch: 'Do the tops of these towers line up in a straight line? How could you check?',
      film: 'A row of lift towers side-on from a distance, so several towers and the cable between them are all in frame.' },
    { route: 'grade', n: 1, after: null,
      title: 'How steep a lift line climbs',
      watch: 'How much does the lift rise for each step across? What two distances would you need to find out?',
      film: 'A side-on shot of a lift line climbing a slope, camera level, with a tower of roughly known height for scale.' },
    { route: 'signs', n: 1, after: null,
      title: 'Up, down, flat and straight up at a lift',
      watch: 'Find a part here that goes up, one that goes down, one that is flat and one that is vertical. What slope would each have?',
      film: 'A view taking in the lift rising, a run coming down beside it, the flat unload area and a vertical tower.' },
    { route: 'speed', n: 1, after: null,
      title: 'The cable moving at a steady speed',
      watch: 'If the cable moves at a steady speed, how does the distance a chair travels grow with time?',
      film: 'Chairs passing a tower at an even rate, from a fixed spot, so you could time a chair between two towers.' },
    { route: 'capacity', n: 1, after: null,
      title: 'Skiers loading the lift',
      watch: 'Chairs arrive at a steady rate and each carries the same number of skiers. How could you find how many skiers ride per minute?',
      film: 'The loading area of a chairlift with skiers boarding chairs, seen from behind or a distance, several chairs in view.' }
  ]
};
