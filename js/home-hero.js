// Home page hero video (index.html, .lab-home-head--video).
// The video is decorative and has no sound. It always plays: there's no pause button
// (owner, 2026-12-11). This script:
// - picks the smaller file on small screens;
// - starts it muted and looping;
// - starts it on the visitor's first tap, click, key or scroll if the browser refused
//   to autoplay (e.g. iPhone Low Power Mode);
// - restarts it whenever it stops (e.g. after switching back to the tab).
// While it's scrolled off screen it rests to save battery, and it plays again on return.
// With reduced motion or data saver on, it never loads, and the poster (its first frame) stays.
(function () {
  var video = document.querySelector('.hero-video');
  if (!video) return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saveData = navigator.connection && navigator.connection.saveData;
  if (reduce || saveData) return;

  var small = window.matchMedia && window.matchMedia('(max-width: 760px)').matches;
  video.src = (small && video.getAttribute('data-src-small')) || video.getAttribute('data-src');
  video.muted = true;
  video.setAttribute('preload', 'auto');

  var onScreen = true;
  function play() {
    if (!onScreen || !video.paused) return;
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
  }

  // Autoplay refused: start on the first sign of the visitor.
  var kick = function () { play(); };
  ['pointerdown', 'touchstart', 'keydown', 'scroll'].forEach(function (ev) {
    window.addEventListener(ev, kick, { passive: true });
  });
  video.addEventListener('playing', function () {
    ['pointerdown', 'touchstart', 'keydown', 'scroll'].forEach(function (ev) { window.removeEventListener(ev, kick); });
  });

  // Anything that stops it (the browser, a lost connection, a hidden tab) is undone.
  video.addEventListener('pause', function () { if (onScreen && !document.hidden) setTimeout(play, 250); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) play(); });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        onScreen = e.isIntersecting;
        if (onScreen) play();
        else if (!video.paused) video.pause();
      });
    }, { threshold: 0.05 }).observe(video);
  }
  play();
})();
