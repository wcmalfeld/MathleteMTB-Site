// "Fresh start" for the older single-page labs (Jump Lab, Gear Ratio Lab,
// Strava Showdown, Trail Builder). Labs on the lesson kit have their own
// (learning-lab/lesson-kit/fresh-start.js); this asks the same question.
//
//   <button type="button" data-fresh-start data-name="Gear Ratio Lab"
//           data-keys="grl-best,grl-history,grl-math">Fresh start</button>
//
// After the student confirms, the keys this lab saved in the browser are
// removed and the page loads again, so every answer, hint and log is gone.
// Answers already sent to a signed-in student's account stay in its history.
(function () {
  function question(name) {
    return 'Fresh start for ' + name + '?\n\nThis clears every answer, hint and solution you’ve seen and everything this lab saved in this browser, and opens it again at the start.\n\nIf you’re signed in, answers already saved to your Mathlete account stay in its history.';
  }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-fresh-start]') : null;
    if (!b) return;
    e.preventDefault();
    if (!window.confirm(question(b.getAttribute('data-name') || 'this lab'))) return;
    (b.getAttribute('data-keys') || '').split(',').forEach(function (k) {
      k = k.trim();
      if (k) { try { window.localStorage.removeItem(k); } catch (err) { /* private mode */ } }
    });
    window.location.reload();
  });
})();
