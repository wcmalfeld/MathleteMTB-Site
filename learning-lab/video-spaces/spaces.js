// Video spaces: every place in the Physics course where the owner can upload a
// clip of a real rider showing the physics (docs/VIDEO-SPACES.md). Data only.
//
// Every Physics unit has at least one space (scripts/check-site.mjs checks it).
// A unit with a lab has its spaces in the lab; a unit without one has a space on
// each of its topic pages, until its lab is built.
//
// { id,      permanent: the uploaded video is stored under it
//   unit,    the unit's slug in content/classes/physics.mjs
//   lab, route, after?   the lab, its page, and the id of the card the space follows
//                        (no `after`: right below the page's heading)
//   topic,   or a topic id, for a space on a topic page
//   title,   shown above the video
//   watch,   for students: what to look for. It must hold for any good clip of the subject.
//   film }   for the owner only, shown while the space is empty or being changed

const lab = (unit, id, list) => list.map(([route, n, after, title, watch, film]) =>
  ({ id: `${id}.${route}.${n}`, unit, lab: id, route, after, title, watch, film }));
const topics = (unit, list) => list.map(([slug, title, watch, film]) =>
  ({ id: `phys1.${slug}`, unit, topic: `phys1.${slug}`, title, watch, film }));

export const SPACES = [
  ...lab('measuring-the-mountain', 'intro-to-physics', [
    ['what-is-physics', 1, null, 'Physics on one stretch of trail', 'Pick one moment. What is moving, what is turning, and what is being squashed or stretched?', 'A rider on a short, varied stretch of trail: a turn, a bump and some braking.'],
    ['four-ideas', 1, null, 'Energy changing form', 'Where is the rider fastest? Where are they highest? What changed in between?', 'A rider rolling into a dip and back up the other side without pedaling.'],
    ['investigating', 1, null, 'Change one thing at a time', 'What is different between the two runs, and what stayed the same?', 'The same rider on the same short section twice, with one thing changed, such as the starting height.']
  ]),
  ...lab('kinematics', 'frame-by-frame', [
    ['frames', 1, 'fbf-m-1', 'Counting time with a clip', 'Pick a spot on the ground. How long does the bike take to pass it, from the front axle to the rear axle?', 'Side on, camera still on a tripod: a rider rolling past at a steady speed. High frame rate if you have it.'],
    ['frames', 2, 'fbf-m-2', 'Steady speed between two markers', 'Does the bike cover equal distances in equal times? How can you tell?', 'Side on: a rider coasting past two cones a measured distance apart on flat ground.'],
    ['frames', 3, 'fbf-m-3', 'Speeding up, then slowing down', 'When is the rider speeding up, and when are they slowing down? Which way does the acceleration point each time?', 'Side on: a rider rolling down a short slope, then braking to a stop on the flat.'],
    ['graphs', 1, 'fbf-g-1', 'A ride you can graph', 'If you drew this rider’s position against time, where would the line be steepest?', 'Side on: a rider who starts slowly, speeds up, then holds a steady speed.'],
    ['graphs', 2, 'fbf-g-2', 'Stop, wait, go', 'What would the velocity graph show while the rider is stopped? What would the position graph show?', 'Side on: a rider who rolls in, holds a track stand for a moment, then rides on.'],
    ['graphs', 3, 'fbf-g-3', 'Match the motion', 'Sketch a velocity–time graph of this ride. What does the area under it stand for?', 'One continuous shot of a rider speeding up, coasting and braking.'],
    ['brakes', 1, 'fbf-c-1', 'A hard stop', 'Where do the brakes go on, and where does the bike stop? Is the rider losing speed the whole way between?', 'Side on: a controlled hard stop from a steady speed, with a cone where the braking starts.'],
    ['brakes', 2, 'fbf-c-2', 'Slow stop, fast stop', 'How do the two stopping distances compare? Is double the speed just double the distance?', 'The same rider braking from the same cone twice: once slowly, once at about twice the speed.'],
    ['brakes', 3, 'fbf-c-3', 'Falling', 'Does the object fall the same distance in each tenth of a second, or more and more?', 'A glove or a ball dropped beside the bike, side on, with something of known height in the shot.'],
    ['vectors', 1, 'fbf-v-1', 'Two directions at once', 'How fast is the rider going forward? How fast are they going down? Which is larger?', 'Side on: a rider rolling down a steep ramp or roll-in.'],
    ['vectors', 2, 'fbf-v-2', 'Where the velocity points', 'Freeze the clip at the lip. Which way does the velocity arrow point?', 'Side on, close up: a bike leaving the lip of a jump.'],
    ['vectors', 3, 'fbf-v-3', 'Same speed, new direction', 'The direction changes in the turn. Has the velocity changed, even if the speed hasn’t?', 'From above or from the side of a berm: a rider carrying speed through the turn.'],
    ['air', 1, 'fbf-p-1', 'Across and up, separately', 'Watch only the forward motion, then only the up-and-down motion. Which one changes while the rider is in the air?', 'Side on, camera still: a whole jump, from takeoff to landing, with the full arc in the shot.'],
    ['air', 2, 'fbf-p-2', 'The arc in slow motion', 'Where is the bike moving slowest? Is it ever completely still?', 'Side on, in slow motion: a jump with space around the rider at the top of the arc.'],
    ['air', 3, 'fbf-p-3', 'Meeting the landing', 'How closely does the bike’s direction match the slope where it lands?', 'Side on, at the landing: a rider touching down on the downslope.'],
    ['engineer', 1, 'fbf-e-1', 'A full run, start to stop', 'Split the run into stages. In which ones is the acceleration constant, or close to it?', 'One continuous shot of a full run: roll-in, jump, landing and braking to a stop.']
  ]),
  // Landing Zone (Mathlete Ski): the first spaces in a Ski lab. The owner films their own skiers, in ordinary riding they already do.
  ...lab('kinematics', 'landing-zone', [
    ['trap', 1, 'lzn-t-1', 'Average over a short stretch', 'Pick two marks on the snow. How long does the skier take between them?', 'Side on, camera still: a skier gliding past two marks a measured distance apart.'],
    ['graphs', 1, 'lzn-g-1', 'A lap you can graph', 'Where is the skier speeding up, steady and slowing down?', 'One continuous side-on shot of a skier on a gentle run-out from glide to stop.'],
    ['inrun', 1, 'lzn-c-1', 'Speeding up, then slowing down', 'Where does the speed grow, and where does it shrink?', 'Side on: a skier on an inrun, then slowing to a stop on the flat.'],
    ['arrows', 1, 'lzn-v-1', 'Where the velocity points', 'Freeze at the lip. Which way does the velocity arrow point?', 'Side on, close up: a skier leaving the lip of a small jump.'],
    ['zones', 1, 'lzn-z-1', 'Across and up, separately', 'Watch only the forward motion, then only the up-and-down. Which changes in the air?', 'Side on, camera still: a whole small jump from takeoff to landing, full arc in frame.'],
    ['challenge', 1, 'lzn-e-1', 'One run, start to stop', 'Split the run into stages. Where is the acceleration constant, or close to it?', 'One continuous shot: start, inrun, jump, landing and run-out stop.']
  ]),
  ...lab('forces-and-newtons-laws', 'newtons-laws', [
    ['forces', 1, null, 'Pushes and pulls on a rider', 'Name everything that touches the bike and rider. What else pulls on them without touching?', 'A rider rolling, braking and turning in one shot.'],
    ['second-law', 1, null, 'Same rider, harder push', 'Which start has the greater acceleration? What did the rider change?', 'Side on: two starts from the same line, one gentle and one at full effort.'],
    ['third-law', 1, null, 'The tire pushes the ground', 'Which way does the tire push the dirt? Which way does the dirt push the tire?', 'Close up on the rear tire while a rider pedals hard from a stop in loose dirt.'],
    ['fbd', 1, null, 'Draw the forces', 'Pause anywhere. Which forces act on the rider and bike at that moment, and which way does each one point?', 'Side on: a rider coasting down a steady slope.']
  ]),
  ...lab('work-energy-and-power', 'speed-without-pedals', [
    ['work', 1, 'swp-wk-1', 'Pushing through a roller', 'When do the rider’s arms and legs push, and which way is the bike moving at that moment?', 'Side on: a rider pumping a single roller.'],
    ['energy', 1, 'swp-en-1', 'High and slow, low and fast', 'Where is the bike fastest, and where is it slowest? What is different about those places?', 'Side on: a rider rolling over two or three rollers without pedaling.'],
    ['ledger', 1, 'swp-co-1', 'Coasting and pumping', 'Which run keeps its speed longer? Where could its extra energy come from?', 'The same line twice: first coasting with still arms and legs, then pumping.'],
    ['climb', 1, 'swp-cl-1', 'Same hill, different times', 'The rider climbs the same height both times. Which climb takes more power?', 'The same short climb twice: once easy, once fast.']
  ]),
  ...lab('momentum-and-collisions', 'two-bodies', [
    ['momentum', 1, 'twb-mo-1', 'Hard to stop', 'What makes a moving rider harder to stop: more mass, more speed, or both?', 'Two riders, or one rider at two speeds, braking from the same cone.'],
    ['landing', 1, 'twb-im-1', 'Soft landing, stiff landing', 'How far do the rider’s arms and legs bend while landing? Does bending make the landing take longer?', 'Side on, in slow motion: a rider absorbing the landing of a small drop.'],
    ['pull', 1, 'twb-co-1', 'One pushes, both move', 'Who moves, and which way? Compare how fast each one goes.', 'Two riders standing on their bikes on flat ground, gently pushing off from each other’s hands.'],
    ['box', 1, 'twb-cm-1', 'Hop over it', 'Do the rider’s body and the bike rise by the same amount? Which one moves first?', 'Side on: a bunny hop over a low, soft box.']
  ]),
  ...lab('circular-motion-and-gravitation', 'speed-by-design', [
    ['circle', 1, 'sbd-uc-1', 'A turn is part of a circle', 'Imagine the whole circle that this turn belongs to. Where is its center?', 'From above if you can (a drone or a bank): a rider in a smooth, round turn.'],
    ['grip', 1, 'sbd-ft-1', 'Grip in a flat turn', 'What is pushing the bike toward the inside of the turn?', 'Low and close: the tires in a flat turn with no berm.'],
    ['berm', 1, 'sbd-bk-1', 'What the berm adds', 'Which way does the berm’s surface face? Which way does it push the tires?', 'A rider carrying speed through a built berm, filmed from the outside of the turn.'],
    ['crest', 1, 'sbd-cr-1', 'Light over the top', 'Where does the rider look lightest? Do the tires stay on the ground?', 'Side on: a rider going over a rounded crest at two different speeds.'],
    ['mars', 1, 'sbd-gv-1', 'How gravity shapes a jump', 'On Mars, gravity is weaker. How would this jump look different there?', 'Side on, camera still: one clean jump with the full arc in the shot.']
  ]),
  ...lab('rotation-and-torque', 'assist-mode', [
    ['spin', 1, 'asm-sr-1', 'Wheels and cranks turning', 'Count the turns of the crank and of the wheel. Which turns more times?', 'Close up, side on: the rear wheel and cranks of a bike being pedaled, with bright tape on one spoke and one crank arm.'],
    ['torque', 1, 'asm-ct-1', 'Where the pedal push counts', 'At which crank position does a downward push turn the crank most? Where does it hardly turn it at all?', 'Close up, side on: feet and cranks during a slow, hard pedal stroke.'],
    ['loop', 1, 'asm-tl-1', 'Changing gear on a climb', 'After the shift, do the feet turn faster or slower? Does each push look easier or harder?', 'Side on: a rider shifting to an easier gear on a climb.'],
    ['balance', 1, 'asm-tp-1', 'Front wheel, back wheel', 'Where is the rider’s body when the front wheel starts to lift? Where is it when the wheel stays down?', 'Side on: a rider on a steep climb, sitting forward and then sitting back.'],
    ['inertia', 1, 'asm-sm-1', 'Slow to start, slow to stop', 'Does the wheel start at once, or build up speed? What would make it harder to spin up?', 'Close up: a wheel in a stand being spun up by hand, then left to slow down.']
  ]),
  // Spin Theory (Mathlete Ski, spec B10): one per lesson.
  ...lab('rotation-and-torque', 'spin-theory', [
    ['spin', 1, 'spt-sc-1', 'Counting a spin', 'From takeoff to landing, how many times does the skier face the camera? About how long are they in the air?', 'From the side or behind, camera still: a freestyle skier’s spin off a park jump, filmed with the rider’s permission.'],
    ['torque', 1, 'spt-pp-1', 'A pole push', 'When the pole is upright, does the push swing it? When it leans, which way does it swing?', 'Close up, side on: a skier pushing along on flat snow with their poles.'],
    ['drive', 1, 'spt-ld-1', 'A bullwheel turning', 'Count the bullwheel’s turns in 30 seconds. How far does the rope move in one turn?', 'From a public area only: a chairlift’s bullwheel turning, with the rope in the shot.'],
    ['balance', 1, 'spt-bl-1', 'Standing still on skis', 'Where is the skier’s body above their skis? Does anything move while they stand?', 'Side on: a skier standing still on flat snow, then shifting their weight forward and back.'],
    ['inertia', 1, 'spt-in-1', 'Arms in, arms out', 'When do the arms come in? Does the spin speed up or slow down?', 'From above or side on: a person spinning on a swivel chair or a spin board, pulling their arms in and out.']
  ]),
  // Float (Mathlete Ski, spec B4): one per lesson.
  ...lab('fluids-and-hydraulics', 'float', [
    ['air', 1, 'flt-ai-1', 'Boots and skis in soft snow', 'How deep do the boots sink compared with the skis, under the same person?', 'Standing still on soft snow beside a groomed run: a skier steps out of their skis, then back in. Filmed close and low, in a safe, open spot.'],
    ['blade', 1, 'flt-bl-1', 'A blade going up', 'Which moves further: the cylinder rod or the edge of the blade?', 'A parked snowcat raising and lowering its blade, filmed by or with the grooming crew from a safe distance, engine running only as the crew directs.'],
    ['line', 1, 'flt-ln-1', 'Snowmaking on the mountain', 'Where on this slope would the water in the line be at the highest pressure?', 'Snow guns running up a slope, filmed from a chairlift or a public area, never near a gun or hydrant.'],
    ['squeeze', 1, 'flt-sq-1', 'Skis in deep snow', 'Watch the skis as the skier slows to a stop. What happens to how deep they sit?', 'A skier in deep snow, side on, gliding slowly to a stop on gentle terrain inside the resort boundary.']
  ]),
  ...lab('fluids-and-hydraulics', 'glacier-to-valley', [
    ['gate', 1, 'gtv-sg-1', 'The tire meets the ground', 'How does the patch touching the ground change when the rider’s weight is on it?', 'Very close up: a tire on hard ground as the rider sits down on the bike.'],
    ['squeeze', 1, 'gtv-sq-1', 'One finger stops a bike', 'How far does the lever move? How far do the pads move?', 'Close up on the lever and the caliper while the brake is squeezed slowly.'],
    ['lift', 1, 'gtv-lf-1', 'Up the mountain', 'What happens to the air around the bike as it rides higher?', 'Riders and bikes going up a chairlift or a gondola.'],
    ['fork', 1, 'gtv-fk-1', 'The fork at work', 'Does the fork move faster going in or coming back out?', 'Close up, in slow motion: a fork working through a few bumps.']
  ]),
  ...lab('thermal-physics', 'hot-rotor', [
    ['readout', 1, 'hr-rd-1', 'Taking the brake’s temperature', 'When is the rotor hottest: before, during or just after the braking?', 'An infrared thermometer or a thermal camera reading a rotor before and after a stop. Nobody should touch a hot rotor.'],
    ['stop', 1, 'hr-sp-1', 'Where the speed goes', 'The bike had kinetic energy before the stop. Where is that energy now?', 'Close up on the front rotor during one hard stop.'],
    ['cool', 1, 'hr-ht-1', 'Air over the rotor', 'What carries heat away from the rotor once the brakes are off?', 'A rider letting the brakes go and rolling along after a steep section, with the rotor in view.'],
    ['cold', 1, 'hr-gl-1', 'A cold morning check', 'Why might a tire that felt firm yesterday read a lower pressure this morning?', 'A pressure gauge on a tire or fork on a cold morning, and again later in the warm.'],
    ['oneway', 1, 'hr-en-1', 'Play it backward', 'Imagine this clip running backward. What would look impossible?', 'A rider skidding or braking to a stop in dry dirt, with dust in the air.']
  ]),
  ...lab('oscillations-waves-and-sound', 'good-vibrations', [
    ['bounce', 1, 'gv-bn-1', 'Bouncing on the suspension', 'Does each bounce take about the same time, even as the bounces get smaller?', 'Side on: a rider bouncing the bike in place, then letting it settle.'],
    ['bumps', 1, 'gv-bm-1', 'Bumps at different speeds', 'At which speed does the bike shake most? Is it the fastest one?', 'The same row of evenly spaced bumps ridden at two or three speeds.'],
    ['spokes', 1, 'gv-sw-1', 'Plucking a spoke', 'Do all the spokes make the same note? What could make one sound higher?', 'Close up, with clear sound: spokes being plucked one at a time.'],
    ['buzz', 1, 'gv-fh-1', 'The sound of a freehub', 'What happens to the pitch of the buzz as the wheel slows down?', 'With clear sound and little wind: a rider coasting past, or a wheel slowing in a stand.']
  ]),
  ...topics('electricity-and-magnetism', [
    ['electric-charge-and-field', 'The battery goes in', 'What does the battery store, and what does its voltage tell you?', 'A rider fitting an e-MTB battery and switching the bike on.'],
    ['ohms-law', 'Current does the work', 'Which parts of the bike need current to work?', 'The display of an e-MTB changing as the rider starts pedaling.'],
    ['circuits', 'One battery, many parts', 'If the light is switched off, does the motor still run? What does that tell you about how they’re connected?', 'An e-MTB with its light and display on, the light being switched off and on.'],
    ['electrical-power', 'Power on a climb', 'Which run needs more power from the battery? How can you tell from the display?', 'The same climb in a low assist mode and a high one, with the display in view.'],
    ['magnetism-and-induction', 'The motor takes over', 'When does the motor start helping? What has to happen first?', 'Close up on the cranks and motor as a rider starts on a climb.'],
    ['electromagnetic-waves', 'Signals without wires', 'What is sending a signal here, and what is receiving it?', 'A rider pairing a sensor or a phone with a bike computer, or riding at dusk with lights on.']
  ]),
  ...topics('engineering-and-design', [
    ['experimental-design', 'A fair test on the trail', 'What was changed between the runs? What was kept the same, and why?', 'Repeated runs of one short section, testing one change such as tire pressure.'],
    ['models-and-limits', 'What the model leaves out', 'What is in this clip that a simple model would ignore? Find three things.', 'A rider on rough, real ground: wind, flex, body movement and loose dirt.'],
    ['engineering-design', 'Test, change, test again', 'What problem is being solved? What changed between the first try and the last?', 'A rider or mechanic adjusting a setup, testing it and adjusting again.'],
    ['capstone', 'A problem worth solving', 'What makes this section hard to ride? Which units of this course could help explain it?', 'A rider on a section of trail or a feature that gives riders trouble.']
  ])
];

export const spacesFor = (labId, route) => SPACES.filter(s => s.lab === labId && s.route === route);
export const spaceById = id => SPACES.find(s => s.id === id) || null;
