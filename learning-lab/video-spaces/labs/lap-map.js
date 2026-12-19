// Media spaces in Lap Map (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'lap-map', sport: 'mtb',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'Laying out a cross-country race course',
      watch: 'How would race organisers plan where the course goes, the arrows, the crossings and the start? What would they put on a map?',
      film: 'A cross-country race venue: tape, stakes and arrows along a course, or a course map board. Crop out sponsor logos and place names.' },
    { route: 'lap', n: 1, after: null,
      title: 'One lap of the course',
      watch: 'Is the real lap longer or shorter than the straight lines between its turns? Why?',
      film: 'A section of race course from a high, safe spot, with tape lines showing straights and turns. Riders from a distance.' },
    { route: 'arrows', n: 1, after: null,
      title: 'Arrows before a junction',
      watch: 'If an arrow sits the same distance before and after a junction, where is the junction compared with the two arrows?',
      film: 'Course arrows staked before, at and after a junction on a straight section of a race course, all in one frame if possible.' },
    { route: 'headings', n: 1, after: null,
      title: 'Which way the course heads',
      watch: 'On a map, how could you describe the direction of a straight section with one number?',
      film: 'A course map or a phone map showing a straight section of trail, with a compass or north arrow in frame.' },
    { route: 'crossings', n: 1, after: null,
      title: 'A spectator crossing',
      watch: 'Why would a crossing go straight across the course rather than at a slant? What angle does it make with the course?',
      film: 'A marked spectator crossing over a taped race course, shot from above or along the course. Riders and spectators from a distance.' },
    { route: 'start-box', n: 1, after: null,
      title: 'The start box',
      watch: 'How could you check that this start area is a true rectangle, not just something that looks like one?',
      film: 'A taped or fenced start area at a race, shot from a high spot or straight down the start straight, with tapes or stakes at its corners.' }
  ]
};
