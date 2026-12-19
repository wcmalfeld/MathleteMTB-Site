// The weekly pilot report: how an organization's classes used Mathlete over a
// window of days. Pure functions only (no network), so scripts/test-pilot-report.mjs
// can check every number offline; scripts/admin.mjs fetches the rows and prints it.
//
// Totals only: no names, emails or usernames ever reach the report, so it can be
// shared with a school or kept in the strategy notes.

const DAY = 86400000;

// rows: { org, classes, classMembers, orgMembers, attempts, labState, sessions, assignments, labels }
//   classes       [{ id, name, course_id, archived_at }]
//   classMembers  [{ class_id, user_id, role }]
//   orgMembers    [{ user_id, role, status }]
//   attempts      [{ student_id, game_id, question_id, is_correct, attempt_number, hints_used, time_to_answer_ms, mistake_code, created_at }]
//   labState      [{ student_id, lab_id, state, updated_at }]
//   sessions      [{ student_id, game_id, last_activity_at, started_at }]
//   assignments   [{ class_id, created_at, closed_at, due_at }]
//   labels        [{ game_id, code, label }]
export function buildReport(rows, { now = new Date(), days = 7 } = {}) {
  const end = new Date(now), start = new Date(end.getTime() - days * DAY);
  const inWindow = t => { const d = new Date(t); return d >= start && d <= end; };

  const classes = rows.classes.filter(c => !c.archived_at);
  const classIds = new Set(classes.map(c => c.id));
  const students = new Set();
  const perClass = new Map(classes.map(c => [c.id, new Set()]));
  for (const m of rows.classMembers) {
    if (m.role !== 'student' || !classIds.has(m.class_id)) continue;
    students.add(m.user_id); perClass.get(m.class_id).add(m.user_id);
  }
  for (const m of rows.orgMembers) if (m.role === 'student' && m.status === 'active') students.add(m.user_id);
  const teachers = new Set(rows.classMembers.filter(m => m.role === 'teacher' && classIds.has(m.class_id)).map(m => m.user_id));
  for (const m of rows.orgMembers) if (['owner', 'admin', 'instructor'].includes(m.role) && m.status === 'active') teachers.add(m.user_id);

  const mine = r => students.has(r.student_id);
  const attempts = rows.attempts.filter(mine);
  const week = attempts.filter(a => inWindow(a.created_at));
  const labState = rows.labState.filter(mine);
  const sessions = rows.sessions.filter(mine);

  const active = new Set();
  for (const a of week) active.add(a.student_id);
  for (const l of labState) if (inWindow(l.updated_at)) active.add(l.student_id);
  for (const s of sessions) if (inWindow(s.last_activity_at || s.started_at)) active.add(s.student_id);
  const everActive = new Set([...attempts.map(a => a.student_id), ...labState.map(l => l.student_id), ...sessions.map(s => s.student_id)]);

  const first = week.filter(a => a.attempt_number === 1);
  const firstRight = first.filter(a => a.is_correct).length;
  const times = week.map(a => a.time_to_answer_ms).filter(t => Number.isFinite(t) && t > 0).sort((x, y) => x - y);
  const hints = week.reduce((s, a) => s + (a.hints_used || 0), 0);

  // Labs: started = any saved state; finished = completedAt; certified = data.certified is an object.
  const labs = new Map();
  for (const l of labState) {
    const v = labs.get(l.lab_id) || { lab: l.lab_id, started: 0, finished: 0, certified: 0, finishedThisWeek: 0 };
    v.started++;
    const done = l.state && typeof l.state.completedAt === 'string' && l.state.completedAt ? l.state.completedAt : null;
    if (done) { v.finished++; if (inWindow(done)) v.finishedThisWeek++; }
    if (l.state && l.state.data && l.state.data.certified && typeof l.state.data.certified === 'object') v.certified++;
    labs.set(l.lab_id, v);
  }

  // Most missed, on first tries this window, at least 3 first tries so one slip doesn't top the list.
  const byQ = new Map();
  for (const a of first) {
    const k = a.game_id + ' · ' + a.question_id;
    const v = byQ.get(k) || { question: k, tries: 0, wrong: 0 };
    v.tries++; if (!a.is_correct) v.wrong++;
    byQ.set(k, v);
  }
  const missed = [...byQ.values()].filter(v => v.tries >= 3 && v.wrong > 0)
    .sort((x, y) => y.wrong / y.tries - x.wrong / x.tries || y.tries - x.tries || x.question.localeCompare(y.question)).slice(0, 5);

  const labelOf = new Map(rows.labels.map(l => [l.game_id + '|' + l.code, l.label]));
  const byCode = new Map();
  for (const a of week) {
    if (a.is_correct || !a.mistake_code) continue;
    const k = a.game_id + '|' + a.mistake_code;
    byCode.set(k, (byCode.get(k) || 0) + 1);
  }
  const mistakes = [...byCode.entries()].sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0])).slice(0, 5)
    .map(([k, n]) => ({ lab: k.split('|')[0], code: k.split('|')[1], label: labelOf.get(k) || k.split('|')[1], count: n }));

  const asg = rows.assignments.filter(a => classIds.has(a.class_id));
  return {
    org: rows.org.name, start, end, days,
    classes: classes.map(c => ({ name: c.name, course: c.course_id || 'any course', students: perClass.get(c.id).size })),
    teachers: teachers.size,
    students: students.size,
    active: active.size,
    everActive: everActive.size,
    answers: week.length,
    answersAllTime: attempts.length,
    firstTries: first.length,
    firstRight,
    hintsPer10: week.length ? Math.round(hints / week.length * 100) / 10 : 0,
    medianSeconds: times.length ? Math.round((times.length % 2 ? times[(times.length - 1) / 2] : (times[times.length / 2 - 1] + times[times.length / 2]) / 2) / 1000) : null,
    labs: [...labs.values()].sort((x, y) => y.started - x.started || x.lab.localeCompare(y.lab)),
    missed, mistakes,
    assignmentsSet: asg.filter(a => inWindow(a.created_at)).length,
    assignmentsOpen: asg.filter(a => !a.closed_at).length,
  };
}

const pct = (a, b) => b ? Math.round(a / b * 100) + '%' : '—';
const day = d => d.toISOString().slice(0, 10);

export function formatReport(r) {
  const L = [];
  L.push(`# ${r.org}: pilot report, ${day(r.start)} to ${day(r.end)} (last ${r.days} days)`, '');
  L.push(`_Totals only: no names. Made with \`node scripts/admin.mjs pilot-report\`._`, '');
  L.push('## People');
  L.push(`- Classes: ${r.classes.length}${r.classes.length ? ' (' + r.classes.map(c => `${c.name}, ${c.course}, ${c.students} students`).join('; ') + ')' : ''}`);
  L.push(`- Teachers and staff: ${r.teachers}`);
  L.push(`- Students: ${r.students}; active in this window: ${r.active} (${pct(r.active, r.students)}); ever active: ${r.everActive}`);
  L.push('', '## Work in this window');
  L.push(`- Answers: ${r.answers} (${r.answersAllTime} since the start)`);
  L.push(`- Right first try: ${r.firstRight} of ${r.firstTries} (${pct(r.firstRight, r.firstTries)})`);
  L.push(`- Hints: ${r.hintsPer10} per 10 answers; median time per answer: ${r.medianSeconds == null ? '—' : r.medianSeconds + ' s'}`);
  L.push(`- Assignments: ${r.assignmentsSet} set; ${r.assignmentsOpen} open`);
  L.push('', '## Labs (since the start)');
  if (!r.labs.length) L.push('- None started yet.');
  for (const l of r.labs) L.push(`- ${l.lab}: ${l.started} started, ${l.finished} finished (${l.finishedThisWeek} this window), ${l.certified} certified`);
  L.push('', '## Most missed on first try (at least 3 tries)');
  if (!r.missed.length) L.push('- Not enough answers yet.');
  for (const m of r.missed) L.push(`- ${m.question}: ${m.wrong} of ${m.tries} wrong`);
  L.push('', '## Most common mistakes');
  if (!r.mistakes.length) L.push('- None recorded yet.');
  for (const m of r.mistakes) L.push(`- ${m.label} (${m.lab}): ${m.count}`);
  return L.join('\n') + '\n';
}
