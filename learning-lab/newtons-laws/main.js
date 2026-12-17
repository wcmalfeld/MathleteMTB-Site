// The lesson's own page on mathletemtb.com: mounts the module and connects it
// to the site without the module knowing about the site.
//  - Signed in, every graded answer is also sent to the student's account as
//    question "newtons-laws:<id>" (registered by supabase/curriculum.sql from
//    content/classes/activities.mjs). Retakes of the knowledge check and each
//    free-body scenario send a question key, so they count as new questions.
//    Signed out, nothing is sent and the lesson works the same.
//  - The back link goes to the page it came from (?from=classes/...), or to
//    Trail Physics, Module 7.
import { mount } from './newtons-laws.js?v=2';
import { videoSpaces } from '../video-spaces/video-spaces.js';

const MP = window.MathleteProgress || null;
let sessionId = null;
// Fresh start (the lab's top bar): end this session, whose answers stay in the
// account's history, so the next answers start a new one.
const onReset = () => { if (MP && sessionId) MP.endSession(sessionId, { completed: false }); sessionId = null; };
const session = () => { if (!sessionId) sessionId = MP.startSession('newtons-laws'); return sessionId; };

function onAttempt(r) {
  if (!MP) return;
  MP.recordQuestionAttempt({
    gameId: 'newtons-laws',
    questionId: 'newtons-laws:' + r.questionId,
    questionKey: r.key || undefined,
    // What Review My Mistakes shows: the question as asked, and its answer.
    questionSnapshot: { title: 'Newton’s Laws of Motion', prompt: r.prompt, answer: r.correctAnswer },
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
  MP.endSession(session(), { completed: true, metrics: { sections: s.sectionsDone, mastered: s.mastered, firstTryRight: s.firstTryRight, questions: s.questionsAnswered, minutes: s.activeMinutes } });
}

function backLink() {
  const from = new URLSearchParams(location.search).get('from') || '';
  if (/^(learning-lab\/[a-z0-9-]+\/|(ski\/)?classes\/[a-z0-9-]+\/([a-z0-9-]+\/)?)$/.test(from)) return { href: '../../' + from, label: 'Back' };
  return { href: '../../classes/physics/newtons-laws/', label: 'Physics: Unit 3' };
}

// Signed in, the lab's saved work follows the student between devices:
// js/lab-state.js fetches the account's copy first and gives the kit
// { studentId, storage }. Signed out, acct is {} and nothing changes.
const start = acct => mount(document.getElementById('newtons-laws'), { ...acct, onPage: videoSpaces('newtons-laws'), onAttempt, onComplete, onReset, backLink: backLink() });
const LS = window.MathleteLabState;
(LS ? LS.open(['newtons-laws']) : Promise.resolve({})).then(start, () => start({}));
