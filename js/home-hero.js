// Home page hero video (index.html, .lab-home-head--video).
// The video is decorative and has no sound. This script:
// - picks the smaller file on small screens;
// - starts it muted and looping;
// - runs the pause/play button (a visitor's pause is remembered on this device).
// With reduced motion or data saver on, it never loads the video, and the poster
// (the clip's first frame) stays.
(function () {
  var video = document.querySelector('.hero-video');
  var btn = document.querySelector('.hero-video-toggle');
  if (!video || !btn) return;

  var KEY = 'mathlete-home-video-paused';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saveData = navigator.connection && navigator.connection.saveData;
  if (reduce || saveData) return;

  var stored = function () { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } };
  var store = function (on) { try { if (on) localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY); } catch (e) {} };

  var small = window.matchMedia && window.matchMedia('(max-width: 760px)').matches;
  video.src = (small && video.getAttribute('data-src-small')) || video.getAttribute('data-src');
  video.muted = true;
  video.setAttribute('preload', 'auto');

  var label = btn.querySelector('.hero-video-label');
  function sync() {
    var paused = video.paused;
    btn.setAttribute('aria-pressed', String(paused));
    btn.classList.toggle('is-paused', paused);
    label.textContent = paused ? 'Play video' : 'Pause video';
  }
  function play() {
    var p = video.play();
    if (p && p.catch) p.catch(sync);   // autoplay refused: show Play
  }
  video.addEventListener('play', sync);
  video.addEventListener('pause', sync);
  btn.addEventListener('click', function () {
    if (video.paused) { store(false); play(); }
    else { store(true); video.pause(); }
  });
  btn.hidden = false;
  if (stored()) sync(); else play();

  // Don't spend battery on it while it's scrolled away.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (stored()) return;
        if (e.isIntersecting) { if (video.paused) play(); }
        else if (!video.paused) video.pause();
      });
    }, { threshold: 0.05 }).observe(video);
  }
})();
