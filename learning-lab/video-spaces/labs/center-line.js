// Media spaces in Center Line (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'center-line', sport: 'mtb',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'Checking a frame is straight',
      watch: 'How could a mechanic be sure the back of this frame is straight and centred, rather than just looking right?',
      film: 'A frame in a repair stand with an alignment gauge, a string line or a ruler checking the rear end. Avoid brand logos.' },
    { route: 'log', n: 1, after: null,
      title: 'A mechanic’s inspection',
      watch: 'If every frame checked so far passed, does that prove the next one will? What would it take to be sure?',
      film: 'A row of frames or bikes waiting in a workshop, with a clipboard or checklist beside them. Hands only, no faces needed.' },
    { route: 'rules', n: 1, after: null,
      title: 'Reading a gauge',
      watch: 'If the gauge reads zero, what does that tell you about the frame? What does it not tell you?',
      film: 'Close-up of a frame alignment gauge or dial touching a dropout, with the reading visible.' },
    { route: 'proof', n: 1, after: null,
      title: 'The middle of the hub',
      watch: 'Why should the bike’s center line be exactly halfway between the dropouts? How could you show it?',
      film: 'A rear hub or wheel sitting in the dropouts, shot from behind, with a ruler across the dropouts and the middle marked.' },
    { route: 'mirror', n: 1, after: null,
      title: 'Left side and right side',
      watch: 'Which part on the left matches which part on the right? What would you measure to show the two sides match?',
      film: 'The rear triangle of a frame shot straight from behind, camera level and centred, so both stays and dropouts show side by side.' }
  ]
};
