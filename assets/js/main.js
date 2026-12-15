(function () {
  'use strict';

  var root = document.documentElement;

  // Header shadow once the page scrolls
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Scroll reveal fallback for browsers without CSS scroll-driven animations
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var sdt = window.CSS && CSS.supports && CSS.supports('animation-timeline: view()');
  if (!sdt && !reduce && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll('.reveal, .stagger > *');
    root.classList.add('io');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    targets.forEach(function (t, i) {
      var parent = t.parentElement;
      if (parent && parent.classList.contains('stagger')) {
        t.style.transitionDelay = (Array.prototype.indexOf.call(parent.children, t) * 80) + 'ms';
      }
      io.observe(t);
    });
  }

  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      nav.classList.toggle('is-open', !open);
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
        toggle.focus();
      }
    });
  }

  // Projects filter (reads ?priority= so priorities can deep-link)
  var tabs = document.querySelectorAll('.tab');
  var projects = document.querySelectorAll('.project');
  var count = document.getElementById('project-count');
  function applyFilter(filter) {
    var shown = 0;
    tabs.forEach(function (t) {
      t.setAttribute('aria-pressed', t.dataset.filter === filter ? 'true' : 'false');
    });
    projects.forEach(function (p) {
      var on = filter === 'all' || p.dataset.priority === filter;
      p.hidden = !on;
      if (on) shown++;
    });
    if (count) count.textContent = shown + (shown === 1 ? ' project' : ' projects');
  }
  if (tabs.length) {
    tabs.forEach(function (t) {
      t.addEventListener('click', function () { applyFilter(t.dataset.filter); });
    });
    var allowed = ['all', 'entrepreneurship', 'citizenship', 'leadership'];
    var q = new URLSearchParams(window.location.search).get('priority');
    applyFilter(allowed.indexOf(q) > -1 ? q : 'all');
  }

  // Join as: selectable groups
  var groups = document.querySelectorAll('.group');
  var groupInput = document.getElementById('join-as');
  groups.forEach(function (g) {
    g.addEventListener('click', function () {
      groups.forEach(function (x) { x.setAttribute('aria-pressed', x === g ? 'true' : 'false'); });
      if (groupInput) groupInput.value = g.dataset.group;
    });
  });

  // Forms: client-side validation, then open the visitor's email app addressed to info@
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  function check(field) {
    var input = field.querySelector('input, textarea');
    var err = field.querySelector('.error');
    if (!input || !err) return true;
    var v = input.value.trim();
    var msg = '';
    if (input.required && !v) msg = input.dataset.msg || 'This field is required';
    else if (input.type === 'email' && v && !EMAIL.test(v)) msg = 'Enter a valid email';
    else if (v.length > 2000) msg = 'Keep it under 2,000 characters';
    err.textContent = msg;
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }
  document.querySelectorAll('form.demo-form').forEach(function (form) {
    var fields = form.querySelectorAll('.field');
    fields.forEach(function (f) {
      var input = f.querySelector('input, textarea');
      if (input) input.addEventListener('input', function () {
        var err = f.querySelector('.error');
        if (err) err.textContent = '';
        input.setAttribute('aria-invalid', 'false');
      });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      var first = null;
      fields.forEach(function (f) {
        if (!check(f)) { ok = false; if (!first) first = f.querySelector('input, textarea'); }
      });
      if (!ok) { if (first) first.focus(); return; }
      var lines = [];
      var as = form.querySelector('[name="join-as"]');
      if (as) lines.push('Joining as: ' + as.value);
      fields.forEach(function (f) {
        var i = f.querySelector('input, textarea');
        var l = f.querySelector('label');
        if (i && i.value.trim()) lines.push(l.firstChild.textContent.trim() + ': ' + i.value.trim());
      });
      window.location.href = 'mailto:info@impactdotafrica.com?subject=' +
        encodeURIComponent(form.dataset.subject || 'Impact.Africa website') +
        '&body=' + encodeURIComponent(lines.join('\n\n'));
      var wrap = document.getElementById(form.dataset.wrap);
      var done = document.getElementById(form.dataset.done);
      if (wrap) wrap.hidden = true;
      if (done) { done.hidden = false; done.focus(); }
    });
  });
})();
