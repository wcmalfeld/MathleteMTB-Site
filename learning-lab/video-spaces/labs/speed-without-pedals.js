// Media spaces in Speed Without Pedals (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'speed-without-pedals', sport: 'mtb', unit: 'work-energy-and-power',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'Speed without pedaling',
      watch: 'Where does this rider get speed without pedaling, and where does the speed go?',
      film: 'A rider on a pump track or rolling terrain, not pedaling, with the highs and lows of the track in frame.' },
    { route: 'work', n: 1, after: 'swp-wk-1',
      title: 'Pushing through a roller',
      watch: 'When do the rider’s arms and legs push, and which way is the bike moving at that moment?',
      film: 'Side on: a rider pumping a single roller.' },
    { route: 'energy', n: 1, after: 'swp-en-1',
      title: 'High and slow, low and fast',
      watch: 'Where is the bike fastest, and where is it slowest? What is different about those places?',
      film: 'Side on: a rider rolling over two or three rollers without pedaling.' },
    { route: 'ledger', n: 1, after: 'swp-co-1',
      title: 'Coasting and pumping',
      watch: 'Which run keeps its speed longer? Where could its extra energy come from?',
      film: 'The same line twice: first coasting with still arms and legs, then pumping.' },
    { route: 'climb', n: 1, after: 'swp-cl-1',
      title: 'Same hill, different times',
      watch: 'The rider climbs the same height both times. Which climb takes more power?',
      film: 'The same short climb twice: once easy, once fast.' }
  ]
};
