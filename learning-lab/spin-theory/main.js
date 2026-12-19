// Spin Theory's own page on mathletemtb.com: mounts the module and connects
// it to the site without the module knowing about the site.
//  - Signed in, every answer is also sent to the student's account as
//    question "spin-theory:<id>" (registered by the generated curriculum
//    SQL from content/classes/activities.mjs). Practice sheets and final
//    rounds send a question key, so new numbers count as new questions.
//    Passing Unit 7 Final ends the session as completed. Signed out,
//    nothing is sent and the lab works the same.
//  - "← Physics" goes to the Mathlete Ski course; "Exit" goes back to the
//    page it came from (?from=ski/classes/…, classes/… or teacher-curriculum/…),
//    or to Mathlete Ski → Physics → Gearboxes and Lift Drives.
//  - The owner's photo and video spaces (docs/MEDIA-SPACES.md) are placed on
//    the opening page and each lesson page by video-spaces.js.
import { mount } from './spin-theory.js';
import { videoSpaces } from '../video-spaces/video-spaces.js';

const GAME = 'spin-theory';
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
    questionSnapshot: { title: 'Rotation, Torque, and Mechanical Advantage', prompt: r.prompt, answer: r.correctAnswer },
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
    minutes: s.activeMinutes, practice: s.practice, badges: s.badges, modes: s.modes, slips: s.slips, level: s.level, engineer: s.engineer
  } });
}

function exitLink() {
  const from = new URLSearchParams(location.search).get('from') || '';
  if (/^(classes|ski\/classes|teacher-curriculum)\/[a-z0-9-]+\/([a-z0-9-]+\/)?$/.test(from)) return { href: '../../' + from, label: 'Exit' };
  return { href: '../../ski/classes/physics/rotational-dynamics/', label: 'Exit' };
}

// Signed in, the lab's saved work follows the student between devices:
// js/lab-state.js fetches the account's copy first and gives the kit
// { studentId, storage }. Signed out, acct is {} and nothing changes.
const start = acct => mount(document.getElementById('spin-theory'), { ...acct, onPage: videoSpaces('spin-theory'),
  onAttempt, onComplete, onReset, backLink: exitLink(),
  courseLink: { href: '../../ski/classes/physics/', label: 'Physics' },
  breadcrumb: [{ label: 'Mathlete Ski', href: '../../ski/' }, { label: 'Courses', href: '../../ski/classes/' }, { label: 'Physics', href: '../../ski/classes/physics/' }, { label: 'Gearboxes and Lift Drives', href: '../../ski/classes/physics/rotational-dynamics/' }, { label: 'Rotation, Torque, and Mechanical Advantage' }]
});
const LS = window.MathleteLabState;
(LS ? LS.open(['spin-theory']) : Promise.resolve({})).then(start, () => start({}));
