// The lab's own page on mathletemtb.com: mounts the module and connects it
// to the site without the module knowing about the site.
//  - Signed in, every answer is also sent to the student's account as
//    question "pump-track-architect:<id>" (registered by the generated
//    curriculum SQL from content/classes/activities.mjs). Practice sets and
//    certification rounds send a question key, so new numbers count as new
//    questions. Passing the Final Design Challenge ends the session as
//    completed. Signed out, nothing is sent and the lab works the same.
//  - "← Algebra 1" goes to the course; "Exit" goes back to the page it came
//    from (?from=classes/...), or to Algebra 1 → Graphing Quadratics.
//  - The owner's photo and video spaces (docs/MEDIA-SPACES.md) are placed on
//    the opening page and each lesson page by video-spaces.js.
import { mount } from './pump-track-architect.js';
import { videoSpaces } from '../video-spaces/video-spaces.js';

const GAME = 'pump-track-architect';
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
    questionSnapshot: { title: 'Quadratic Equations and Functions', prompt: r.prompt, answer: r.correctAnswer },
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
    minutes: s.activeMinutes, practice: s.practice, badges: s.badges, modes: s.modes, design: s.design, slips: s.slips
  } });
}

function exitLink() {
  const from = new URLSearchParams(location.search).get('from') || '';
  if (/^(classes|ski\/classes|teacher-curriculum)\/[a-z0-9-]+\/([a-z0-9-]+\/)?$/.test(from)) return { href: '../../' + from, label: 'Exit' };
  return { href: '../../classes/algebra-1/graphing-quadratics/', label: 'Exit' };
}

// Signed in, the lab's saved work follows the student between devices:
// js/lab-state.js fetches the account's copy first and gives the kit
// { studentId, storage }. Signed out, acct is {} and nothing changes.
const start = acct => mount(document.getElementById('pump-track-architect'), { ...acct, onPage: videoSpaces('pump-track-architect'),
  onAttempt, onComplete, onReset, backLink: exitLink(),
  courseLink: { href: '../../classes/algebra-1/', label: 'Algebra 1' },
  breadcrumb: [{ label: 'Courses', href: '../../classes/' }, { label: 'Algebra 1', href: '../../classes/algebra-1/' }, { label: 'Graphing Quadratics', href: '../../classes/algebra-1/graphing-quadratics/' }, { label: 'Quadratic Equations and Functions' }]
});
const LS = window.MathleteLabState;
(LS ? LS.open(['pump-track-architect']) : Promise.resolve({})).then(start, () => start({}));
