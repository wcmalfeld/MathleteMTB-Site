// Media spaces in Electricity and Magnetism (end-of-line, MTB) (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
// None shows charging, opening a battery, a sensor's mounting or anything about speed limits (spec B5).
export default {
  lab: 'end-of-line', sport: 'mtb', unit: 'electricity-and-magnetism',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'An e-MTB, end to end',
      watch: 'Which parts of this bike use electricity, and where does the energy go?',
      film: 'An e-MTB on a climb, side on, with the battery, the motor at the cranks, the display and the light in view. No panels opened.' },
    { route: 'paint', n: 1, after: 'eol-wb-charge',
      title: 'Static you can see',
      watch: 'What gets charged, and what is it attracted to?',
      film: 'A rider’s jacket or a balloon picking up dust or hair after rubbing; or any clip of static attraction.' },
    { route: 'harness', n: 1, after: 'eol-wb-resistance',
      title: 'Where the current goes',
      watch: 'Which parts of the bike are joined by cables, and which cable carries the most?',
      film: 'Close up of an e-MTB’s display and cables as the rider switches the bike on, with no panels opened.' },
    { route: 'pack', n: 1, after: 'eol-wb-pack',
      title: 'One battery, many parts',
      watch: 'If the light is switched off, does the motor still work? What does that tell you about how they’re connected?',
      film: 'An e-MTB with its light and display on, the light switched off and on.' },
    { route: 'power', n: 1, after: 'eol-wb-climb',
      title: 'Power on a climb',
      watch: 'Which run needs more power from the battery? How can you tell from the display?',
      film: 'The same climb in a low assist mode and a high one, with the display in view.' },
    { route: 'motor', n: 1, after: 'eol-wb-motor',
      title: 'The motor takes over',
      watch: 'When does the motor start helping? What has to happen first?',
      film: 'Close up on the cranks and motor as a rider starts on a climb.' },
    { route: 'radio', n: 1, after: 'eol-wb-devices',
      title: 'Signals without wires',
      watch: 'What is sending a signal here, and what is receiving it?',
      film: 'A rider pairing a sensor or a phone with a bike computer, or riding at dusk with lights on.' },
    { route: 'xl', n: 1, after: 'eol-xl-given',
      title: 'Two bikes, one climb',
      watch: 'What’s different about the two runs, and what would a bigger battery change?',
      film: 'Two riders on e-MTBs on the same climb, side by side.' }
  ]
};
