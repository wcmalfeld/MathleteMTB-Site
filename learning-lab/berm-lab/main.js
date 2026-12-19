// Berm Lab's own page on mathletemtb.com: mounts the module and connects it
// to the site without the module knowing about the site.
//  - Signed in, every graded answer (predictions, maths questions, simulator
//    targets, the design) is also sent to the student's account as question
//    "berm-lab:<kind>"; supabase/progress.sql lists the kinds and their
//    skills. Signed out, nothing is sent and the lab works the same.
//  - The back link goes to the Lab page it came from (?from=learning-lab/... or
//    classes/...), or to The Lab -> Engineering Lab.
//  - The owner's photo and video spaces (docs/MEDIA-SPACES.md) are placed on
//    the opening page and each lesson page by video-spaces.js.
import { mount } from './berm-lab.js';
import { videoSpaces } from '../video-spaces/video-spaces.js';

const MP = window.MathleteProgress || null;
let sessionId = null;
// Fresh start (the lab's top bar): end this session, whose answers stay in the
// account's history, so the next answers start a new one.
const onReset = () => { if (MP && sessionId) MP.endSession(sessionId, { completed: false }); sessionId = null; };

function onAttempt(r) {
  if (!MP) return;
  if (!sessionId) sessionId = MP.startSession('berm-lab');
  MP.recordQuestionAttempt({
    gameId: 'berm-lab',
    questionId: 'berm-lab:' + r.questionId,
    questionKey: r.key || undefined,
    // What Review My Mistakes shows: the question as asked, and its answer.
    questionSnapshot: { title: 'Banked Turns Lab', prompt: r.prompt, answer: r.correctAnswer },
    studentAnswer: r.answer,
    correctAnswer: r.correctAnswer,
    isCorrect: !!r.correct,
    hintsUsed: r.hintsUsed || 0,
    mistakeCode: r.misconception,
    gameSessionId: sessionId
  });
}
function onComplete(s) {
  if (!MP) return;
  if (!sessionId) sessionId = MP.startSession('berm-lab');
  MP.endSession(sessionId, { completed: true, metrics: { score: s.points, challenges: s.challengesDone, predictionsRight: s.predictions.correct } });
}

function backLink() {
  const from = new URLSearchParams(location.search).get('from') || '';
  if (/^(learning-lab\/[a-z0-9-]+\/|(ski\/)?classes\/[a-z0-9-]+\/([a-z0-9-]+\/)?)$/.test(from)) return { href: '../../' + from, label: 'Back' };
  return { href: '../../resources/#tools', label: 'Back to All tools' };
}

mount(document.getElementById('berm-lab'), { onPage: videoSpaces('berm-lab'), onAttempt, onComplete, onReset, backLink: backLink() });
