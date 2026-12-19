// Media spaces in Panel Point (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'panel-point', sport: 'mtb',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'A trail bridge truss',
      watch: 'Why is this bridge’s side built from triangles rather than squares? What would happen to a square panel under a load?',
      film: 'A timber trail bridge with a truss side, filmed square on from the bank so the whole truss is in frame, ideally with a rider crossing for scale.' },
    { route: 'classify', n: 1, after: null,
      title: 'Triangles in the timbers',
      watch: 'How many different kinds of triangle can you find here? Are any of them right, isosceles or equilateral?',
      film: 'Square-on view of one end of a trail bridge truss or a timber frame, with all its members visible against a plain background.' },
    { route: 'angles', n: 1, after: null,
      title: 'Cutting a joint at an angle',
      watch: 'Where two timbers meet at an angle, what do the angles inside each triangle add up to? How would that help a builder cut the joint?',
      film: 'Close-up of a timber joint where a diagonal meets a top or bottom chord, with a speed square or protractor held against it.' },
    { route: 'congruence', n: 1, after: null,
      title: 'The same panel, repeated',
      watch: 'Are these panels the same size and shape? What would you need to measure to prove two of them match?',
      film: 'A long side view of a truss bridge with several repeated panels, camera square on and level, ideally with a tape or post of known height in frame.' },
    { route: 'similar', n: 1, after: null,
      title: 'A model and the real thing',
      watch: 'What stays the same between a small model and a full-size bridge, and what changes?',
      film: 'A small model of a truss (cardboard, sticks or a toy) held in front of a real bridge so both are in frame with the same shape.' },
    { route: 'pythagoras', n: 1, after: null,
      title: 'Checking a layout is square',
      watch: 'How could a builder use three measured sides to check that this corner is a true right angle?',
      film: 'Two tapes stretched from a corner along two timbers, plus the diagonal between them, on a bridge deck or a timber layout on the ground.' },
    { route: 'special', n: 1, after: null,
      title: 'Different truss shapes',
      watch: 'Compare the diagonals’ angles in this truss. If the diagonals were steeper, would the truss get deeper or shallower?',
      film: 'Two different truss bridges or frames, each square on and level, showing diagonals at different angles. A person nearby helps show scale.' }
  ]
};
