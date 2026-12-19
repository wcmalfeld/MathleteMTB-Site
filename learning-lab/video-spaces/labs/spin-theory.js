// Media spaces in Rotation, Torque, and Mechanical Advantage (spin-theory, Ski) (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'spin-theory', sport: 'ski', unit: 'rotation-and-torque',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'Everything that spins',
      watch: 'Find three things that turn in this shot. Which one turns fastest, and how could you tell?',
      film: 'A chairlift bull wheel, a skier spinning on a jump, or ski poles turning: anything on the mountain that rotates, filmed steadily.' },
    { route: 'spin', n: 1, after: 'spt-sc-1',
      title: 'Counting a spin',
      watch: 'From takeoff to landing, how many times does the skier face the camera? About how long are they in the air?',
      film: 'From the side or behind, camera still: a freestyle skier’s spin off a park jump, filmed with the rider’s permission.' },
    { route: 'torque', n: 1, after: 'spt-pp-1',
      title: 'A pole push',
      watch: 'When the pole is upright, does the push swing it? When it leans, which way does it swing?',
      film: 'Close up, side on: a skier pushing along on flat snow with their poles.' },
    { route: 'drive', n: 1, after: 'spt-ld-1',
      title: 'A bullwheel turning',
      watch: 'Count the bullwheel’s turns in 30 seconds. How far does the rope move in one turn?',
      film: 'From a public area only: a chairlift’s bullwheel turning, with the rope in the shot.' },
    { route: 'balance', n: 1, after: 'spt-bl-1',
      title: 'Standing still on skis',
      watch: 'Where is the skier’s body above their skis? Does anything move while they stand?',
      film: 'Side on: a skier standing still on flat snow, then shifting their weight forward and back.' },
    { route: 'inertia', n: 1, after: 'spt-in-1',
      title: 'Arms in, arms out',
      watch: 'When do the arms come in? Does the spin speed up or slow down?',
      film: 'From above or side on: a person spinning on a swivel chair or a spin board, pulling their arms in and out.' }
  ]
};
