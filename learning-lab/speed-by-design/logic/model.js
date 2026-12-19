// Speed by Design: the model (spec A5). Wren Hollow State Park (fictional)
// plans a descending mountain-bike trail, the Corvid Line (fictional), from
// published guidance: switchbacks of radius 8 ft (F3), a wide turn inside the
// Forest Service's 4–6 m (F4), a switchberm insloped 6–9% (F6), a bike-park
// turn of 22 ft diameter (F6), grade reversals and rolling dips (F7, F8). The
// rider and bike are one 85 kg point mass (brief A3) on a circle of the
// feature's radius at a steady speed; grip is one friction coefficient, 0.6, a
// model value (A2); an inslope is a bank angle tan⁻¹(grade), and the berm's
// 35° is a model value (A4); crests and dips are circular arcs of model radii
// (A5); speeds are model values (A6); the wheel rolls 2.326 m per turn (A7,
// F13); on Mars and the Moon only g changes (A8). g = 9.8 m/s² on Earth (the
// kit's kinematics.js), 3.73 on Mars and 1.62 on the Moon (the fact sheets,
// A1). Every number below is computed from the handful of given values with
// the kit's circular.js; nothing is typed in as an answer. Pure; no DOM.

import { G } from '../../lesson-kit/kinematics.js';
import { quantityText } from '../../lesson-kit/quantity.js';
import { centripetalAcc, period, frequency, angularVelocity, wheelFrequency, flatGripLimit, leanAngle, bankAngleOfGrade, matchedBank, designSpeed, bankForces, bankGripLimit,
  crestNormal, dipNormal, goLightSpeed, GRAV, gravityForce, surfaceGravity, inverseSquare } from '../../lesson-kit/circular.js';

export { G, centripetalAcc, period, frequency, angularVelocity, wheelFrequency, flatGripLimit, leanAngle, bankAngleOfGrade, matchedBank, designSpeed, bankForces, bankGripLimit,
  crestNormal, dipNormal, goLightSpeed, GRAV, gravityForce, surfaceGravity, inverseSquare };

// ---------------------------------------------------------------- the story (fictional; A4)
export const STORY = { park: 'Wren Hollow State Park', trail: 'the Corvid Line', Trail: 'The Corvid Line', lead: 'Teo Varga', first: 'Teo', report: 'Unit 6 Report' };
// The disclaimers (spec B6, word for word).
export const RIDE_NOTE = 'This lab works out what physics says about turns and dips. It isn’t advice on how fast to ride any corner. Real grip changes with dirt, weather and tires: never use a number here to pick a speed.';
export const GUIDE_NOTE = 'The turn radii and inslopes are published guidance quoted for their physics. This isn’t a guide to designing or building a trail.';
export const MODEL_NOTE = 'The grip value, berm angle, crest and dip radii and speeds are model values, not measurements.';
export const FICTION_NOTE = 'The park, its trail and its team are fictional; the guidance and planet data are real and credited.';
export const PLANET_NOTE = 'The Mars and Moon comparisons change only gravity. They’re a thought experiment.';
export const DISCLAIMERS = [RIDE_NOTE, GUIDE_NOTE, MODEL_NOTE, FICTION_NOTE, PLANET_NOTE];
// Stated beside every interactive (spec B3).
export const MODEL_LINE = 'One point mass · steady speed · μ is a model value · arcs are model shapes · g = 9.8 m/s² (Earth)';

// Real context (the brief's verified facts, F#; spec A4). The agencies, IMBA Canada, NASA and NIST are sources, never partners.
export const SPEED_FACT = 'California State Parks’ trails handbook: “an important element in mountain bike trail design is reducing the speed of cyclists”, with techniques that include “Increasing trail sinuosity” and “Avoiding flat ground” (F1). Where riders brake hard into a curve, the skids leave “a berm on the outside edge” (F2).';
export const RADIUS_FACT = 'The same handbook: “The minimum radius of a switchback is 8 feet and a climbing turn is 6 feet” (F3). The Forest Service’s trail notebook describes climbing turns of “a wider radius turn of 4 to 6 meters (13 to 20 feet)”, and switchbacks with “a smooth radius ranging from 1.5 to 3 meters (5 to 10 feet)” on a platform “no more than a 5-percent grade” (F4).';
export const INSLOPE_FACT = 'IMBA Canada’s switchberm is “slightly bermed (insloped 6%-9%)” with a turning diameter of 14–18 ft, and turns for one-way bike traffic “with higher speeds” have “a diameter of 22 feet or more” (F6). The Forest Service says off-highway-vehicle trails “often use insloped, or banked turns so that riders can keep up enough speed for control” (F5, about off-highway vehicles). IMBA Canada: “Insloped turns, usually called berms by mountain bikers, help riders carry momentum through corners”, “The faster a rider enters the corner, the taller, longer, and wider the berm should be”, and “A series of two or three insloped turns … work well to slow riders smoothly” (F10). On a concave inside turn, “the hillside helps keep the rider on the trail by providing a berm” (F11).';
export const DIP_FACT = 'The Forest Service’s grade reversal: “The grade of the trail is reversed for about 3 to 5 meters (10 to 15 feet), then ‘rolled’ back over to resume the descent” (F7). A rolling grade dip has “a long ramp about 4 1/2 meters (15 feet)” (F8). California asks for drain dips that “avoid abrupt grade changes” (F9; its reason is wear and erosion, and the rider physics here is this lab’s own model). IMBA Canada says ups and downs “help manage rider speed” (F11) and suggests “short uphill sections of about 20 to 100 feet” on downhill trails (F12).';
export const WHEEL_FACT = 'A 29er’s rim has a “622mm bead seat diameter”, and “29 inches is the overall diameter including the tire” (Michelin); a speed sensor’s chart gives 2,326 mm around for a 29 × 2.3 tire (Garmin) (F13).';
export const GRAVITY_FACT = 'G = 6.674 30 × 10⁻¹¹ m³ kg⁻¹ s⁻² (NIST, 2022 CODATA, F14). Earth: mass 5.9722 × 10²⁴ kg, mean radius 6371.000 km, mean surface gravity 9.820 m/s² (F15). The Moon: 0.07346 × 10²⁴ kg, 1737.4 km, 1.62 m/s² (F16). Mars: 0.64169 × 10²⁴ kg, 3389.5 km, 3.73 m/s², 0.380 of Earth’s gravity (F17).';
// Sources (spec A11) and the reference text (blueprint §2).
export const REFS = [
  ['F1–F3, F9: California State Parks, Trails Handbook, Chapter 6, “Mountain Bike Trail Design”', 'https://www.parks.ca.gov/pages/1324/files/Chapter%206%20-%20Mountain%20Bike%20Trail%20Design.FINAL.02.04.19.pdf'],
  ['F4, F5: USDA Forest Service, Trail Construction and Maintenance Notebook (0723-2806-MTDC), climbing turns and switchbacks', 'https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm07232806/page12.htm'],
  ['F7, F8: the same notebook, grade reversals and rolling grade dips', 'https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm07232806/page06.htm'],
  ['F6: IMBA Canada, “Advanced trail building: introducing the switchberm”', 'https://imbacanada.com/advanced-trail-building-introducing-the-switchberm/'],
  ['F10, F12: IMBA Canada, “Building Excellent Downhill Trails”', 'https://imbacanada.com/?p=74696'],
  ['F11: IMBA Canada, “Build Twists and Turns”', 'https://imbacanada.com/build-twists-and-turns/'],
  ['F13: Michelin, “Bike Tire Sizes explained”', 'https://www.michelinman.com/bicycle/bicycle-tips-and-advice/bike-tire-basics/bike-tire-sizes'],
  ['F13: Garmin Edge 830 Owner’s Manual, “Wheel Size and Circumference”', 'https://www8.garmin.com/manuals/webhelp/edge830/EN-US/GUID-DB0BC20A-DADF-41EB-A61C-14BEC158B43C.html'],
  ['F14: NIST, CODATA value: Newtonian constant of gravitation', 'https://physics.nist.gov/cgi-bin/cuu/Value?bg'],
  ['F15: NASA NSSDC, Earth Fact Sheet', 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html'],
  ['F16: NASA NSSDC, Moon Fact Sheet', 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html'],
  ['F17: NASA NSSDC, Mars Fact Sheet', 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html'],
  ['OpenStax College Physics 2e, Ch. 6: Uniform Circular Motion and Gravitation', 'https://openstax.org/books/college-physics-2e/pages/6-introduction-to-uniform-circular-motion-and-gravitation'],
  ['OpenStax §6.1 Rotation Angle and Angular Velocity', 'https://openstax.org/books/college-physics-2e/pages/6-1-rotation-angle-and-angular-velocity'],
  ['OpenStax §6.2 Centripetal Acceleration', 'https://openstax.org/books/college-physics-2e/pages/6-2-centripetal-acceleration'],
  ['OpenStax §6.3 Centripetal Force', 'https://openstax.org/books/college-physics-2e/pages/6-3-centripetal-force'],
  ['OpenStax §6.5 Newton’s Universal Law of Gravitation', 'https://openstax.org/books/college-physics-2e/pages/6-5-newtons-universal-law-of-gravitation']
];
export const CAREERS = [
  ['Civil engineers', '“Compute load and grade requirements, water flow rates, or material stress factors to determine design specifications.”', 'https://www.onetonline.org/link/summary/17-2051.00'],
  ['Landscape architects', 'plan and design land areas for projects such as “parks and other recreational facilities”.', 'https://www.onetonline.org/link/summary/17-1012.00'],
  ['Astronomers', '“Calculate orbits and determine sizes, shapes, brightness, and motions of different celestial bodies.”', 'https://www.onetonline.org/link/summary/19-2011.00']
];

// ---------------------------------------------------------------- the given values (A5)
export const MASS = 85;                                    // rider and bike, one point mass (A3)
export const WEIGHT = MASS * G;                            // 833 N
export const MU = 0.6, MU_WET = 0.3;                       // grip, model values (A2)
export const FT = 0.3048;
export const SWITCHBACK = { r: 2.4, name: 'Switchback 1' };            // 8 ft = 2.44 m (F3), inside F4's 1.5–3 m
export const WIDE = { r: 5.0, name: 'the wide turn' };                 // inside F4's 4–6 m
export const SWITCHBERM = { r: 2.4, grade: 9, name: 'the switchberm' }; // insloped 9% (F6)
export const BERM = { r: 3.4, deg: 35, name: 'the berm' };             // 22 ft diameter = 3.35 m radius (F6); 35° a model value (A4)
export const CREST = { r: 6.0 }, DIP = { r: 4.0 }, ABRUPT = { r: 2.0 };   // model arcs (A5)
export const V_TURN = 3.0, V_CREST = 4.0, V_FAST = 6.0, V_SLOW = 3.0;    // model speeds (A6)
export const WHEEL = { C: 2.326, v: 4.0 };                             // a 29 × 2.3 tire's rolling circumference (F13, A7)
// Planets (F14–F17): mass, volumetric mean radius, and the fact sheet's surface gravity; g for the speed limits (A1: Earth 9.8).
export const BODY = {
  Earth: { M: 5.9722e24, R: 6371.000e3, gNASA: 9.820, g: G, Mtext: '5.9722 × 10²⁴ kg', Rtext: '6.371 × 10⁶ m', F: 'F15' },
  Mars: { M: 0.64169e24, R: 3389.5e3, gNASA: 3.73, g: 3.73, Mtext: '6.4169 × 10²³ kg', Rtext: '3.3895 × 10⁶ m', F: 'F17' },
  Moon: { M: 0.07346e24, R: 1737.4e3, gNASA: 1.62, g: 1.62, Mtext: '7.346 × 10²² kg', Rtext: '1.7374 × 10⁶ m', F: 'F16' }
};
export const BODY_NAME = { Earth: 'Earth', Mars: 'Mars', Moon: 'the Moon' };
// The worked examples' own numbers (spec A6; different from every question's).
export const WORKED = { L1: { r: 4.0, v: 2.5 }, L2: { r: 3.0, mu: 0.5, v: 3.0 }, L3: { r: 4.0, deg: 30, v: 6.0 }, L4: { m: 70, r: 8.0, v: 5.0 } };

const RAD = Math.PI / 180;
export const deg = r => r / RAD;
export const sind = d => Math.sin(d * RAD), cosd = d => Math.cos(d * RAD), tand = d => Math.tan(d * RAD);
export const sig3 = x => Number(x.toPrecision(3));

// ---------------------------------------------------------------- the review's numbers (A5)
export const REVIEW = (() => {
  const t1 = { a: centripetalAcc(V_TURN, SWITCHBACK.r), T: period(V_TURN, SWITCHBACK.r), f: frequency(V_TURN, SWITCHBACK.r), w: angularVelocity(V_TURN, SWITCHBACK.r) };
  t1.F = MASS * t1.a; t1.lean = leanAngle(V_TURN, SWITCHBACK.r);
  const sbDeg = bankAngleOfGrade(SWITCHBERM.grade / 100);
  return {
    t1, wideA: centripetalAcc(V_TURN, WIDE.r), fmax: MU * WEIGHT,
    vmax: { t1: flatGripLimit(MU, SWITCHBACK.r), berm: flatGripLimit(MU, BERM.r), wide: flatGripLimit(MU, WIDE.r), wet: flatGripLimit(MU_WET, SWITCHBACK.r) },
    leanMax: deg(Math.atan(MU)),
    wheel: { f: wheelFrequency(WHEEL.v, WHEEL.C), r: WHEEL.C / (2 * Math.PI) },
    sb: { deg: sbDeg, design: designSpeed(SWITCHBERM.r, sbDeg), at3: bankForces(MASS, V_TURN, SWITCHBERM.r, sbDeg) },
    berm: { design: designSpeed(BERM.r, BERM.deg), Ndesign: WEIGHT / cosd(BERM.deg), fast: bankForces(MASS, V_FAST, BERM.r, BERM.deg), slow: bankForces(MASS, V_SLOW, BERM.r, BERM.deg), vmax: bankGripLimit(MU, BERM.r, BERM.deg), match4: matchedBank(V_CREST, BERM.r) },
    crest: { N: crestNormal(MASS, V_CREST, CREST.r), leave: goLightSpeed(CREST.r) }, dip: { N: dipNormal(MASS, V_CREST, DIP.r), twice: Math.sqrt(G * DIP.r) },
    abrupt: { leave: goLightSpeed(ABRUPT.r), N: crestNormal(MASS, V_CREST, ABRUPT.r) },
    g: Object.fromEntries(Object.entries(BODY).map(([k, b]) => [k, surfaceGravity(b.M, b.R)])),
    mars: { ratio: Math.sqrt(BODY.Mars.g / G), vmax: flatGripLimit(MU, SWITCHBACK.r, BODY.Mars.g), crest: goLightSpeed(CREST.r, BODY.Mars.g), weight: MASS * BODY.Mars.g }
  };
})();

// ---------------------------------------------------------------- values a prompt shows, rounded as the student sees them (A7: keys come from the value shown)
// Three significant figures, or whole newtons from 1000 up (the spec shows 1199 N and 1173 N).
const shown = x => (Math.abs(x) >= 1000 ? Math.round(x) : sig3(x));
export const SHOWN = {
  T: shown(REVIEW.t1.T), a: shown(REVIEW.t1.a), wheelF: shown(REVIEW.wheel.f), vmax: shown(REVIEW.vmax.t1), vmaxWide: shown(REVIEW.vmax.wide),
  fastF: shown(REVIEW.berm.fast.friction), fastN: shown(REVIEW.berm.fast.normal), crestN: shown(REVIEW.crest.N), dipN: shown(REVIEW.dip.N), W: shown(WEIGHT),
  sbTan: SWITCHBERM.grade / 100, bermDesign: shown(REVIEW.berm.design), sbDesign: shown(REVIEW.sb.design), fmax: shown(REVIEW.fmax), F1: shown(REVIEW.t1.F), vmaxBerm: shown(REVIEW.vmax.berm)
};

// ---------------------------------------------------------------- helpers
// “an 80 kg rider”, “an 8.0 m crest”, “a 75 kg rider”: the article a number takes when it’s read aloud (eight…, eleven, eighteen).
export const an = n => (/^8|^1[18](?![\d.])/.test(String(n).replace(/^[−-]/, '').trim()) ? 'an' : 'a');
export const An = n => an(n) === 'an' ? 'An' : 'A';
export const R = (x, d = 2) => { const v = Math.round(x * 10 ** d) / 10 ** d; return Object.is(v, -0) ? 0 : v; };
// Thousands from 10 000 up are grouped with a narrow no-break space, as students may type them.
const group = t => t.replace(/(^|[^\d.])(\d{5,})(?!\d)/g, (mm, a, d) => a + d.replace(/\B(?=(\d{3})+(?!\d))/g, ' '));
// A number as shown in prompts: exact to four decimals as it is, otherwise three significant figures; − for minus.
const sf3 = v => (Math.abs(v) >= 1000 ? String(Number(v.toPrecision(3))) : v.toPrecision(3));
export const N = x => { const v = Math.abs(x) < 1e-12 ? 0 : x, e = Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-6; return group((e ? String(Math.round(v * 1e4) / 1e4) : sf3(v)).replace('-', '−')); };
// One decimal always (3.0, 2.4), for given speeds and radii in prompts.
export const N1 = x => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(1).replace('-', '−');
export const N2 = x => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(2).replace('-', '−');
// Forces of 1000 N and more show to the whole newton (1017 N, 1085 N), as the spec prints them; everything else uses the kit's rule.
export const Q = (x, unit) => group(unit === 'N' && Math.abs(x) >= 1000 ? `${Math.round(x)} N` : quantityText(x, unit));
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
// A practice sheet: n → one row, stepping through the whole list (a step coprime with its length).
export const pick = (list, n, step = 7) => { let s = step; while (gcd(s, list.length) !== 1) s += 2; return list[((n * s) % list.length + list.length) % list.length]; };

// ---------------------------------------------------------------- practice spaces (spec A7, A10.1: the same rules)
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(+x.toFixed(4)); return r; };
export const P_UC = [];      // [v, r]                p-uc-acc: 117
for (const v of range(2.0, 6.0, 0.5)) for (const r of range(2.0, 8.0, 0.5)) P_UC.push([v, r]);
export const P_FT = [];      // [μ, r]                p-ft-vmax: 143
for (const mu of range(0.30, 0.80, 0.05)) for (const r of range(2.0, 8.0, 0.5)) P_FT.push([mu, r]);
export const P_BK = [];      // [r, θ]                p-bk-design: 49
for (const r of range(3.0, 6.0, 0.5)) for (const th of range(15, 45, 5)) P_BK.push([r, th]);
export const P_CR = [];      // [m, r, v], v² < 0.8gr  p-cr-crest: 294
for (const m of range(70, 95, 5)) for (const r of range(4, 10, 1)) for (const v of range(2.0, 5.0, 0.5)) if (v * v < 0.8 * G * r) P_CR.push([m, r, v]);
export const P_GV = [];      // [body, k]             p-gv-inv: 18
for (const b of ['Earth', 'Mars', 'Moon']) for (const k of [1.5, 2, 2.5, 3, 4, 5]) P_GV.push([b, k]);

// ---------------------------------------------------------------- the final's rounds (spec A7, A10)
export const ROUNDS = ['A', 'B', 'C', 'D'].map((id, i) => ({
  id,
  'f-uc-acc': [[4.0, 5.0], [5.0, 3.0], [3.0, 2.0], [6.0, 9.0]][i],
  'f-uc-omega': [[4.0, 5.0], [5.0, 3.0], [3.0, 2.0], [6.0, 9.0]][i],
  'f-uc-wheel': [[4.5], [5.0], [3.0], [6.0]][i],
  'f-ft-force': [[80, 4.0, 5.0], [90, 3.0, 3.0], [75, 5.0, 6.0], [85, 4.0, 4.0]][i],
  'f-ft-vmax': [[0.5, 5.0], [0.7, 3.0], [0.4, 6.0], [0.6, 4.0]][i],
  'f-ft-lean': [[4.5, 5.0], [5.0, 4.0], [3.0, 3.0], [6.0, 8.0]][i],
  'f-bk-angle': [[10], [8], [14], [6]][i],
  'f-bk-design': [[4.5, 30], [3.0, 40], [5.0, 30], [3.5, 40]][i],
  'f-bk-off': [[4.5, 30, 6.0], [3.0, 40, 3.0], [5.0, 30, 7.0], [3.5, 40, 3.5]][i],
  'f-cr-crest': [[80, 4.0, 8.0], [90, 5.0, 10], [75, 3.0, 5.0], [70, 4.0, 8.0]][i],
  'f-cr-dip': [[80, 4.5, 5.0], [90, 3.0, 4.0], [75, 5.0, 6.0], [70, 4.0, 4.0]][i],
  'f-cr-leave': [[7.0], [5.0], [10], [3.5]][i],
  'f-gv-force': [['Earth', 80], ['Mars', 90], ['Moon', 75], ['Earth', 95]][i],
  'f-gv-surface': [[0.6, 3.0, 'Mars'], [0.5, 4.0, 'Moon'], [0.7, 3.0, 'Mars'], [0.4, 5.0, 'Moon']][i],
  'f-gv-inv': [[5], [1.5], [2.5], [1.25]][i]
}));
