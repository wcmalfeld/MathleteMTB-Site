// Trailhead Count: the one model every lesson, interactive and question uses
// (spec A5). The Switchgrass Trail Association, the Ledger Loop, its North
// Gate and Mill Creek trailheads, Ines Calloway, the skills fair, the
// technician's note and every number are fictional, in the range the real
// trail studies of the research brief report (F1–F13). The 73 days of the
// season around the log are generated once from a fixed seed, so every
// student sees the same season. Every summary is computed here with the
// kit's statistics engine (lesson-kit/stats.js); nothing is typed in twice.
// Pure; no DOM.

import * as K from '../../lesson-kit/stats.js';
export { K };

// ---------------------------------------------------------------- disclaimers (spec A4, B6), word for word
export const FICTION_NOTE = 'This trail association and its data are fictional. The numbers are in the range real trail studies report.';
export const PASSES_NOTE = 'A trail counter counts passes, not people. Real programs also check each counter against counts made in person.';
export const REPORT_NOTE = 'A classroom report, not advice on managing a real trail.';
export const DISCLAIMERS = [FICTION_NOTE, PASSES_NOTE, REPORT_NOTE];
export const FAULT_NOTE = 'The hour-by-hour pattern of this fault is invented for the lesson.';
export const SEASON_NOTE = 'Day 74 is left out of this graph. You’ll decide about it in Lesson 5.';
export const QUARTILE_NOTE = 'Q1 and Q3 here are the medians of each half (leaving out the middle value when the count is odd). Other software may use another rule and give slightly different quartiles.';

export const STORY = { org: 'Switchgrass Trail Association', trail: 'Ledger Loop', site: 'North Gate', other: 'Mill Creek', manager: 'Ines Calloway', brief: 'Trail Use Brief', final: 'Trail Data Analyst' };

// ---------------------------------------------------------------- the log: 28 days at North Gate, Monday to Sunday (A5)
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const DAY3 = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const WEEKS = [[92, 101, 98, 110, 117, 196, 171], [87, 94, 41, 84, 113, 214, 162], [78, 96, 104, 106, 121, 486, 238], [91, 412, 102, 99, 108, 185, 148]];
export const TEMPS = [[74, 76, 79, 81, 82, 84, 83], [78, 75, 61, 68, 73, 80, 82], [77, 79, 80, 78, 81, 83, 85], [82, 80, 77, 76, 79, 81, 74]];
const SKY = ['DDDDDDD', 'DSHSDDD', 'SDDDDDD', 'DDDDDDS'], SKY_WORD = { D: 'dry', S: 'showers', H: 'heavy rain' };
export const SITE_CODE = 2, OTHER_CODE = 1;
// One row per day: { n, week, day, weekend, temp, weather, passes, code }
export const LOG_ROWS = WEEKS.flatMap((w, i) => w.map((passes, d) => ({ n: i * 7 + d + 1, week: i + 1, day: DAYS[d], day3: DAY3[d], weekend: d >= 5, temp: TEMPS[i][d], weather: SKY_WORD[SKY[i][d]], passes, code: SITE_CODE })));
export const LOG = LOG_ROWS.map(r => r.passes);
export const WD = LOG_ROWS.filter(r => !r.weekend).map(r => r.passes), WE = LOG_ROWS.filter(r => r.weekend).map(r => r.passes);
export const WEB = WEEKS[3][1], EVENT = WEEKS[2][5], RAIN = WEEKS[1][2];
export const WEB_ROW = LOG_ROWS.find(r => r.passes === WEB), EVENT_ROW = LOG_ROWS.find(r => r.passes === EVENT), RAIN_ROW = LOG_ROWS.find(r => r.passes === RAIN);
export const without = (a, v) => { const i = a.indexOf(v); return i < 0 ? a.slice() : [...a.slice(0, i), ...a.slice(i + 1)]; };
export const WDC = without(WD, WEB);
export const weekdays = w => WEEKS[w - 1].slice(0, 5);

// ---------------------------------------------------------------- the season: 101 days, Saturday to Monday; days 52–79 are the log (A5)
export const LOG_START = 52, SEASON_DAYS = 101;
const rnd = K.seeded(21), z = () => rnd() + rnd() + rnd() + rnd() + rnd() + rnd() - 3;
export const isWeekday = d => (d + 4) % 7 < 5;      // day 1 is a Saturday
export const SEASON = Array.from({ length: SEASON_DAYS }, (_, i) => { const d = i + 1; if (d >= LOG_START && d < LOG_START + LOG.length) return LOG[d - LOG_START]; const weekday = isWeekday(d), v = z(); return Math.round(weekday ? 97 + 24 * v : 190 + 44 * v); });
export const WEB_DAY = LOG_START + LOG.indexOf(WEB);                         // day 74
export const SEASON_ROWS = SEASON.map((passes, i) => ({ day: i + 1, passes, weekend: !isWeekday(i + 1) }));
export const SEASONC = SEASON.filter((_, i) => i + 1 !== WEB_DAY);           // the 100 days the graphs show
export const SEASONC_WD = SEASON_ROWS.filter(r => r.day !== WEB_DAY && !r.weekend).map(r => r.passes), SEASONC_WE = SEASON_ROWS.filter(r => r.day !== WEB_DAY && r.weekend).map(r => r.passes);
export const SEASON_CUM = K.cumulative(SEASONC, 0, 500, 50);

// ---------------------------------------------------------------- hourly logs, midnight to 11 pm (A5)
export const HOURS = {
  typical: [0, 0, 0, 0, 0, 1, 3, 5, 4, 4, 5, 5, 6, 5, 5, 7, 10, 16, 13, 8, 4, 1, 0, 0],
  event: [0, 0, 0, 0, 0, 1, 6, 22, 58, 64, 52, 50, 56, 48, 40, 34, 24, 16, 9, 5, 1, 0, 0, 0],
  web: [18, 23, 0, 31, 17, 9, 12, 14, 11, 8, 15, 22, 9, 13, 19, 21, 16, 27, 20, 14, 24, 29, 8, 32],
  rain: [0, 0, 0, 0, 0, 0, 1, 3, 2, 1, 0, 0, 1, 2, 3, 4, 6, 8, 6, 3, 1, 0, 0, 0]
};
export const night = h => K.sum([...h.slice(20), ...h.slice(0, 5)]);         // 8 pm to 5 am
export const pct = (a, t) => 100 * a / t;
export const TYPICAL_ROW = LOG_ROWS.find(r => r.week === 4 && r.day === 'Wednesday');

// The evidence board's flagged days, with what a volunteer can look up for each (A6 Lesson 5).
export const CASES = [
  { id: 'web', row: WEB_ROW, hours: HOURS.web, calendar: 'Nothing on the calendar.', note: 'Technician, Wednesday morning: “Spider web across the sensor, cleaned.”', truth: 'remove' },
  { id: 'event', row: EVENT_ROW, hours: HOURS.event, calendar: 'Skills fair at North Gate, 9 am to 2 pm.', note: 'No visit from the technician that week.', truth: 'keep' },
  { id: 'rain', row: RAIN_ROW, hours: HOURS.rain, calendar: 'Nothing on the calendar.', note: 'No visit from the technician that week. The counter’s next download was normal.', truth: 'keep' }
];

// ---------------------------------------------------------------- the two surveys: main activity, one answer each (A5)
export const KINDS = ['Mountain biking', 'Hiking or walking', 'Dog walking', 'Running', 'Other'];
export const NORTH = [122, 48, 18, 8, 4], CREEK = [28, 30, 16, 4, 2];
export const N_TOTAL = K.sum(NORTH), C_TOTAL = K.sum(CREEK);

// ---------------------------------------------------------------- the counter bench (B3): passes and people
export const counter = (outBack, once, pairs) => ({ passes: 2 * outBack + once + pairs, people: outBack + once + 2 * pairs });
export const COUNTER_PRESETS = [[50, 0, 0], [20, 58, 2], [0, 100, 0]];
// The flyer bench (B3): bars of 80 and 100 passes, the axis starting at s.
export const FLYER = [80, 100], drawnRatio = s => (FLYER[1] - s) / (FLYER[0] - s), TRUE_RATIO = FLYER[1] / FLYER[0];

// ---------------------------------------------------------------- summaries (A5 table)
export const sd = K.sampleSd, popSd = a => Math.sqrt(K.sum(a.map(x => (x - K.mean(a)) ** 2)) / a.length);
export const ss = a => { const m = K.mean(a); return K.sum(a.map(x => (x - m) ** 2)); };
export function stats(a) { const s = K.summary(a); return { ...s, sd: sd(a), fences: K.fences(a), flagged: K.flagged(a), whiskers: K.whiskers(a) }; }
export const SUMMARIES = { all: stats(LOG), weekdays: stats(WD), weekdaysClean: stats(WDC), weekends: stats(WE), season: stats(SEASONC) };

// The student's decisions on the evidence board: { web: 'keep' | 'remove', … }. Days removed leave every list.
export function applyDecisions(list, dec, rows = LOG_ROWS) {
  const gone = CASES.filter(c => dec && dec[c.id] === 'remove').map(c => c.row.n);
  return rows.filter(r => list(r) && !gone.includes(r.n)).map(r => r.passes);
}

// ---------------------------------------------------------------- what's real (A4, from the brief)
export const FACTS = {
  study: 'The Duluth Traverse in Minnesota is a mountain biking system of more than 100 miles. In summer 2021 it was studied with automated counters at eight places and 278 visitor surveys (F1).',
  traffic: 'Its summer daily traffic ran from about 86 to about 265 (F2). Weekends were 1.8 to 2.9 times as busy as weekdays (F3), and weekday use peaked between 5 and 6 pm (F4).',
  visits: 'The study warns that counts aren’t visits: one person can be counted once, twice or more (F6). One of its counters broke down and lost 33 days of data (F7).',
  spiders: 'Minnesota’s transportation department reported that spiders building webs in a bike counter made it report false numbers (F8).',
  flags: 'Researchers at Portland State University built checks that flag unusual counts, to be reviewed by whoever knows the data best (F9). They planned thresholds based on the median and interquartile range (F10).',
  undercount: 'One city’s trail counter logged nearly 6,000 visitors on July 4, when at least 12,000 were estimated to be there (F11).',
  census: 'Connecticut’s statewide trail census removes data corrupted by things like insects and moisture. Two people side by side may count as one (F12).',
  calibrate: 'Every infrared counter needs checking against people counted in person (F13).'
};
export const CAREERS = 'Careers: a park visitor researcher (Three Rivers Park District) uses counts and surveys to improve parks, and statisticians (O*NET 15-2041.00) collect, organize, interpret and summarize numerical data (O*NET’s words).';
export const REFS = [
  ['Duluth Traverse 2021 Summer Visitor Profile, Parks & Trails Council of Minnesota (F1–F7)', 'https://duluthmn.gov/media/13011/duluth-traverse-visitor-profile-2021.pdf'],
  ['Quality Counts, Project Brief 1026, NITC at Portland State University (F8–F10)', 'https://ppms.trec.pdx.edu/media/project_files/1026_Project_Brief_-_Bike_Ped_Count_Data_Quality_XMlfpGN.pdf'],
  ['2025 Trail Use Counter Annual Report, City of Sammamish (F11)', 'https://www.sammamish.us/media/rvtozeeq/2025-trail-use-counter-annual-summary.pdf'],
  ['Understanding the Count Data, Connecticut Trail Census (F12)', 'https://cttrails.uconn.edu/ct_trail_census/dashboard/count-data/'],
  ['BLM Technical Note 462 (F13)', 'https://www.blm.gov/sites/default/files/docs/2025-01/Library_BLMTechnicalNote462.pdf'],
  ['Improving parks through data, Three Rivers Park District (careers)', 'https://www.threeriversparks.org/blog/improving-parks-through-data-my-experience-researcher-parks'],
  ['O*NET 15-2041.00, Statisticians (careers)', 'https://www.onetonline.org/link/summary/15-2041.00']
];
export const STANDARDS_NOTE = 'Common Core S.ID.1–3; AP Statistics objectives are used as a depth benchmark only. This lab isn’t an AP course and isn’t endorsed by College Board.';
