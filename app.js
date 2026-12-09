/* The wheel: builds the page from window.SITE (shared/content.js). No libraries, no requests. */
(function () {
  'use strict';

  var SITE = window.SITE;
  if (!SITE) { return; }
  var NS = 'http://www.w3.org/2000/svg';
  var doc = document;
  var root = doc.documentElement;

  /* geometry in SVG units, outer radius R = 500, compass angles (0 = top, clockwise) */
  var VB = 530;
  var R_STUDY = [400, 500], R_STEP = [310, 380], R_HUB = 280;
  var GAP = 1.5, STEP_GAP = 2.4, CHEV = 3.4, LIFT = 17;
  var QUARTER = { vehicle: 225, sound: 315, perception: 45, action: 135 };

  var stages = SITE.stages.slice();
  var stageById = {};
  stages.forEach(function (s) { stageById[s.id] = s; });
  var studies = SITE.studies.slice().sort(function (a, b) { return a.ring - b.ring; });
  var studyById = {};
  studies.forEach(function (s) { studyById[s.id] = s; });

  /* ---------- helpers ---------- */
  function $(id) { return doc.getElementById(id); }
  /* text into an element; a number and its percent sign ("62 %") are kept on one line */
  function fill(e, text) {
    var parts = String(text).split(/(\S*\d %)/);
    if (parts.length === 1) { e.textContent = parts[0]; return; }
    parts.forEach(function (p, i) {
      if (!p) { return; }
      if (i % 2) {
        var sp = doc.createElement('span');
        sp.style.whiteSpace = 'nowrap';
        sp.textContent = p;
        e.appendChild(sp);
      } else {
        e.appendChild(doc.createTextNode(p));
      }
    });
  }
  function h(tag, cls, text) {
    var e = doc.createElement(tag);
    if (cls) { e.className = cls; }
    if (text != null) { fill(e, text); }
    return e;
  }
  function s(tag, attrs, parent) {
    var e = doc.createElementNS(NS, tag);
    for (var k in attrs) { if (attrs.hasOwnProperty(k)) { e.setAttribute(k, attrs[k]); } }
    if (parent) { parent.appendChild(e); }
    return e;
  }
  function r2(n) { return Math.round(n * 100) / 100; }
  function pt(r, a) {
    var t = a * Math.PI / 180;
    return r2(r * Math.sin(t)) + ' ' + r2(-r * Math.cos(t));
  }
  function sector(r0, r1, a0, a1) {
    var big = (a1 - a0) > 180 ? 1 : 0;
    return 'M' + pt(r1, a0) + ' A' + r1 + ' ' + r1 + ' 0 ' + big + ' 1 ' + pt(r1, a1) +
      ' L' + pt(r0, a1) + ' A' + r0 + ' ' + r0 + ' 0 ' + big + ' 0 ' + pt(r0, a0) + ' Z';
  }
  function chevron(r0, r1, a0, a1, d) {
    var rm = (r0 + r1) / 2;
    return 'M' + pt(r1, a0) + ' A' + r1 + ' ' + r1 + ' 0 0 1 ' + pt(r1, a1) +
      ' L' + pt(rm, a1 + d) + ' L' + pt(r0, a1) +
      ' A' + r0 + ' ' + r0 + ' 0 0 0 ' + pt(r0, a0) + ' L' + pt(rm, a0 + d) + ' Z';
  }
  function arc(r, a0, a1, flip) {
    return flip
      ? 'M' + pt(r, a1) + ' A' + r + ' ' + r + ' 0 0 0 ' + pt(r, a0)
      : 'M' + pt(r, a0) + ' A' + r + ' ' + r + ' 0 0 1 ' + pt(r, a1);
  }
  function norm(a) { return ((a % 360) + 360) % 360; }
  function flipped(mid) { var m = norm(mid); return m > 90.5 && m < 269.5; }
  /* the detail page of a study, and its entries for the card (shared/details/<id>.js, may be missing) */
  function studyUrl(st) { return 'study.html?id=' + encodeURIComponent(st.id); }
  function cardOf(st) {
    var all = window.DETAILS, d = all && all[st.id], c = d && d.card;
    if (!c || !c.length) { return null; }
    c = c.filter(function (e) { return e && e.label && e.text; });
    return c.length ? c : null;
  }
  /* external link of a study, short form for the card */
  function extFor(st) {
    if (st.link) { return st.status === 'web' ? 'Site ↗' : 'Paper ↗'; }
    if (st.status === 'paper') { return SITE.cta.pending; }
    return '';
  }
  function ctaFor(st) {
    if (st.link) { return (st.status === 'web' ? SITE.cta.web : SITE.cta.paper) + ' ↗'; }
    if (st.status === 'paper') { return SITE.cta.pending; }
    return '';
  }
  function statusLine(st) {
    var parts = [];
    if (st.status === 'progress') { parts.push(SITE.status.progress); }
    else if (st.venue) { parts.push(st.venue); }
    if (st.note) { parts.push(st.note); }
    return parts;
  }
  var hoverNone = window.matchMedia && window.matchMedia('(hover: none)').matches;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- identity ---------- */
  var P = SITE.person;
  $('name').textContent = P.name;
  $('role').textContent = P.role;
  $('affil').textContent = P.affiliation;
  (function () {
    var bio = $('bio');
    var net = P.network;
    var i = net ? P.bio.indexOf(net.name) : -1;
    if (i < 0) { bio.textContent = P.bio; return; }
    bio.appendChild(doc.createTextNode(P.bio.slice(0, i)));
    var a = h('a', null, net.name);
    a.href = net.href; a.target = '_blank'; a.rel = 'noopener';
    bio.appendChild(a);
    bio.appendChild(doc.createTextNode(P.bio.slice(i + net.name.length)));
  })();
  P.links.forEach(function (l) {
    var li = h('li');
    var a = h('a', null, l.label);
    a.href = l.href;
    if (!/^mailto:/.test(l.href)) { a.target = '_blank'; a.rel = 'noopener'; }
    li.appendChild(a);
    $('links').appendChild(li);
  });
  var R = SITE.research;
  $('intro').textContent = R.intro;
  $('hint').textContent = hoverNone ? R.hintTouch : R.hintHover;      /* texts in shared/content.js */
  $('eyebrow').textContent = R.eyebrow;
  $('hub-q').textContent = R.question;
  $('hub-note').textContent = R.note;

  /* ---------- wheel ---------- */
  var svg = $('wheel-svg');
  var defs = s('defs', {}, svg);
  var gSteps = s('g', { 'class': 'steps' }, svg);
  var gSegs = s('g', { 'class': 'segs' }, svg);
  var measureText = s('text', { 'class': 'measure', x: 0, y: 0, visibility: 'hidden', 'aria-hidden': 'true' }, svg);

  var segEls = {}, stepEls = {}, segGeo = {};
  var STAGGER = reduced ? 0 : 52;

  stages.forEach(function (st) {
    var a0 = QUARTER[st.id] + STEP_GAP / 2, a1 = QUARTER[st.id] + 90 - STEP_GAP / 2;
    var g = s('g', { 'class': 'step', 'data-step': st.id, 'aria-hidden': 'true' }, gSteps);
    var firstRing = studies.filter(function (x) { return x.stage === st.id; })[0];
    var ap = s('g', { 'class': 'appear' }, g);
    ap.style.animationDelay = ((firstRing ? firstRing.ring : 0) * STAGGER) + 'ms';
    s('path', { 'class': 'step-shape', d: chevron(R_STEP[0], R_STEP[1], a0, a1, CHEV) }, ap);
    var mid = (a0 + a1) / 2 + CHEV / 2;
    var id = 'arc-step-' + st.id;
    s('path', { id: id, d: arc((R_STEP[0] + R_STEP[1]) / 2, mid - 44, mid + 44, flipped(mid)), fill: 'none' }, defs);
    var t = s('text', { 'class': 'step-label', 'dominant-baseline': 'central' }, ap);
    var tp = s('textPath', { href: '#' + id, startOffset: '50%', 'text-anchor': 'middle' }, t);
    tp.textContent = st.label.toUpperCase();
    stepEls[st.id] = g;
  });

  var perStage = {};
  studies.forEach(function (st) { (perStage[st.stage] = perStage[st.stage] || []).push(st); });

  studies.forEach(function (st) {
    var list = perStage[st.stage];
    var i = list.indexOf(st), n = list.length, span = 90 / n;
    var a0 = QUARTER[st.stage] + i * span + GAP / 2;
    var a1 = QUARTER[st.stage] + (i + 1) * span - GAP / 2;
    var mid = (a0 + a1) / 2;
    segGeo[st.id] = { a0: a0, a1: a1, mid: mid, flip: flipped(mid) };

    var el = s('a', { 'class': 'seg', href: studyUrl(st) }, gSegs);
    el.setAttribute('data-step', st.stage);
    el.setAttribute('data-id', st.id);
    el.setAttribute('aria-label', st.title + '. ' + stageById[st.stage].label + '. ' + statusLine(st).join('. ') + '.');

    var move = s('g', { 'class': 'seg-move' }, el);
    var ap = s('g', { 'class': 'appear' }, move);
    ap.style.animationDelay = (st.ring * STAGGER) + 'ms';
    s('path', { 'class': 'seg-shape', d: sector(R_STUDY[0], R_STUDY[1], a0, a1) }, ap);
    var lab = s('text', { 'class': 'seg-label', 'dominant-baseline': 'central' }, ap);
    segEls[st.id] = { el: el, move: move, label: lab };
  });

  /* lettering of the study segments, sized for the drawn wheel */
  function arcLen(r, deg) { return r * deg * Math.PI / 180; }
  function textW(str, fs) {
    measureText.setAttribute('font-size', fs);
    measureText.textContent = str;
    return measureText.getComputedTextLength();
  }
  function splitTwo(str) {
    var words = str.split(' ');
    if (words.length < 2) { return null; }
    var best = null, bestD = 1e9;
    for (var i = 1; i < words.length; i++) {
      var a = words.slice(0, i).join(' '), b = words.slice(i).join(' ');
      var d = Math.abs(a.length - b.length);
      if (d < bestD) { bestD = d; best = [a, b]; }
    }
    return best;
  }
  function planLabel(st, fs) {
    var g = segGeo[st.id], deg = g.a1 - g.a0, rm = (R_STUDY[0] + R_STUDY[1]) / 2;
    var pad = 30;
    if (textW(st.short, fs) <= arcLen(rm, deg) - pad) { return [{ t: st.short, r: rm }]; }
    var two = splitTwo(st.short);
    if (!two) { return null; }
    var off = fs * 0.62;
    if (fs * 2.3 > (R_STUDY[1] - R_STUDY[0]) - 14) { return null; }
    var rOuter = rm + off, rInner = rm - off;
    var lines = g.flip ? [{ t: two[0], r: rInner }, { t: two[1], r: rOuter }] : [{ t: two[0], r: rOuter }, { t: two[1], r: rInner }];
    for (var i = 0; i < 2; i++) {
      if (textW(lines[i].t, fs) > arcLen(lines[i].r, deg) - pad) { return null; }
    }
    return lines;
  }
  var COMPACT = false;
  function layout() {
    var w = svg.getBoundingClientRect().width;
    if (!w) { return; }
    var k = w / (2 * VB);                         /* px per unit */
    var hubPx = 2 * R_HUB * k;
    COMPACT = hubPx < 250;
    root.classList.toggle('compact', COMPACT);

    var stepFs = 13 / k;
    Array.prototype.forEach.call(svg.querySelectorAll('.step-label'), function (t) { t.setAttribute('font-size', r2(stepFs)); });

    var plans = null;
    [14, 13.5, 13, 12.5].some(function (px) {
      var fs = px / k, all = {}, ok = true;
      studies.forEach(function (st) { var p = planLabel(st, fs); if (!p) { ok = false; } all[st.id] = p; });
      if (ok) { plans = { fs: fs, lines: all }; }
      return ok;
    });
    svg.classList.toggle('no-seg-labels', !plans);
    studies.forEach(function (st) {
      var lab = segEls[st.id].label;
      while (lab.firstChild) { lab.removeChild(lab.firstChild); }
      Array.prototype.forEach.call(defs.querySelectorAll('[data-for="' + st.id + '"]'), function (n) { defs.removeChild(n); });
      if (!plans) { return; }
      lab.setAttribute('font-size', r2(plans.fs));
      var g = segGeo[st.id];
      plans.lines[st.id].forEach(function (ln, i) {
        var id = 'arc-' + st.id + '-' + i;
        s('path', { id: id, 'data-for': st.id, d: arc(ln.r, g.a0, g.a1, g.flip), fill: 'none' }, defs);
        var tp = s('textPath', { href: '#' + id, startOffset: '50%', 'text-anchor': 'middle' }, lab);
        tp.textContent = ln.t;
      });
    });
    $('wheel-box').parentNode.style.setProperty('--wheel-px', r2(w * 1060 / (2 * VB)) + 'px');
    sizeReadout();
    render(true);
  }

  /* ---------- selection ---------- */
  var hub = $('hub'), hubDetail = $('hub-detail');
  var readout = $('readout'), roDetail = $('ro-detail'), roNav = $('ro-nav');
  var state = { id: null, hoverStep: null };
  var rowEls = {};

  function roNodes(st) {
    var frag = doc.createDocumentFragment();
    var stg = stageById[st.stage];
    var line = h('p', 'ro-line');
    line.appendChild(h('span', 'ro-step', stg.label));
    line.appendChild(doc.createTextNode(' · ' + st.kind));
    frag.appendChild(line);
    frag.appendChild(h('h2', 'ro-title', st.title));
    var card = cardOf(st);
    if (card) {
      var dl = h('dl', 'ro-dl');
      card.forEach(function (e) {
        var it = h('div', 'ro-item');
        it.appendChild(h('dt', 'ro-dt', e.label));
        it.appendChild(h('dd', 'ro-dd', e.text));
        dl.appendChild(it);
      });
      frag.appendChild(dl);
    } else {
      frag.appendChild(h('p', 'ro-sum', st.summary));
    }
    var row = h('div', 'ro-row');
    var stat = h('span', 'ro-status');
    var dot = h('span', 'dot' + (st.status === 'progress' ? ' is-hollow' : '')); dot.setAttribute('aria-hidden', 'true');
    stat.appendChild(dot);
    stat.appendChild(doc.createTextNode(SITE.status[st.status]));
    row.appendChild(stat);
    var acts = h('span', 'ro-acts');
    var open = h('a', 'btn', 'Open the study →'); open.href = studyUrl(st);
    open.setAttribute('aria-label', 'Open the study: ' + st.title);
    acts.appendChild(open);
    var ext = extFor(st);
    if (st.link) {
      var a = h('a', 'btn-q', ext); a.href = st.link; a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', (st.status === 'web' ? 'Site' : 'Paper') + ' (opens in a new tab)');
      acts.appendChild(a);
    } else if (ext) {
      acts.appendChild(h('span', 'ro-pending', ext));
    }
    row.appendChild(acts);
    frag.appendChild(row);
    return frag;
  }
  function fillReadout(st) {
    roDetail.textContent = '';
    if (!st) { roDetail.removeAttribute('data-c'); return; }
    roDetail.setAttribute('data-c', st.stage);
    roDetail.appendChild(roNodes(st));
  }
  /* the readout keeps the height of its longest study, so the index below never moves */
  function sizeReadout() {
    roDetail.style.minHeight = '';
    /* narrow layout: there is no index under the readout, so it takes its own height (no empty room on phones) */
    if (window.matchMedia('(max-width: 999px)').matches) return;
    var max = $('ro-rest').offsetHeight;
    studies.forEach(function (st) { fillReadout(st); max = Math.max(max, roDetail.offsetHeight); });
    roDetail.style.minHeight = max + 'px';
    fillReadout(state.id ? studyById[state.id] : null);
  }

  var shownHub = null, shownRo = null;
  function render(force) {
    var id = state.id, st = id ? studyById[id] : null;
    var stepId = state.hoverStep || (st ? st.stage : null);
    svg.classList.toggle('has-sel', !!st);
    studies.forEach(function (x) {
      var e = segEls[x.id], on = x.id === id;
      e.el.classList.toggle('is-sel', on);
      var g = segGeo[x.id], t = g.mid * Math.PI / 180;
      e.move.setAttribute('transform', on ? 'translate(' + r2(LIFT * Math.sin(t)) + ' ' + r2(-LIFT * Math.cos(t)) + ')' : 'translate(0 0)');
      rowEls[x.id].classList.toggle('is-sel', on);
    });
    stages.forEach(function (x) { stepEls[x.id].classList.toggle('is-step', st ? x.id === st.stage : false); });

    /* hub: the step */
    if (stepId !== shownHub || force) {
      if (!stepId) {
        hub.classList.remove('is-on');
      } else {
        var stg = stageById[stepId];
        hub.setAttribute('data-c', stepId);
        hubDetail.textContent = '';
        hubDetail.appendChild(h('p', 'hub-step', stg.label));
        hubDetail.appendChild(h('p', 'hub-text', stg.text));
        if (hub.classList.contains('is-on') && !reduced && !force) {
          hubDetail.classList.remove('swap'); void hubDetail.offsetWidth; hubDetail.classList.add('swap');
        }
        hub.classList.add('is-on');
      }
      shownHub = stepId;
    }
    /* card: the study */
    if (id !== shownRo || force) {
      fillReadout(st);
      if (st && readout.classList.contains('is-on') && !reduced && !force) {
        roDetail.classList.remove('swap'); void roDetail.offsetWidth; roDetail.classList.add('swap');
      }
      readout.classList.toggle('is-on', !!st);
      shownRo = id;
    }
    /* previous / next */
    roNav.classList.toggle('at-rest', !st);
    $('next-label').textContent = st ? 'Next' : 'First study';
    $('pos').textContent = st ? (studies.indexOf(st) + 1) + ' of ' + studies.length : '';
  }

  function select(id) {
    if (state.id === id) { return; }
    state.id = id;
    render();
  }
  function clear() { if (state.id) { state.id = null; render(); } }
  /* the previous or next study in loop order, wrapping round; from rest, the first */
  function neighbour(d) {
    var n = studies.length, i = state.id ? studies.indexOf(studyById[state.id]) : -1;
    if (i < 0) { return studies[d > 0 ? 0 : n - 1].id; }
    return studies[(i + d + n) % n].id;
  }

  var lastPointer = 'mouse';
  doc.addEventListener('pointerdown', function (e) { lastPointer = e.pointerType || 'mouse'; }, true);

  function wire(el, st) {
    el.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') { select(st.id); } });
    el.addEventListener('focus', function () { select(st.id); });
    el.addEventListener('click', function (e) {
      var touch = lastPointer === 'touch' || (hoverNone && lastPointer !== 'mouse');
      if (touch && state.id !== st.id) { e.preventDefault(); select(st.id); return; }
      select(st.id);
    });
  }

  /* index of the card */
  var ixList = $('ix-list');
  studies.forEach(function (st) {
    var li = h('li');
    var row;
    row = h('a', 'ix-row'); row.href = studyUrl(st);
    row.setAttribute('data-c', st.stage);
    var dot = h('span', 'dot'); dot.setAttribute('aria-hidden', 'true');
    row.appendChild(dot);
    row.appendChild(h('span', 'ix-name', st.short));
    row.appendChild(h('span', 'ix-status', SITE.status[st.status]));
    li.appendChild(row);
    ixList.appendChild(li);
    rowEls[st.id] = row;
  });

  studies.forEach(function (st) { wire(segEls[st.id].el, st); wire(rowEls[st.id], st); });

  stages.forEach(function (stg) {
    var g = stepEls[stg.id];
    g.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'touch') { return; }
      state.hoverStep = stg.id; render();
    });
    g.addEventListener('pointerleave', function () { state.hoverStep = null; render(); });
  });

  $('overview').addEventListener('click', function () { clear(); });
  $('prev').addEventListener('click', function () { select(neighbour(-1)); });
  $('next').addEventListener('click', function () { select(neighbour(1)); });
  /* arrow keys inside the stage: previous / next; focus on a segment or row moves along with the selection */
  $('stage').addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) { return; }
    var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) { return; }
    e.preventDefault();
    var id = neighbour(d), t = e.target;
    var onSeg = t.closest && t.closest('.seg'), onRow = t.closest && t.closest('.ix-row');
    select(id);
    if (onSeg) { segEls[id].el.focus(); } else if (onRow) { rowEls[id].focus(); }
  });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' || e.key === 'Esc') { clear(); } });
  /* a click on the empty page clears the selection */
  doc.addEventListener('click', function (e) {
    var t = e.target;
    if (t.closest && (t.closest('.seg, .step, .card, a, button, [tabindex]'))) { return; }
    clear();
  });

  /* ---------- studies, grouped by step ---------- */
  var groups = $('groups');
  stages.forEach(function (stg) {
    var sec = h('section', 'group');
    sec.setAttribute('data-c', stg.id);
    sec.setAttribute('aria-labelledby', 'g-' + stg.id);
    var head = h('div', 'g-head');
    var chev = h('span', 'g-chev'); chev.setAttribute('aria-hidden', 'true');
    head.appendChild(chev);
    var lab = h('h3', 'g-label', stg.label); lab.id = 'g-' + stg.id;
    head.appendChild(lab);
    head.appendChild(h('p', 'g-text', stg.text));
    sec.appendChild(head);
    var ul = h('ul', 'g-list');
    perStage[stg.id].forEach(function (st) {
      var li = h('li', 's-item'); li.id = 'study-' + st.id;
      li.appendChild(h('p', 's-kind', st.kind));
      var tt = h('h4', 's-title'), ta = h('a', null, st.title); ta.href = studyUrl(st);
      tt.appendChild(ta);
      li.appendChild(tt);
      li.appendChild(h('p', 's-sum', st.summary));
      var meta = h('p', 's-meta');
      var sl = statusLine(st);
      if (sl.length) { meta.appendChild(h('span', 's-status', sl.join(' · '))); }
      var cta = ctaFor(st);
      if (cta) {
        var act;
        if (st.link) { act = h('a', 's-act', cta); act.href = st.link; act.target = '_blank'; act.rel = 'noopener'; }
        else { act = h('span', 's-act is-pending', cta); }
        meta.appendChild(act);
      }
      li.appendChild(meta);
      ul.appendChild(li);
    });
    sec.appendChild(ul);
    groups.appendChild(sec);
  });

  /* ---------- publications ---------- */
  SITE.publications.forEach(function (p) {
    var li = h('li', 'pub');
    li.appendChild(h('p', 'pub-year', String(p.year)));
    var body = h('div', 'pub-body');
    var t = h('p', 'pub-title');
    if (p.link) {
      var a = h('a', null, p.title + ' ↗'); a.href = p.link; a.target = '_blank'; a.rel = 'noopener';
      t.appendChild(a);
    } else { t.textContent = p.title; }
    body.appendChild(t);
    body.appendChild(h('p', 'pub-authors', p.authors));
    body.appendChild(h('p', 'pub-venue', p.venue));
    if (!p.link) { body.appendChild(h('p', 'pub-pending', SITE.cta.pending)); }
    li.appendChild(body);
    $('pubs').appendChild(li);
  });
  SITE.inPreparation.forEach(function (txt) {
    var li = h('li', 'pub');
    li.appendChild(h('p', 'pub-year', ''));
    var body = h('div', 'pub-body');
    body.appendChild(h('p', 'pub-title', txt));
    li.appendChild(body);
    $('prep').appendChild(li);
  });

  /* ---------- contact, footer ---------- */
  var dl = $('contact-list');
  dl.appendChild(h('dt', null, 'Address'));
  dl.appendChild(h('dd', null, P.address));
  dl.appendChild(h('dt', null, 'Email'));
  var dd = h('dd'); var ma = h('a', null, P.email); ma.href = 'mailto:' + P.email; dd.appendChild(ma);
  dl.appendChild(dd);
  $('funding').textContent = SITE.funding;
  $('copyright').textContent = SITE.copyright;

  /* ---------- start ---------- */
  layout();
  var rt = null;
  if (window.ResizeObserver) {
    var ro = new ResizeObserver(function () { clearTimeout(rt); rt = setTimeout(layout, 60); }); ro.observe(svg); ro.observe($('card'));
  } else {
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(layout, 100); });
  }

  var m = /[?&]open=([^&#]+)/.exec(window.location.search);
  if (m) {
    var oid = decodeURIComponent(m[1]);
    if (studyById[oid]) { select(oid); }
  }
})();
