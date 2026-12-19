// Media spaces in Pump Track Profile Lab (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'pump-track-lab', sport: 'mtb',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'A pump track’s rollers',
      watch: 'Trace the track’s surface with your finger. How would you describe its ups and downs with one equation?',
      film: 'A pump track filmed low and side-on so the line of rollers reads as one wavy profile, a rider on it if possible.' },
    { route: 'decoder', n: 1, after: null,
      title: 'Counting rises and dips',
      watch: 'How many times does this surface turn from going up to going down? What happens at each end of the section?',
      film: 'A straight run of several rollers shot exactly side-on from track level, with the start and end of the run in frame.' },
    { route: 'shape', n: 1, after: null,
      title: 'Reshaping a roller',
      watch: 'If the crew adds dirt to one part of this surface, how does the new shape relate to the old one?',
      film: 'A crew reshaping a roller with shovels and rakes, before and after if possible, from the side.' },
    { route: 'features', n: 1, after: null,
      title: 'Where the track meets the ground',
      watch: 'Where does this surface cross the flat ground level? Does it cross straight through or just touch and turn back?',
      film: 'Pump track rollers side-on with a level reference in frame, such as a straight board, string line or the flat ground beside them.' },
    { route: 'diagnostics', n: 1, after: null,
      title: 'Measuring a built transition',
      watch: 'If you know where one dip is, how could that help you find the rest of the track’s shape?',
      film: 'Someone measuring a pump track transition with a tape, level or string line, with the measured section in view.' }
  ]
};
