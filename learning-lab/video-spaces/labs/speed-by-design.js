// Media spaces in Speed by Design (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'speed-by-design', sport: 'mtb', unit: 'circular-motion-and-gravitation',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'Riding in circles',
      watch: 'Which way is the rider being pushed to keep turning, and what is doing the pushing?',
      film: 'A rider carrying speed through a berm or flat turn, from above or the outside of the turn.' },
    { route: 'circle', n: 1, after: 'sbd-uc-1',
      title: 'A turn is part of a circle',
      watch: 'Imagine the whole circle that this turn belongs to. Where is its center?',
      film: 'From above if you can (a drone or a bank): a rider in a smooth, round turn.' },
    { route: 'grip', n: 1, after: 'sbd-ft-1',
      title: 'Grip in a flat turn',
      watch: 'What is pushing the bike toward the inside of the turn?',
      film: 'Low and close: the tires in a flat turn with no berm.' },
    { route: 'berm', n: 1, after: 'sbd-bk-1',
      title: 'What the berm adds',
      watch: 'Which way does the berm’s surface face? Which way does it push the tires?',
      film: 'A rider carrying speed through a built berm, filmed from the outside of the turn.' },
    { route: 'crest', n: 1, after: 'sbd-cr-1',
      title: 'Light over the top',
      watch: 'Where does the rider look lightest? Do the tires stay on the ground?',
      film: 'Side on: a rider going over a rounded crest at two different speeds.' },
    { route: 'mars', n: 1, after: 'sbd-gv-1',
      title: 'How gravity shapes a jump',
      watch: 'On Mars, gravity is weaker. How would this jump look different there?',
      film: 'Side on, camera still: one clean jump with the full arc in the shot.' }
  ]
};
