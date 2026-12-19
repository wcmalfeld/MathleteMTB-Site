// Media spaces in Good Vibrations (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'good-vibrations', sport: 'mtb', unit: 'oscillations-waves-and-sound',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'Shake, bounce and hum',
      watch: 'What is shaking, bouncing or humming here? Does it happen at a steady rhythm?',
      film: 'A rider on a rough section with the suspension working, filmed with clear sound if it’s a clip.' },
    { route: 'bounce', n: 1, after: 'gv-bn-1',
      title: 'Bouncing on the suspension',
      watch: 'Does each bounce take about the same time, even as the bounces get smaller?',
      film: 'Side on: a rider bouncing the bike in place, then letting it settle.' },
    { route: 'bumps', n: 1, after: 'gv-bm-1',
      title: 'Bumps at different speeds',
      watch: 'At which speed does the bike shake most? Is it the fastest one?',
      film: 'The same row of evenly spaced bumps ridden at two or three speeds.' },
    { route: 'spokes', n: 1, after: 'gv-sw-1',
      title: 'Plucking a spoke',
      watch: 'Do all the spokes make the same note? What could make one sound higher?',
      film: 'Close up, with clear sound: spokes being plucked one at a time.' },
    { route: 'buzz', n: 1, after: 'gv-fh-1',
      title: 'The sound of a freehub',
      watch: 'What happens to the pitch of the buzz as the wheel slows down?',
      film: 'With clear sound and little wind: a rider coasting past, or a wheel slowing in a stand.' }
  ]
};
