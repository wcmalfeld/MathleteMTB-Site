// Lock In: calm classical music for focus, on every lab page.
// Spec: product-specs/lockIn.md · write-up: docs/LOCK-IN.md · tracks and licences: assets/music/lock-in/README.md
//
// One small audio manager per page (window.MathleteLockIn). It owns the page's single
// <audio> element, so two tracks can never play at once; it starts, stops and advances
// tracks in a shuffled order, and handles errors. The button is placed in the lab's own
// top bar (see SLOTS), or floats at the top right when a lab has no known slot.
//
// Across labs: the site is separate pages, so no player survives a page change. While
// music is on, the page remembers the track and position for this browser tab
// (sessionStorage). The next lab page opened within RESUME_WINDOW picks up from there.
// Where the browser won't start sound without a tap (Safari, iOS, Firefox), the button
// offers "Resume music" instead. Leaving the labs for longer than RESUME_WINDOW, or
// pressing Stop Music, ends it. Music never starts on a page the student hasn't asked it to.
// Lock In in one tab stops it in the others (BroadcastChannel).
//
// Shuffle: every press of Lock In deals a new random order of the whole playlist (never
// opening with the track that just played). When the order runs out it's dealt again, so the
// music keeps going. The order travels with the saved position, so the next lab page carries
// on through the same shuffle, and "Resume music" picks up the same track.
//
// Plain script, no dependencies; the lab modules don't know it exists.
(function () {
  'use strict';
  if (window.MathleteLockIn) return;

  // ---------------------------------------------------------------- settings
  var SCRIPT = document.currentScript;
  var ROOT = new URL('../', SCRIPT && SCRIPT.src ? SCRIPT.src : location.href);
  var MUSIC = new URL('assets/music/lock-in/', ROOT).href;
  var KEY = 'mathlete.lockIn';
  var RESUME_WINDOW = 3 * 60 * 1000;      // ms between lab pages that still counts as "the same session"
  var VOLUME = 0.35;                      // comfortable background level
  var FADE_MS = 600;                      // a short fade in, so nothing starts loud
  // Every recording is free for commercial use and hosting; licences and sources are in the README beside the files.
  // Calm solo piano only. The Goldberg movements alternate with the other composers, and every file is levelled to the same loudness.
  var BACH = 'J. S. Bach', ISHIZAKA = 'Kimiko Ishizaka';     // The Open Goldberg Variations, CC0 1.0
  var CHOPIN = 'Frédéric Chopin', MUSOPEN = 'a Musopen recording';     // Musopen, The Complete Chopin Collection, CC0 1.0
  var PLAYLIST = [
    { file: 'goldberg-aria.m4a', title: 'Goldberg Variations: Aria', composer: BACH, performer: ISHIZAKA },
    { file: 'satie-gymnopedie-1.m4a', title: 'Gymnopédie No. 1', composer: 'Erik Satie', performer: 'Teknopazzo' },
    { file: 'goldberg-var-13.m4a', title: 'Goldberg Variations: Variation 13', composer: BACH, performer: ISHIZAKA },
    { file: 'chopin-nocturne-op9-no2.m4a', title: 'Nocturne in E-flat major, Op. 9 No. 2', composer: CHOPIN, performer: MUSOPEN },
    { file: 'goldberg-var-09.m4a', title: 'Goldberg Variations: Variation 9', composer: BACH, performer: ISHIZAKA },
    { file: 'schumann-traumerei.m4a', title: 'Träumerei (Scenes from Childhood, Op. 15 No. 7)', composer: 'Robert Schumann', performer: MUSOPEN },
    { file: 'goldberg-var-21.m4a', title: 'Goldberg Variations: Variation 21', composer: BACH, performer: ISHIZAKA },
    { file: 'chopin-prelude-op28-no13.m4a', title: 'Prelude in F-sharp major, Op. 28 No. 13', composer: CHOPIN, performer: MUSOPEN },
    { file: 'goldberg-var-19.m4a', title: 'Goldberg Variations: Variation 19', composer: BACH, performer: ISHIZAKA },
    { file: 'chopin-waltz-op69-no1.m4a', title: 'Waltz in A-flat major, Op. 69 No. 1', composer: CHOPIN, performer: MUSOPEN },
    { file: 'goldberg-var-24.m4a', title: 'Goldberg Variations: Variation 24', composer: BACH, performer: ISHIZAKA },
    { file: 'satie-gymnopedie-3.m4a', title: 'Gymnopédie No. 3', composer: 'Erik Satie', performer: 'Teknopazzo' },
    { file: 'chopin-nocturne-op72-no1.m4a', title: 'Nocturne in E minor, Op. 72 No. 1', composer: CHOPIN, performer: MUSOPEN },
    { file: 'chopin-nocturne-op27-no2.m4a', title: 'Nocturne in D-flat major, Op. 27 No. 2', composer: CHOPIN, performer: MUSOPEN },
    { file: 'goldberg-aria-da-capo.m4a', title: 'Goldberg Variations: Aria da capo', composer: BACH, performer: ISHIZAKA }
  ];

  // Where the button goes in each family of lab top bars, first match wins.
  // where: 'prepend' (first child), 'before' (just before the element), 'append', 'after'.
  var SLOTS = [
    { sel: '.ls-top-right', where: 'prepend' },                       // lesson-kit labs
    { sel: '.bl-top-right, .cl-top-right, .jl-top-right', where: 'prepend' },
    { sel: 'header.topbar > .btn', where: 'before' },                 // standalone top bar with buttons
    { sel: 'header.sign > div:first-child, header.bib > div:first-child', where: 'append' },
    { sel: 'aside.side > .brand', where: 'after' }
  ];

  // ---------------------------------------------------------------- saved state (this tab only)
  function read() { try { return JSON.parse(sessionStorage.getItem(KEY)) || null; } catch (e) { return null; } }
  function write(v) { try { if (v) sessionStorage.setItem(KEY, JSON.stringify(v)); else sessionStorage.removeItem(KEY); } catch (e) { /* private mode: no carry-over */ } }

  // ---------------------------------------------------------------- the manager
  // status: 'off' | 'starting' | 'playing' | 'resume' (the browser wants a tap) | 'error'
  var status = 'off', index = 0, audio = null, token = 0, failures = 0, lastSave = 0, fadeTimer = null;
  var order = [], pos = 0, last = -1;
  var pendingAt = null;                   // where a track was asked to start, until it's really playing (so a save before then keeps that spot, not 0)     // the shuffled order of playlist indexes, where we are in it, and the last track played on this page
  var listeners = [];
  var channel = null;
  try { channel = new BroadcastChannel('mathlete-lock-in'); } catch (e) { channel = null; }

  function emit() { listeners.forEach(function (f) { try { f(api.state()); } catch (e) { /* a bad listener shouldn't stop music */ } }); }
  function set(s) { status = s; emit(); }
  function on() { return status === 'playing' || status === 'starting' || status === 'resume'; }

  // A new random order of every track (Fisher–Yates), never starting with `avoid`.
  function shuffle(avoid) {
    var o = PLAYLIST.map(function (_, k) { return k; });
    for (var k = o.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), x = o[k]; o[k] = o[j]; o[j] = x; }
    if (o.length > 1 && o[0] === avoid) { var r = 1 + Math.floor(Math.random() * (o.length - 1)), y = o[0]; o[0] = o[r]; o[r] = y; }
    return o;
  }
  // A saved order is used only if it's still a full order of today's playlist.
  function validOrder(o) {
    if (!Array.isArray(o) || o.length !== PLAYLIST.length) return false;
    var seen = {};
    for (var k = 0; k < o.length; k++) { if (!(o[k] >= 0 && o[k] < PLAYLIST.length) || seen[o[k]]) return false; seen[o[k]] = 1; }
    return true;
  }
  function deal() { order = shuffle(last); pos = 0; return order[0]; }
  // The next track in the order, dealing a new order when this one is used up.
  function next() { pos++; if (pos >= order.length) { order = shuffle(index); pos = 0; } return order[pos]; }

  function save(force) {
    if (!audio || !on()) return;
    var now = Date.now();
    if (!force && now - lastSave < 2000) return;
    lastSave = now;
    write({ on: true, i: index, t: Math.floor(pendingAt !== null ? pendingAt : (audio.currentTime || 0)), at: now, o: order, p: pos });
  }

  function element() {
    if (audio) return audio;
    audio = new Audio();
    audio.preload = 'none';                 // nothing downloads until Lock In is pressed
    audio.addEventListener('ended', function () { play(next(), 0); });
    audio.addEventListener('playing', function () { failures = 0; pendingAt = null; if (status !== 'off') set('playing'); });
    audio.addEventListener('timeupdate', function () { save(false); });
    audio.addEventListener('error', function () { trackFailed(token); });
    return audio;
  }

  function fadeIn() {
    clearInterval(fadeTimer);
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { audio.volume = VOLUME; return; }
    var t0 = Date.now(); audio.volume = 0;
    fadeTimer = setInterval(function () {
      var k = Math.min(1, (Date.now() - t0) / FADE_MS);
      audio.volume = VOLUME * k;
      if (k >= 1) clearInterval(fadeTimer);
    }, 40);
  }

  // Load track i (looping round the list) and play it from `at` seconds.
  // Called straight from the button's click, so the browser sees a user gesture.
  function play(i, at, fromUser) {
    var a = element();
    index = ((i % PLAYLIST.length) + PLAYLIST.length) % PLAYLIST.length;
    last = index;
    pendingAt = at > 0 ? at : null;
    var my = ++token;
    a.preload = 'auto';
    a.src = MUSIC + PLAYLIST[index].file;
    if (at > 0) {
      var seek = function () { a.removeEventListener('loadedmetadata', seek); if (my === token && at < (a.duration || Infinity)) a.currentTime = at; };
      a.addEventListener('loadedmetadata', seek);
    }
    if (status !== 'playing') set('starting');
    fadeIn();
    var p;
    try { p = a.play(); } catch (e) { p = Promise.reject(e); }
    if (p && p.then) p.then(function () {
      if (my !== token) return;
      if (channel) channel.postMessage('playing');
      save(true);
    }, function (err) {
      if (my !== token) return;
      var name = err && err.name;
      if (name === 'NotAllowedError') {
        // The browser wants a tap first. After a page change, offer Resume; after a click, report it.
        if (fromUser) fail(); else set('resume');
      } else if (name === 'AbortError') {
        /* replaced by a newer load: nothing to do */
      } else {
        trackFailed(my);                     // NotSupportedError etc.: a missing or unreadable file
      }
    });
  }

  // A track that won't load: move on, but give up once every track has failed in a row.
  function trackFailed(my) {
    if (my !== token || status === 'off') return;
    token++;                                // ignore the second report (error event + rejected promise)
    failures++;
    if (failures >= PLAYLIST.length) { fail(); return; }
    play(next(), 0, false);
  }

  function release() {
    clearInterval(fadeTimer);
    if (!audio) return;
    token++;
    audio.pause();
    audio.removeAttribute('src');
    try { audio.load(); } catch (e) { /* frees the network connection where supported */ }
  }

  function fail() { release(); failures = 0; write(null); set('error'); }

  function stop() { release(); failures = 0; write(null); set('off'); }

  function start() {
    // From the button. Resume where this tab left off if there's a recent position.
    var saved = read();
    failures = 0;
    if (status === 'resume' && saved && saved.on) { restore(saved); play(saved.i, saved.t, true); }
    else play(deal(), 0, true);                      // every press of Lock In: a new shuffle
  }

  // Carry on through the saved shuffle; an old or missing one becomes a new shuffle that starts with the saved track.
  function restore(saved) {
    if (validOrder(saved.o) && saved.o[saved.p] === saved.i) { order = saved.o.slice(); pos = saved.p; return; }
    order = shuffle(-1); var k = order.indexOf(saved.i); order[k] = order[0]; order[0] = saved.i; pos = 0;
  }

  function toggle() { if (status === 'playing' || status === 'starting') stop(); else start(); }

  // On arrival: carry on if the student had music on in a lab a moment ago.
  function arrive() {
    var saved = read();
    if (!saved || !saved.on) return;
    if (Date.now() - (saved.at || 0) > RESUME_WINDOW || !(saved.i >= 0 && saved.i < PLAYLIST.length)) { write(null); return; }
    index = saved.i;
    restore(saved);
    play(saved.i, saved.t || 0, false);
  }

  window.addEventListener('pagehide', function () { save(true); release(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) { status = 'off'; emit(); arrive(); } });
  if (channel) channel.onmessage = function (e) {
    // Another tab started Lock In: this one goes quiet. Its saved state belongs to this tab only.
    if (e.data === 'playing' && (status === 'playing' || status === 'starting')) { release(); set('off'); write(null); }
  };

  var api = {
    playlist: PLAYLIST.slice(),
    state: function () { var t = PLAYLIST[index]; return { status: status, index: index, track: t }; },
    subscribe: function (f) { listeners.push(f); f(api.state()); },
    start: start, stop: stop, toggle: toggle,
    _settings: { RESUME_WINDOW: RESUME_WINDOW, VOLUME: VOLUME, KEY: KEY, MUSIC: MUSIC },
    // For tests and debugging only: a read-out of the one audio element (null until first used).
    _audio: function () { return audio && { src: audio.currentSrc || audio.src, paused: audio.paused, time: audio.currentTime, duration: audio.duration, volume: audio.volume, el: audio }; }
  };
  window.MathleteLockIn = api;

  // ---------------------------------------------------------------- the button
  var css = document.createElement('link');
  css.rel = 'stylesheet'; css.href = new URL('css/lock-in.css?v=2', ROOT).href;
  document.head.appendChild(css);

  function make(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  var box = make('div', 'lockin');
  box.setAttribute('data-state', 'off');
  var btn = make('button', 'lockin-btn'); btn.type = 'button';
  var icon = make('span', 'lockin-ico'); icon.setAttribute('aria-hidden', 'true');
  var note = make('span', 'lockin-note', '♪');
  var bars = make('span', 'lockin-bars'); bars.appendChild(make('i')); bars.appendChild(make('i')); bars.appendChild(make('i'));
  icon.appendChild(note); icon.appendChild(bars);
  var label = make('span', 'lockin-label', 'Lock In');
  btn.appendChild(icon); btn.appendChild(label);
  var now = make('span', 'lockin-now'); now.id = 'lockin-now';
  var msg = make('span', 'lockin-msg'); msg.setAttribute('role', 'status');
  box.appendChild(btn); box.appendChild(now); box.appendChild(msg);
  btn.addEventListener('click', function () { msg.textContent = ''; toggle(); });

  var LABEL = { off: 'Lock In', error: 'Lock In', starting: 'Stop Music', playing: 'Stop Music', resume: 'Resume music' };
  var HINT = { off: 'Play calm classical piano while you work', error: 'Play calm classical piano while you work', resume: 'Pick the music up where it left off' };
  bindButton();
  function bindButton() {
    api.subscribe(function (s) {
      box.setAttribute('data-state', s.status);
      label.textContent = LABEL[s.status];
      btn.title = HINT[s.status] || 'Stop the music';
      if (s.status === 'playing' || s.status === 'starting') {
        now.textContent = 'Now playing: ' + s.track.title + ' · ' + s.track.composer + ' · ' + s.track.performer;
        btn.setAttribute('aria-describedby', 'lockin-now');
      } else {
        now.textContent = '';
        btn.removeAttribute('aria-describedby');
      }
      if (s.status === 'error') msg.textContent = 'Couldn’t start music. Try again.';
      else if (s.status === 'resume') msg.textContent = 'Tap to keep the music going.';
      else if (s.status !== 'off') msg.textContent = '';
      keepOnScreen();
    });
  }

  // The note under the button opens towards whichever side has room.
  function keepOnScreen() {
    msg.style.left = ''; msg.style.right = '';
    if (!msg.textContent || !box.isConnected) return;
    var r = msg.getBoundingClientRect();
    if (r.left < 8) { msg.style.left = '0'; msg.style.right = 'auto'; }
  }

  // Put the button in the lab's top bar. Lab modules may draw (or redraw) their bar after
  // this script runs, so keep watching and put it back if it's ever removed.
  var floated = false;
  function place() {
    if (box.isConnected && !floated) return true;
    for (var k = 0; k < SLOTS.length; k++) {
      var target = document.querySelector(SLOTS[k].sel);
      if (!target) continue;
      box.classList.remove('lockin--float'); floated = false;
      var w = SLOTS[k].where;
      if (w === 'prepend') target.insertBefore(box, target.firstChild);
      else if (w === 'before') target.parentNode.insertBefore(box, target);
      else if (w === 'after') target.parentNode.insertBefore(box, target.nextSibling);
      else target.appendChild(box);
      box.setAttribute('data-slot', String(k));
      return true;
    }
    return false;
  }
  function floatIt() { if (box.isConnected) return; box.classList.add('lockin--float'); floated = true; document.body.appendChild(box); }

  function boot() {
    if (!place()) setTimeout(function () { if (!place()) floatIt(); }, 2500);
    new MutationObserver(function () { if (!box.isConnected || floated) place(); }).observe(document.body, { childList: true, subtree: true });
    arrive();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
