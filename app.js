/* The wheel: builds the page from window.SITE (shared/content.js) in the language that lang.js has chosen
   (window.LANG; Chinese texts from shared/zh/content.js). No libraries; the only requests are the detail files
   of the studies (their entries for the card), loaded by LANG.loadDetails in the page's language. */
(function () {
  'use strict';

  var L = window.LANG;
  var SITE = L && L.site();
  if (!SITE) { return; }
  var T = L.t;
  var NS = 'http://www.w3.org/2000/svg';
  var doc = document;
  var root = doc.documentElement;

  /* geometry in SVG units, outer radius R = 500, compass angles (0 = top, clockwise) */
  var VB = 530;
  var R_STUDY = [400, 500], R_STEP = [310, 380], R_HUB = 280;
  var GAP = 1.5, STEP_GAP = 2.4, CHEV = 3.4, LIFT = 17, STEP_LIFT = 12;
  var QUARTER = { vehicle: 225, sound: 315, perception: 45, action: 135 };

  var stages = SITE.stages.slice();
  var stageById = {};
  stages.forEach(function (s) { stageById[s.id] = s; });
  var studies = SITE.studies.slice().sort(function (a, b) { return a.ring - b.ring; });
  var studyById = {};
  studies.forEach(function (s) { studyById[s.id] = s; });

  /* ---------- helpers ---------- */
  function $(id) { return doc.getElementById(id); }
  /* text into an element; a number and its unit ("62 %", "1.65 mm", "100 km/h") are kept on one line */
  function fill(e, text) {
    var parts = String(text).split(/(\S*\d (?:%|mm|cm|km\/h|m\/s|dB\(A\)|dB|kHz|Hz|ms|sone|s)(?![A-Za-z0-9]))/);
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
    if (st.link) { return st.status === 'web' ? T.siteShort : T.paperShort; }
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
  L.apply(doc);                                   /* the fixed texts of index.html (data-i18n) */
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
  var langLi = h('li', 'lang-li'), langA = L.switcher();
  langLi.appendChild(langA);
  $('links').appendChild(langLi);
  var R = SITE.research;
  $('intro').textContent = R.intro;
  $('hint').textContent = hoverNone ? R.hintTouch : R.hintHover;      /* texts in shared/content.js */
  $('eyebrow').textContent = R.eyebrow;
  $('hub-label').textContent = R.label;
  $('hub-q').textContent = R.question;
  $('hub-note').textContent = R.note;

  /* ---------- wheel ---------- */
  var svg = $('wheel-svg');
  svg.setAttribute('aria-label', T.loopAria(stages.map(function (x) { return x.label; })));
  var defs = s('defs', {}, svg);
  var gSteps = s('g', { 'class': 'steps' }, svg);
  var gSegs = s('g', { 'class': 'segs' }, svg);
  var measureText = s('text', { 'class': 'measure', x: 0, y: 0, visibility: 'hidden', 'aria-hidden': 'true' }, svg);

  var segEls = {}, stepEls = {}, segGeo = {};
  var STAGGER = reduced ? 0 : 52;

  stages.forEach(function (st) {
    var a0 = QUARTER[st.id] + STEP_GAP / 2, a1 = QUARTER[st.id] + 90 - STEP_GAP / 2;
    var mine = studies.filter(function (x) { return x.stage === st.id; });
    /* a step is selected like a study, by hover, focus or tap; it has no page of its own */
    var g = s('g', { 'class': 'step', 'data-step': st.id, tabindex: '0', role: 'button',
      'aria-label': T.stepAria(st.label, st.text, mine.length) }, gSteps);
    var move = s('g', { 'class': 'step-move' }, g);
    var ap = s('g', { 'class': 'appear' }, move);
    ap.style.animationDelay = ((mine[0] ? mine[0].ring : 0) * STAGGER) + 'ms';
    s('path', { 'class': 'step-shape', d: chevron(R_STEP[0], R_STEP[1], a0, a1, CHEV) }, ap);
    var mid = (a0 + a1) / 2 + CHEV / 2;
    var id = 'arc-step-' + st.id;
    s('path', { id: id, d: arc((R_STEP[0] + R_STEP[1]) / 2, mid - 44, mid + 44, flipped(mid)), fill: 'none' }, defs);
    var t = s('text', { 'class': 'step-label', 'dominant-baseline': 'central' }, ap);
    var tp = s('textPath', { href: '#' + id, startOffset: '50%', 'text-anchor': 'middle' }, t);
    tp.textContent = st.label.toUpperCase();
    stepEls[st.id] = { el: g, move: move, mid: mid };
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
    el.setAttribute('aria-label', T.segAria(st.title, stageById[st.stage].label, statusLine(st)));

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
  /* two lines of about equal length, broken at a space or, in Chinese, at a zero-width space (U+200B) */
  function splitTwo(str) {
    var best = null, bestD = 1e9;
    for (var i = 1; i < str.length - 1; i++) {
      var c = str.charAt(i);
      if (c !== ' ' && c !== '\u200b') { continue; }
      var a = str.slice(0, i), b = str.slice(i + 1);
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
  var state = { id: null, step: null };          /* at most one of the two: a study or a step */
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
    var open = h('a', 'btn', T.openStudy); open.href = studyUrl(st);
    open.setAttribute('aria-label', T.openStudyAria(st.title));
    acts.appendChild(open);
    var ext = extFor(st);
    if (st.link) {
      var a = h('a', 'btn-q', ext); a.href = st.link; a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', T.newTab(st.status === 'web'));
      acts.appendChild(a);
    } else if (ext) {
      acts.appendChild(h('span', 'ro-pending', ext));
    }
    row.appendChild(acts);
    frag.appendChild(row);
    return frag;
  }
  /* a step in the card: what it is, and its studies, each opening its page */
  function roStepNodes(sg) {
    var frag = doc.createDocumentFragment();
    var mine = perStage[sg.id] || [];
    var line = h('p', 'ro-line');
    line.appendChild(h('span', 'ro-step', T.stepOf(sg.n, stages.length)));
    line.appendChild(doc.createTextNode(' · ' + T.nStudies(mine.length)));
    frag.appendChild(line);
    frag.appendChild(h('h2', 'ro-title', sg.label));
    frag.appendChild(h('p', 'ro-lead', sg.text));
    var ul = h('ul', 'ro-sts');
    mine.forEach(function (st) {
      var li = h('li');
      var a = h('a', 'ro-st'); a.href = studyUrl(st);
      var meta = h('span', 'ro-st-meta');
      var dot = h('span', 'dot' + (st.status === 'progress' ? ' is-hollow' : '')); dot.setAttribute('aria-hidden', 'true');
      meta.appendChild(dot);
      meta.appendChild(doc.createTextNode(st.kind + ' · ' + SITE.status[st.status]));
      a.appendChild(meta);
      a.appendChild(h('span', 'ro-st-title', st.title));
      a.appendChild(h('span', 'ro-st-sum', st.summary));
      li.appendChild(a);
      ul.appendChild(li);
    });
    frag.appendChild(ul);
    return frag;
  }
  function fillReadout(st, sg) {
    roDetail.textContent = '';
    if (st) { roDetail.setAttribute('data-c', st.stage); roDetail.appendChild(roNodes(st)); }
    else if (sg) { roDetail.setAttribute('data-c', sg.id); roDetail.appendChild(roStepNodes(sg)); }
    else { roDetail.removeAttribute('data-c'); }
  }
  /* the readout keeps the height of its longest study or step, so the index below never moves */
  function sizeReadout() {
    roDetail.style.minHeight = '';
    /* narrow layout: there is no index under the readout, so it takes its own height (no empty room on phones) */
    if (window.matchMedia('(max-width: 999px)').matches) return;
    var max = $('ro-rest').offsetHeight;
    studies.forEach(function (st) { fillReadout(st); max = Math.max(max, roDetail.offsetHeight); });
    stages.forEach(function (sg) { fillReadout(null, sg); max = Math.max(max, roDetail.offsetHeight); });
    roDetail.style.minHeight = max + 'px';
    fillReadout(state.id ? studyById[state.id] : null, state.step ? stageById[state.step] : null);
  }

  var shownHub = null, shownRo = null;
  function render(force) {
    var id = state.id, st = id ? studyById[id] : null;
    var sg = state.step ? stageById[state.step] : null;
    var stepId = sg ? sg.id : (st ? st.stage : null);
    svg.classList.toggle('has-sel', !!(st || sg));
    studies.forEach(function (x) {
      var e = segEls[x.id], on = x.id === id, inStep = !!sg && x.stage === sg.id;
      e.el.classList.toggle('is-sel', on);
      e.el.classList.toggle('in-step', inStep);
      var g = segGeo[x.id], t = g.mid * Math.PI / 180;
      e.move.setAttribute('transform', on ? 'translate(' + r2(LIFT * Math.sin(t)) + ' ' + r2(-LIFT * Math.cos(t)) + ')' : 'translate(0 0)');
      rowEls[x.id].classList.toggle('is-sel', on);
      rowEls[x.id].classList.toggle('in-step', inStep);
    });
    /* the step of the selection stays in colour; a selected step also moves out, like a study */
    stages.forEach(function (x) {
      var e = stepEls[x.id], lift = !!sg && x.id === sg.id, t = e.mid * Math.PI / 180;
      e.el.classList.toggle('is-step', x.id === stepId);
      e.el.classList.toggle('is-sel', lift);
      e.move.setAttribute('transform', lift ? 'translate(' + r2(STEP_LIFT * Math.sin(t)) + ' ' + r2(-STEP_LIFT * Math.cos(t)) + ')' : 'translate(0 0)');
    });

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
    /* card: the study or the step */
    var key = st ? 'study:' + id : (sg ? 'step:' + sg.id : null);
    if (key !== shownRo || force) {
      fillReadout(st, sg);
      if (key && readout.classList.contains('is-on') && !reduced && !force) {
        roDetail.classList.remove('swap'); void roDetail.offsetWidth; roDetail.classList.add('swap');
      }
      readout.classList.toggle('is-on', !!key);
      shownRo = key;
    }
    /* previous / next */
    roNav.classList.toggle('at-rest', !key);
    $('next-label').textContent = key ? T.next : T.firstStudy;
    $('pos').textContent = st ? T.pos(studies.indexOf(st) + 1, studies.length) : '';
    /* the language switch opens the other languages on the same selection */
    L.relink(langA, { open: id || state.step || null });
  }

  function select(id) {
    if (state.id === id && !state.step) { return; }
    state.id = id; state.step = null;
    render();
  }
  function selectStep(sid) {
    if (state.step === sid) { return; }
    state.step = sid; state.id = null;
    render();
  }
  function clear() { if (state.id || state.step) { state.id = null; state.step = null; render(); } }
  /* the previous or next study in loop order, wrapping round; from rest, the first; from a step, its first
     study (next) or the study before it (previous) */
  function neighbour(d) {
    var n = studies.length;
    if (state.step) {
      var f = studies.indexOf(perStage[state.step][0]);
      return d > 0 ? studies[f].id : studies[(f - 1 + n) % n].id;
    }
    var i = state.id ? studies.indexOf(studyById[state.id]) : -1;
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
    var g = stepEls[stg.id].el;
    g.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') { selectStep(stg.id); } });
    g.addEventListener('focus', function () { selectStep(stg.id); });
    g.addEventListener('click', function () { selectStep(stg.id); });
    g.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectStep(stg.id); }
    });
  });

  $('overview').addEventListener('click', function () { clear(); });
  $('prev').addEventListener('click', function () { select(neighbour(-1)); });
  $('next').addEventListener('click', function () { select(neighbour(1)); });
  /* arrow keys inside the stage: previous / next; focus on a segment or row moves along with the selection;
     on a step they go from step to step */
  $('stage').addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) { return; }
    var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) { return; }
    e.preventDefault();
    var t = e.target, onStep = t.closest && t.closest('.step');
    if (onStep) {
      var k = stages.indexOf(stageById[onStep.getAttribute('data-step')]);
      var nx = stages[(k + d + stages.length) % stages.length].id;
      selectStep(nx); stepEls[nx].el.focus();
      return;
    }
    var id = neighbour(d);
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

  /* ---------- research outside the PhD: one card per project ---------- */
  var O = SITE.other;
  $('other-h').textContent = O.heading;
  $('other-intro').textContent = O.intro;
  O.projects.forEach(function (p) {
    var c = h('article', 'o-card');
    c.appendChild(h('p', 'o-eyebrow', p.years + ' · ' + p.kind));
    c.appendChild(h('h3', 'o-title', p.title));
    var tx = h('p', 'o-text'); fill(tx, p.text); c.appendChild(tx);
    c.appendChild(h('p', 'o-team', p.team));
    var ls = h('p', 'o-links');
    p.links.forEach(function (l) {
      var a = h('a', 'o-pill', l.label + ' ↗'); a.href = l.href; a.target = '_blank'; a.rel = 'noopener';
      ls.appendChild(a);
    });
    c.appendChild(ls);
    $('other-grid').appendChild(c);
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
  dl.appendChild(h('dt', null, T.address));
  dl.appendChild(h('dd', null, P.address));
  dl.appendChild(h('dt', null, T.email));
  var dd = h('dd'); var ma = h('a', null, P.email); ma.href = 'mailto:' + P.email; dd.appendChild(ma);
  dl.appendChild(dd);
  $('funding').textContent = SITE.funding;
  $('copyright').textContent = SITE.copyright;

  /* ---------- start, once the card entries of the studies are in ---------- */
  L.loadDetails(studies.map(function (x) { return x.id; }), function () {
    layout();
    $('stage').classList.add('is-ready');
    var rt = null;
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(function () { clearTimeout(rt); rt = setTimeout(layout, 60); }); ro.observe(svg); ro.observe($('card'));
    } else {
      window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(layout, 100); });
    }

    var m = /[?&]open=([^&#]+)/.exec(window.location.search);
    if (m) {
      var oid = decodeURIComponent(m[1]);
      if (studyById[oid]) { select(oid); } else if (stageById[oid]) { selectStep(oid); }
    }
    L.restore();
  });
})();
