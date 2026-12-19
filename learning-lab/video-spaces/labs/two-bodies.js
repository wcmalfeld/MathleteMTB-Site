// Media spaces in Two Bodies (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'two-bodies', sport: 'mtb', unit: 'momentum-and-collisions',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'Rider and bike, two bodies',
      watch: 'Rider and bike move together most of the time. Where in this shot might they move differently?',
      film: 'Side on: a rider landing a drop or hopping the bike, with both rider and bike clearly in frame.' },
    { route: 'momentum', n: 1, after: 'twb-mo-1',
      title: 'Hard to stop',
      watch: 'What makes a moving rider harder to stop: more mass, more speed, or both?',
      film: 'Two riders, or one rider at two speeds, braking from the same cone.' },
    { route: 'landing', n: 1, after: 'twb-im-1',
      title: 'Soft landing, stiff landing',
      watch: 'How far do the rider’s arms and legs bend while landing? Does bending make the landing take longer?',
      film: 'Side on, in slow motion: a rider absorbing the landing of a small drop.' },
    { route: 'pull', n: 1, after: 'twb-co-1',
      title: 'One pushes, both move',
      watch: 'Who moves, and which way? Compare how fast each one goes.',
      film: 'Two riders standing on their bikes on flat ground, gently pushing off from each other’s hands.' },
    { route: 'box', n: 1, after: 'twb-cm-1',
      title: 'Hop over it',
      watch: 'Do the rider’s body and the bike rise by the same amount? Which one moves first?',
      film: 'Side on: a bunny hop over a low, soft box.' }
  ]
};
