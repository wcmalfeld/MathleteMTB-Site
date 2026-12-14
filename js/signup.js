// Sign-up page (product-specs/accounts.md §6).
//
// Step 1 asks who you are and, for students, when you were born, before
// anything else is typed. Under 13 there is no account: the page points to
// a class code and remembers, on this device for a day, that the check
// was answered, so picking another year straight away doesn't get round
// it. Nothing typed is sent or stored.
//
// The database checks everything again (supabase/accounts.sql): the
// account type, the age, the teacher box and the terms. This page only
// makes the form friendly.
(function () {
  'use strict';
  var A = window.MathleteAuth;

  // Must match the date on terms.html and privacy.html, and
  // public.current_terms_version() in supabase/accounts.sql.
  var TERMS_VERSION = '2026-12-13';
  var MIN_AGE = 13;
  var BLOCK_KEY = 'mathlete-signup-age';
  var BLOCK_MS = 24 * 60 * 60 * 1000;
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];

  var $ = function (id) { return document.getElementById(id); };
  var notice = $('notice');
  var who = $('step-who'), details = $('step-details');
  var bornGroup = $('born-group'), adultField = $('adult-field');
  var monthSel = $('born-month'), yearSel = $('born-year');
  var classCode = $('class-code'), checkEmail = $('check-email');
  var signupButton = $('signup-button');
  var chosen = null;           // { type, year, month }
  var sentTo = null;

  function show(kind, text) {
    notice.className = 'notice notice--' + kind;
    notice.textContent = text;
    notice.setAttribute('role', kind === 'error' ? 'alert' : 'status');
    notice.hidden = false;
  }
  function hideNotice() { notice.hidden = true; }

  function fieldError(id, text, input) {
    var p = $(id);
    p.textContent = text || '';
    p.hidden = !text;
    if (input) input.setAttribute('aria-invalid', text ? 'true' : 'false');
    return !text;
  }

  // ---------- step 1: who, and age ----------

  MONTHS.forEach(function (m, i) {
    var o = document.createElement('option');
    o.value = String(i + 1);
    o.textContent = m;
    monthSel.appendChild(o);
  });
  var thisYear = new Date().getFullYear();
  for (var y = thisYear; y >= thisYear - 100; y--) {
    var o = document.createElement('option');
    o.value = String(y);
    o.textContent = String(y);
    yearSel.appendChild(o);
  }

  function blocked() {
    try {
      var t = Number(localStorage.getItem(BLOCK_KEY));
      if (t && Date.now() - t < BLOCK_MS) return true;
      if (t) localStorage.removeItem(BLOCK_KEY);
    } catch (e) {}
    return false;
  }

  function showClassCode() {
    who.hidden = true;
    details.hidden = true;
    classCode.hidden = false;
    $('have-account').hidden = true;
    hideNotice();
  }

  function type() {
    var r = who.querySelector('input[name="who"]:checked');
    return r ? r.value : null;
  }

  function syncWho() {
    var t = type();
    bornGroup.hidden = t !== 'student';
    adultField.hidden = t !== 'teacher';
    fieldError('who-error', '');
  }
  who.querySelectorAll('input[name="who"]').forEach(function (r) { r.addEventListener('change', syncWho); });

  // Age today. Only the month is known, so a birthday this month counts as
  // not reached yet (the same rule as the database).
  function age(year, month) {
    var now = new Date();
    return now.getFullYear() - year - (month >= now.getMonth() + 1 ? 1 : 0);
  }

  who.addEventListener('submit', function (e) {
    e.preventDefault();
    hideNotice();
    var t = type();
    if (!t) { fieldError('who-error', 'Choose student, or teacher or tutor.'); return; }
    if (t === 'student') {
      if (blocked()) { showClassCode(); return; }
      var year = Number(yearSel.value), month = Number(monthSel.value);
      if (!year || !month) {
        bornGroup.setAttribute('aria-invalid', 'true');
        fieldError('born-error', 'Choose the month and year you were born.');
        return;
      }
      bornGroup.removeAttribute('aria-invalid');
      fieldError('born-error', '');
      if (age(year, month) < MIN_AGE) {
        try { localStorage.setItem(BLOCK_KEY, String(Date.now())); } catch (err) {}
        monthSel.value = '';
        yearSel.value = '';
        showClassCode();
        return;
      }
      chosen = { type: 'student', year: year, month: month };
    } else {
      if (!fieldError('adult-error', $('adult').checked ? '' : 'Teacher and tutor accounts are for adults who teach or tutor.', $('adult'))) return;
      chosen = { type: 'teacher' };
    }
    who.hidden = true;
    details.hidden = false;
    loadCaptcha();
    $('first-name').focus();
  });

  $('back-button').addEventListener('click', function () {
    details.hidden = true;
    who.hidden = false;
    chosen = null;
    hideNotice();
  });

  // ---------- captcha (Cloudflare Turnstile, when configured) ----------

  var captcha = null;
  function loadCaptcha() {
    if (captcha) return;
    captcha = A.mountCaptcha($('captcha'), function () {
      fieldError('captcha-error', 'The anti-spam check didn’t load. Check your connection and reload the page.');
    });
    $('captcha-field').hidden = !captcha.enabled;
  }
  function captchaToken() { return captcha ? captcha.token() : null; }
  function resetCaptcha() { if (captcha) captcha.reset(); }

  // ---------- step 2: details ----------

  function cleanName(s) {
    return String(s || '').replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, 40);
  }

  details.addEventListener('submit', function (e) {
    e.preventDefault();
    hideNotice();
    var name = cleanName(details.first_name.value);
    var email = details.email.value.trim();
    var pw = details.password.value;
    var good = [
      fieldError('first-name-error', name ? '' : 'Enter your first name.', details.first_name),
      fieldError('email-error', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Enter a valid email address.', details.email),
      fieldError('password-error', pw.length >= 8 ? '' : 'Use at least 8 characters.', details.password),
      fieldError('terms-error', $('terms').checked ? '' : 'Tick the box to agree to the terms and privacy policy.', $('terms')),
      !(captcha && captcha.enabled) || fieldError('captcha-error', captchaToken() ? '' : 'Complete the anti-spam check.')
    ].every(Boolean);
    if (!good) {
      var first = details.querySelector('[aria-invalid="true"]');
      if (first) first.focus();
      return;
    }
    if (!chosen) return;

    var data = { account_type: chosen.type, first_name: name, terms_version: TERMS_VERSION };
    if (chosen.type === 'student') {
      data.birth_year = String(chosen.year);
      data.birth_month = String(chosen.month);
    } else {
      data.adult_teacher = 'true';
    }

    signupButton.disabled = true;
    signupButton.textContent = 'Creating account…';
    A.signUp(email, pw, data, captchaToken()).then(function (res) {
      if (res.error) { signUpError(res.error); return; }
      details.password.value = '';
      // With email confirmation on there's no session yet. (If the address
      // already has an account, Supabase answers the same way on purpose, so
      // this page can't be used to find out who has one.)
      if (res.data && res.data.session) { location.replace('dashboard.html'); return; }
      sentTo = email;
      details.hidden = true;
      $('have-account').hidden = true;
      checkEmail.hidden = false;
      // Resending needs a fresh anti-spam check too.
      if (captcha && captcha.enabled) checkEmail.insertBefore($('captcha-field'), checkEmail.querySelector('.form-actions'));
      $('check-email-text').textContent = 'We’ve sent a link to ' + email +
        '. Open it to confirm your address and finish creating your account. It may take a minute, and it may land in spam.';
      show('success', 'Almost done: check your email.');
    }).catch(function () {
      show('error', 'Couldn’t reach the sign-up service. Check your connection and try again.');
    }).then(function () {
      signupButton.disabled = false;
      signupButton.textContent = 'Create account';
      resetCaptcha();
    });
  });

  function signUpError(err) {
    var msg = String(err.message || '').toLowerCase();
    var code = err.code || '';
    if (code === 'signup_disabled' || /signups not allowed|signup is disabled/.test(msg)) {
      show('error', 'Sign-up isn’t open yet. Check back soon, or get in touch at hello@mathletemtb.com.');
    } else if (err.status === 429 || code === 'over_request_rate_limit' || code === 'over_email_send_rate_limit') {
      show('error', 'Too many tries just now. Wait a few minutes and try again.');
    } else if (code === 'weak_password' || /password/.test(msg)) {
      fieldError('password-error', 'Choose a stronger password: longer, and not a common one.', details.password);
      details.password.focus();
    } else if (code === 'email_address_invalid' || /invalid.*email|email.*invalid/.test(msg)) {
      fieldError('email-error', 'That email address can’t be used. Check it and try again.', details.email);
      details.email.focus();
    } else if (/captcha/.test(msg)) {
      fieldError('captcha-error', 'The anti-spam check didn’t go through. Try it again.');
    } else {
      show('error', 'Couldn’t create the account. Check your details and try again.');
    }
  }

  $('resend-button').addEventListener('click', function () {
    if (!sentTo) return;
    if (captcha && captcha.enabled && !captchaToken()) {
      fieldError('captcha-error', 'Complete the anti-spam check first.');
      return;
    }
    var b = $('resend-button');
    b.disabled = true;
    A.resendConfirmation(sentTo, captchaToken()).then(function (r) {
      if (r && r.error && r.error.status === 429) show('error', 'Too many emails just now. Wait a few minutes and try again.');
      else show('success', 'If that address is waiting to be confirmed, a new link is on its way.');
    }).catch(function () {
      show('error', 'Couldn’t reach the sign-up service. Try again in a moment.');
    }).then(function () {
      resetCaptcha();
      setTimeout(function () { b.disabled = false; }, 30000);
    });
  });

  // ---------- start ----------

  if (!A.configured) {
    show('error', 'Accounts aren’t set up on this copy of the site. The free labs still work without one.');
    who.querySelectorAll('input, select, button').forEach(function (el) { el.disabled = true; });
    return;
  }
  // Already signed in: nothing to sign up for.
  if (A.hasStoredSession()) {
    A.status().then(function (st) { if (st.user && st.member) location.replace('dashboard.html'); });
  }
})();
