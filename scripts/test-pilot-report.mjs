// Offline checks for the weekly pilot report (scripts/pilot-report.mjs), on a
// small made-up organization whose every number is worked out by hand below.
import { buildReport, formatReport } from './pilot-report.mjs';
import { readFileSync } from 'node:fs';

let pass = 0, fail = 0;
const check = (name, ok, extra = '') => { ok ? pass++ : fail++; if (!ok) console.log('FAIL', name, extra); };
const eq = (name, got, want) => check(name, JSON.stringify(got) === JSON.stringify(want), `got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);

const now = new Date('2026-12-18T12:00:00Z');
const t = daysAgo => new Date(now.getTime() - daysAgo * 86400000).toISOString();

// Two live classes and one archived; students s1–s4 in class A, s5 in class B,
// s6 only in the archived class (doesn't count), s7 an organization student with no class.
const rows = {
  org: { name: 'Test Academy' },
  classes: [
    { id: 'A', name: 'Period 1', course_id: 'alg1', archived_at: null },
    { id: 'B', name: 'Period 2', course_id: null, archived_at: null },
    { id: 'X', name: 'Old', course_id: 'geo', archived_at: t(30) },
  ],
  classMembers: [
    { class_id: 'A', user_id: 'T1', role: 'teacher' },
    ...['s1', 's2', 's3', 's4'].map(u => ({ class_id: 'A', user_id: u, role: 'student' })),
    { class_id: 'B', user_id: 's5', role: 'student' },
    { class_id: 'X', user_id: 's6', role: 'student' },
  ],
  orgMembers: [
    { user_id: 'O1', role: 'owner', status: 'active' },
    { user_id: 's7', role: 'student', status: 'active' },
    { user_id: 's8', role: 'student', status: 'removed' },
  ],
  attempts: [
    // q1: four first tries this week, three wrong (75%); q2: three first tries, one wrong (33%);
    // q3: two first tries, both wrong (under the 3-try floor); one second try; one old answer; s6 doesn't count.
    { student_id: 's1', game_id: 'lab-a', question_id: 'q1', is_correct: false, attempt_number: 1, hints_used: 2, time_to_answer_ms: 30000, mistake_code: 'sign', created_at: t(1) },
    { student_id: 's2', game_id: 'lab-a', question_id: 'q1', is_correct: false, attempt_number: 1, hints_used: 0, time_to_answer_ms: 10000, mistake_code: 'sign', created_at: t(2) },
    { student_id: 's3', game_id: 'lab-a', question_id: 'q1', is_correct: false, attempt_number: 1, hints_used: 1, time_to_answer_ms: 20000, mistake_code: 'swap', created_at: t(3) },
    { student_id: 's5', game_id: 'lab-a', question_id: 'q1', is_correct: true, attempt_number: 1, hints_used: 0, time_to_answer_ms: 40000, mistake_code: null, created_at: t(3) },
    { student_id: 's1', game_id: 'lab-a', question_id: 'q1', is_correct: true, attempt_number: 2, hints_used: 0, time_to_answer_ms: 50000, mistake_code: null, created_at: t(1) },
    { student_id: 's1', game_id: 'lab-a', question_id: 'q2', is_correct: true, attempt_number: 1, hints_used: 0, time_to_answer_ms: 60000, mistake_code: null, created_at: t(1) },
    { student_id: 's2', game_id: 'lab-a', question_id: 'q2', is_correct: false, attempt_number: 1, hints_used: 1, time_to_answer_ms: 70000, mistake_code: 'sign', created_at: t(1) },
    { student_id: 's3', game_id: 'lab-a', question_id: 'q2', is_correct: true, attempt_number: 1, hints_used: 0, time_to_answer_ms: null, mistake_code: null, created_at: t(1) },
    { student_id: 's1', game_id: 'lab-b', question_id: 'q3', is_correct: false, attempt_number: 1, hints_used: 0, time_to_answer_ms: 80000, mistake_code: 'unit', created_at: t(1) },
    { student_id: 's2', game_id: 'lab-b', question_id: 'q3', is_correct: false, attempt_number: 1, hints_used: 0, time_to_answer_ms: 90000, mistake_code: 'unit', created_at: t(1) },
    { student_id: 's4', game_id: 'lab-a', question_id: 'q1', is_correct: true, attempt_number: 1, hints_used: 0, time_to_answer_ms: 5000, mistake_code: null, created_at: t(20) },
    { student_id: 's6', game_id: 'lab-a', question_id: 'q1', is_correct: false, attempt_number: 1, hints_used: 5, time_to_answer_ms: 1000, mistake_code: 'sign', created_at: t(1) },
  ],
  labState: [
    { student_id: 's1', lab_id: 'lab-a', state: { completedAt: t(1), data: { certified: { at: t(1) } } }, updated_at: t(1) },
    { student_id: 's2', lab_id: 'lab-a', state: { completedAt: t(10), data: {} }, updated_at: t(10) },
    { student_id: 's3', lab_id: 'lab-a', state: { data: {} }, updated_at: t(2) },
    { student_id: 's7', lab_id: 'lab-b', state: {}, updated_at: t(5) },
    { student_id: 's6', lab_id: 'lab-b', state: { completedAt: t(1) }, updated_at: t(1) },
  ],
  sessions: [{ student_id: 's4', game_id: 'lab-a', started_at: t(20), last_activity_at: t(20) }],
  assignments: [
    { class_id: 'A', created_at: t(2), closed_at: null, due_at: t(-3) },
    { class_id: 'A', created_at: t(12), closed_at: t(8), due_at: t(9) },
    { class_id: 'X', created_at: t(1), closed_at: null, due_at: t(-1) },
  ],
  labels: [{ game_id: 'lab-a', code: 'sign', label: 'Dropped a negative sign' }, { game_id: 'lab-b', code: 'unit', label: 'Mixed up units' }],
};

const r = buildReport(rows, { now, days: 7 });
eq('classes: archived left out, student counts per class', r.classes, [{ name: 'Period 1', course: 'alg1', students: 4 }, { name: 'Period 2', course: 'any course', students: 1 }]);
eq('teachers: class teacher + organization owner', r.teachers, 2);
eq('students: s1–s5 + organization student s7 (not archived-only s6, not removed s8)', r.students, 6);
eq('active this week: s1, s2, s3, s5 answered; s7 saved lab work; s4 only 20 days ago', r.active, 5);
eq('ever active: those five + s4', r.everActive, 6);
eq('answers this week: 10 (s4 old and s6 out)', r.answers, 10);
eq('answers since the start: 11 (s4 counts, s6 never does)', r.answersAllTime, 11);
eq('first tries this week: all but the second try', r.firstTries, 9);
eq('right first try', r.firstRight, 3);
eq('hints per 10 answers: 4 hints over 10 answers', r.hintsPer10, 4);
eq('median time: 9 timed answers (one blank), middle one 50 s', r.medianSeconds, 50);
eq('labs: started, finished, finished this week, certified', r.labs, [
  { lab: 'lab-a', started: 3, finished: 2, certified: 1, finishedThisWeek: 1 },
  { lab: 'lab-b', started: 1, finished: 0, certified: 0, finishedThisWeek: 0 },
]);
eq('most missed: q1 (3 of 4) then q2 (1 of 3); q3 under the floor', r.missed, [
  { question: 'lab-a · q1', tries: 4, wrong: 3 }, { question: 'lab-a · q2', tries: 3, wrong: 1 },
]);
eq('most common mistakes, with their plain names', r.mistakes, [
  { lab: 'lab-a', code: 'sign', label: 'Dropped a negative sign', count: 3 },
  { lab: 'lab-b', code: 'unit', label: 'Mixed up units', count: 2 },
  { lab: 'lab-a', code: 'swap', label: 'swap', count: 1 },
]);
eq('assignments set this week (archived class left out)', r.assignmentsSet, 1);
eq('assignments open', r.assignmentsOpen, 1);

const text = formatReport(r);
check('report states the window', text.includes('2026-12-11 to 2026-12-18 (last 7 days)'));
check('report gives the active share', text.includes('active in this window: 5 (83%)'));
check('report gives first-try accuracy', text.includes('Right first try: 3 of 9 (33%)'));
check('report never contains a person id', !/\b(s[1-8]|T1|O1)\b/.test(text));

const empty = buildReport({ org: { name: 'Empty' }, classes: [], classMembers: [], orgMembers: [], attempts: [], labState: [], sessions: [], assignments: [], labels: [] }, { now });
const et = formatReport(empty);
check('an empty organization reports zeros without errors', empty.students === 0 && et.includes('None started yet.') && et.includes('Right first try: 0 of 0 (—)') && et.includes('median time per answer: —'));

const admin = readFileSync(new URL('./admin.mjs', import.meta.url), 'utf8');
check('admin lists the pilot-report command', admin.includes("async 'pilot-report'(") && admin.includes('pilot-report world-class-academy [days] [--save]'));
check('saved reports go to the git-ignored strategy folder', admin.includes("private-content/strategy/pilot-reports/") && readFileSync(new URL('../.gitignore', import.meta.url), 'utf8').includes('private-content/'));
check('the report selects no name, email or username column', !/select=[^`']*(name|email|username)/.test(admin.slice(admin.indexOf("async 'pilot-report'("), admin.indexOf('Saved to private-content/strategy/pilot-reports/')).replace('select=id,name,course_id', '')));

console.log(`Pilot report: ${pass}/${pass + fail} checks passed.`);
process.exit(fail ? 1 : 0);
