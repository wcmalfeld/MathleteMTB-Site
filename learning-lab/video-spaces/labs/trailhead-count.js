// Media spaces in Trailhead Count (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'trailhead-count', sport: 'mtb',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'Counting visitors at a trailhead',
      watch: 'What could you count or record here to answer whether this trailhead is busy?',
      film: 'A trailhead with a sign, parking area and people heading out, wide and from a distance. No faces or plates readable.' },
    { route: 'log', n: 1, after: null,
      title: 'A trail counter',
      watch: 'What does a counter like this record, and what can it not tell you about the people passing it?',
      film: 'A trail counter (an infrared post or a pressure pad) beside a trail, with the trail in frame. Use one with no logos visible.' },
    { route: 'who', n: 1, after: null,
      title: 'Riders, hikers and runners',
      watch: 'How would you sort the people using this trail into groups, and how would you compare two trailheads fairly?',
      film: 'A shared-use trail with riders and hikers passing, from a distance or from behind.' },
    { route: 'shape', n: 1, after: null,
      title: 'A quiet day and a busy day',
      watch: 'Would a Saturday here look like a Tuesday? How might that show up as two lumps on a graph?',
      film: 'The same trailhead car park on a quiet weekday and a busy weekend, shot from the same spot. No plates readable.' },
    { route: 'typical', n: 1, after: null,
      title: 'What a typical day looks like',
      watch: 'If one day here was far busier than the rest, would the average still describe a normal day?',
      film: 'A trailhead on an ordinary day with a few riders or hikers heading out, wide and from a distance.' },
    { route: 'flag', n: 1, after: null,
      title: 'A day that stands out',
      watch: 'Something unusual is happening here. Would you throw this day out of the data or keep it? Why?',
      film: 'A trailhead on an unusually busy day, such as a group ride or event, wide and from a distance.' }
  ]
};
