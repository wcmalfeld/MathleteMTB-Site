// Media spaces in Kinematics: The Science of Motion (landing-zone, Ski) (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'landing-zone', sport: 'ski', unit: 'kinematics',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'Into the landing',
      watch: 'Where on this line is the skier going fastest, and where is the speed changing most?',
      film: 'Side on, camera still: a skier on a tabletop jump from the inrun to the landing, the whole jump in frame, inside the resort boundary.' },
    { route: 'trap', n: 1, after: 'lzn-t-1',
      title: 'Average over a short stretch',
      watch: 'Pick two marks on the snow. How long does the skier take between them?',
      film: 'Side on, camera still: a skier gliding past two marks a measured distance apart.' },
    { route: 'graphs', n: 1, after: 'lzn-g-1',
      title: 'A lap you can graph',
      watch: 'Where is the skier speeding up, steady and slowing down?',
      film: 'One continuous side-on shot of a skier on a gentle run-out from glide to stop.' },
    { route: 'inrun', n: 1, after: 'lzn-c-1',
      title: 'Speeding up, then slowing down',
      watch: 'Where does the speed grow, and where does it shrink?',
      film: 'Side on: a skier on an inrun, then slowing to a stop on the flat.' },
    { route: 'arrows', n: 1, after: 'lzn-v-1',
      title: 'Where the velocity points',
      watch: 'Freeze at the lip. Which way does the velocity arrow point?',
      film: 'Side on, close up: a skier leaving the lip of a small jump.' },
    { route: 'zones', n: 1, after: 'lzn-z-1',
      title: 'Across and up, separately',
      watch: 'Watch only the forward motion, then only the up-and-down. Which changes in the air?',
      film: 'Side on, camera still: a whole small jump from takeoff to landing, full arc in frame.' },
    { route: 'challenge', n: 1, after: 'lzn-e-1',
      title: 'One run, start to stop',
      watch: 'Split the run into stages. Where is the acceleration constant, or close to it?',
      film: 'One continuous shot: start, inrun, jump, landing and run-out stop.' }
  ]
};
