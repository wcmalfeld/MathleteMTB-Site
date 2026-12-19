// Trailhead Count's own page on mathletemtb.com: mounts the module and connects
// it to the site without the module knowing about the site.
//  - Signed in, every answer is also sent to the student's account as
//    question "trailhead-count:<id>" (registered by the generated curriculum
//    SQL from content/classes/activities.mjs). Practice sheets and final
//    rounds send a question key, so new numbers count as new questions.
//    Passing Trail Data Analyst ends the session as completed.
//    Signed out, nothing is sent and the lab works the same.
//  - "← Statistics" goes to the course; "Exit" goes back to the page it came
//    from (?from=classes/…, ski/classes/… or teacher-curriculum/…), or to
//    Statistics → Statistical Questions and Variables.
//  - The owner's photo and video spaces (docs/MEDIA-SPACES.md) are placed on
//    the opening page and each lesson page by video-spaces.js.
import { mount } from './trailhead-count.js';
import { videoSpaces } from '../video-spaces/video-spaces.js';

const GAME = 'trailhead-count';
const MP = window.MathleteProgress || null;
let sessionId = null;
// Fresh start (the lab's top bar): end this session, whose answers stay in the
// account's history, so the next answers start a new one.
const onReset = () => { if (MP && sessionId) MP.endSession(sessionId, { completed: false }); sessionId = null; };
const session = () => { if (!sessionId) sessionId = MP.startSession(GAME); return sessionId; };

function onAttempt(r) {
  if (!MP) return;
  MP.recordQuestionAttempt({
    gameId: GAME,
    questionId: GAME + ':' + r.questionId,
    questionKey: r.key || undefined,
    questionSnapshot: { title: 'Exploring One-Variable Data', prompt: r.prompt, answer: r.correctAnswer },
    studentAnswer: r.answer,
    correctAnswer: r.correctAnswer,
    isCorrect: !!r.correct,
    hintsUsed: r.hintsUsed || 0,
    mistakeCode: r.code,
    gameSessionId: session()
  });
}
function onComplete(s) {
  if (!MP) return;
  const c = s.certification || {};
  MP.endSession(session(), { completed: true, metrics: {
    missions: s.missionsDone, finalRight: c.right, finalTotal: c.total, finalRound: c.round,
    questions: s.questionsAnswered, attempts: s.attempts, firstTryRight: s.firstTryRight, hints: s.hintsUsed,
    minutes: s.activeMinutes, practice: s.practice, badges: s.badges, modes: s.modes, slips: s.slips
  } });
}

function exitLink() {
  const from = new URLSearchParams(location.search).get('from') || '';
  if (/^(classes|ski\/classes|teacher-curriculum)\/[a-z0-9-]+\/([a-z0-9-]+\/)?$/.test(from)) return { href: '../../' + from, label: 'Exit' };
  return { href: '../../classes/statistics/questions-and-variables/', label: 'Exit' };
}

// Signed in, the lab's saved work follows the student between devices:
// js/lab-state.js fetches the account's copy first and gives the kit
// { studentId, storage }. Signed out, acct is {} and nothing changes.
const start = acct => mount(document.getElementById('trailhead-count'), { ...acct, onPage: videoSpaces('trailhead-count'),
  onAttempt, onComplete, onReset, backLink: exitLink(),
  courseLink: { href: '../../classes/statistics/', label: 'Statistics' },
  breadcrumb: [{ label: 'Courses', href: '../../classes/' }, { label: 'Statistics', href: '../../classes/statistics/' }, { label: 'Statistical Questions and Variables', href: '../../classes/statistics/questions-and-variables/' }, { label: 'Exploring One-Variable Data' }]
});
const LS = window.MathleteLabState;
(LS ? LS.open(['trailhead-count']) : Promise.resolve({})).then(start, () => start({}));
