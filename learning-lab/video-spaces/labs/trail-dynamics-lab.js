// Media spaces in Quadratic Functions (trail-dynamics-lab) (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'trail-dynamics-lab', sport: 'mtb',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'Braking zones and jump lines',
      watch: 'Where on this trail is speed being lost, and where is the bike following a curved path through the air?',
      film: 'A descent with a braking zone into a corner and a jump nearby, seen from the side at a distance.' },
    { route: 'brake', n: 1, after: null,
      title: 'Stopping before a corner',
      watch: 'Where does the rider start braking here? If they arrived faster, how much earlier would they need to start?',
      film: 'A rider braking into a corner, from the side, with the braking bumps or skid marks visible on the ground.' },
    { route: 'jump', n: 1, after: null,
      title: 'The shape of a jump',
      watch: 'Where is the highest point of the rider’s path, and is the path the same shape on both sides of it?',
      film: 'A rider on a jump filmed side-on from a fixed spot, with the take-off and the landing both in frame.' },
    { route: 'landing', n: 1, after: null,
      title: 'How high does the jump go?',
      watch: 'At how many moments is the rider at any one height here? Is there a height they never reach?',
      film: 'A side-on jump with a tall object of known height (a sign post or a marked pole) near the path. Stay well clear of the landing.' }
  ]
};
