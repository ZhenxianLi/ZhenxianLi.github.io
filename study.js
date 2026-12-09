/* The detail page of one study (study.html?id=<id>). Reads window.SITE (shared/content.js), loads
   shared/details/<id>.js with a script tag (works from file://, no fetch) and renders when it has loaded or failed.
   An unknown or missing id gives a list of the nine studies. No libraries, no requests beyond that script. */
(function () {
  'use strict';

  var SITE = window.SITE;
  var doc = document;
  var NS = 'http://www.w3.org/2000/svg';
  if (!SITE) { return; }

  var studies = SITE.studies.slice().sort(function (a, b) { return a.ring - b.ring; });
  var byId = {}, stageById = {};
  studies.forEach(function (s) { byId[s.id] = s; });
  SITE.stages.forEach(function (s) { stageById[s.id] = s; });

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
  function sv(tag, attrs, parent) {
    var e = doc.createElementNS(NS, tag);
    for (var k in attrs) { if (attrs.hasOwnProperty(k)) { e.setAttribute(k, attrs[k]); } }
    if (parent) { parent.appendChild(e); }
    return e;
  }
  function ext(a) { a.target = '_blank'; a.rel = 'noopener'; return a; }
  function pageOf(id) { return 'study.html?id=' + encodeURIComponent(id); }
  function statusText(st) {
    var parts = [];
    if (st.status === 'progress') { parts.push(SITE.status.progress); }
    else if (st.venue) { parts.push(st.venue); }
    if (st.note) { parts.push(st.note); }
    return parts.join(' · ');
  }
  function ctaText(st) { return (st.status === 'web' ? SITE.cta.web : SITE.cta.paper) + ' ↗'; }
  function dot(stage) { var d = h('span', 'sp-dot'); d.setAttribute('data-sp-c', stage); d.setAttribute('aria-hidden', 'true'); return d; }

  /* ---------- bar ---------- */
  var P = SITE.person;
  $('sp-name').textContent = P.name;

  var m = /[?&]id=([^&#]*)/.exec(window.location.search);
  var id = m ? decodeURIComponent(m[1]) : '';
  var st = byId[id];
  var main = $('sp-main');

  if (!st) { renderIndex(); return; }

  doc.title = st.title + ' · ' + P.name;
  doc.body.setAttribute('data-sp-step', st.stage);
  $('sp-back').href = 'index.html?open=' + encodeURIComponent(st.id);

  /* ---------- load the details ---------- */
  window.DETAILS = window.DETAILS || {};
  var done = false;
  function finish() {
    if (done) { return; }
    done = true;
    renderStudy(window.DETAILS[st.id] || null);
  }
  var tag = doc.createElement('script');
  tag.src = 'shared/details/' + encodeURIComponent(st.id) + '.js';
  tag.onload = finish;
  tag.onerror = finish;
  doc.body.appendChild(tag);
  setTimeout(finish, 4000);

  /* ---------- the small wheel (geometry of the home wheel, no lettering) ---------- */
  function wheel(cur) {
    var VB = 530, R_STUDY = [400, 500], R_STEP = [310, 380];
    var GAP = 1.6, STEP_GAP = 2.4, CHEV = 3.4, LIFT = 28;
    var QUARTER = { vehicle: 225, sound: 315, perception: 45, action: 135 };
    function r2(n) { return Math.round(n * 100) / 100; }
    function pt(r, a) { var t = a * Math.PI / 180; return r2(r * Math.sin(t)) + ' ' + r2(-r * Math.cos(t)); }
    function sector(r0, r1, a0, a1) {
      return 'M' + pt(r1, a0) + ' A' + r1 + ' ' + r1 + ' 0 0 1 ' + pt(r1, a1) +
        ' L' + pt(r0, a1) + ' A' + r0 + ' ' + r0 + ' 0 0 0 ' + pt(r0, a0) + ' Z';
    }
    function chevron(r0, r1, a0, a1, d) {
      var rm = (r0 + r1) / 2;
      return 'M' + pt(r1, a0) + ' A' + r1 + ' ' + r1 + ' 0 0 1 ' + pt(r1, a1) +
        ' L' + pt(rm, a1 + d) + ' L' + pt(r0, a1) +
        ' A' + r0 + ' ' + r0 + ' 0 0 0 ' + pt(r0, a0) + ' L' + pt(rm, a0 + d) + ' Z';
    }
    var svg = sv('svg', { 'class': 'sp-wheel-svg', viewBox: (-VB) + ' ' + (-VB) + ' ' + (2 * VB) + ' ' + (2 * VB),
      role: 'group', 'aria-label': 'The nine studies on the research loop' });
    var gSteps = sv('g', { 'aria-hidden': 'true' }, svg);
    SITE.stages.forEach(function (sg) {
      var a0 = QUARTER[sg.id] + STEP_GAP / 2, a1 = QUARTER[sg.id] + 90 - STEP_GAP / 2;
      sv('path', { 'class': 'sp-step' + (sg.id === cur.stage ? ' is-cur' : ''), 'data-sp-c': sg.id,
        d: chevron(R_STEP[0], R_STEP[1], a0, a1, CHEV) }, gSteps);
    });
    var per = {};
    studies.forEach(function (s) { (per[s.stage] = per[s.stage] || []).push(s); });
    studies.forEach(function (s) {
      var list = per[s.stage], i = list.indexOf(s), span = 90 / list.length;
      var a0 = QUARTER[s.stage] + i * span + GAP / 2, a1 = QUARTER[s.stage] + (i + 1) * span - GAP / 2;
      var on = s.id === cur.id, t = (a0 + a1) / 2 * Math.PI / 180;
      var a = sv('a', { 'class': 'sp-seg' + (on ? ' is-cur' : ''), href: pageOf(s.id), 'data-sp-c': s.stage,
        'aria-label': (s.ring + 1) + ' of ' + studies.length + ': ' + s.title + (on ? ' (this page)' : '') }, svg);
      if (on) { a.setAttribute('aria-current', 'page'); }
      sv('title', {}, a).textContent = s.title;
      sv('path', { d: sector(R_STUDY[0], R_STUDY[1], a0, a1),
        transform: on ? 'translate(' + r2(LIFT * Math.sin(t)) + ' ' + r2(-LIFT * Math.cos(t)) + ')' : '' }, a);
    });
    return svg;
  }

  /* ---------- head ---------- */
  function head(lead, det) {
    var sec = h('header', 'sp-head');
    var txt = h('div', 'sp-head-text');
    var line = h('p', 'sp-kicker');
    line.appendChild(h('span', 'sp-kicker-step', stageById[st.stage].label));
    line.appendChild(doc.createTextNode(' · ' + st.kind));
    txt.appendChild(line);
    txt.appendChild(h('h1', 'sp-title', st.title));
    var stat = statusText(st);
    if (stat) {
      var sl = h('p', 'sp-status');
      sl.appendChild(h('span', 'sp-status-dot' + (st.status === 'progress' ? ' is-hollow' : '')));
      sl.lastChild.setAttribute('aria-hidden', 'true');
      sl.appendChild(doc.createTextNode(stat));
      txt.appendChild(sl);
    }
    txt.appendChild(h('p', 'sp-lead', lead));
    if (st.link) {
      var b = ext(h('a', 'sp-btn', ctaText(st))); b.href = st.link;
      txt.appendChild(b);
    } else if (st.status === 'paper') {
      txt.appendChild(h('p', 'sp-pending', SITE.cta.pending));
    }
    sec.appendChild(txt);

    var fig = h('div', 'sp-wheel');
    fig.appendChild(wheel(st));
    fig.appendChild(h('p', 'sp-pos', (st.ring + 1) + ' of ' + studies.length));
    sec.appendChild(fig);
    return sec;
  }

  /* ---------- sections ---------- */
  function figure(f) {
    var fe = h('figure', 'sp-fig');
    fe.style.setProperty('--w', f.w + 'px');
    var a = ext(h('a', 'sp-fig-link')); a.href = f.src;
    a.setAttribute('aria-label', 'Open the figure in a new tab' + (f.alt ? ': ' + f.alt : ''));
    var img = h('img');
    img.src = f.src; img.width = f.w; img.height = f.h; img.alt = f.alt || ''; /* loaded at once: a page has at most about ten figures, and lazy loading left them blank in screenshots and prints */
    a.appendChild(img);
    fe.appendChild(a);
    if (f.caption) { fe.appendChild(h('figcaption', null, f.caption)); }
    return fe;
  }
  function table(t) {
    var wrap = h('div', 'sp-table-wrap');
    wrap.setAttribute('tabindex', '0');
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-label', t.caption || 'Table');
    var tb = h('table', 'sp-table');
    if (t.caption) { tb.appendChild(h('caption', null, t.caption)); }
    if (t.head && t.head.length) {
      var th = h('thead'), tr = h('tr');
      t.head.forEach(function (c) { var e = h('th', null, c); e.scope = 'col'; tr.appendChild(e); });
      th.appendChild(tr); tb.appendChild(th);
    }
    var body = h('tbody');
    (t.rows || []).forEach(function (r) {
      var tr2 = h('tr');
      r.forEach(function (c, i) {
        var e = h(i === 0 ? 'th' : 'td', null, c == null ? '' : String(c));
        if (i === 0) { e.scope = 'row'; }
        else if (String(c == null ? '' : c).length <= 26) { e.className = 'sp-nw'; }      /* short cells (numbers, intervals) stay on one line */
        tr2.appendChild(e);
      });
      body.appendChild(tr2);
    });
    tb.appendChild(body);
    wrap.appendChild(tb);
    return wrap;
  }
  function section(title, idx, fill) {
    var sec = h('section', 'sp-sec');
    var hid = 'sp-sec-' + idx;
    sec.setAttribute('aria-labelledby', hid);
    var ht = h('h2', 'sp-sec-h', title); ht.id = hid;
    sec.appendChild(ht);
    var body = h('div', 'sp-sec-body');
    fill(body);
    sec.appendChild(body);
    return sec;
  }

  /* ---------- foot ---------- */
  function foot() {
    var f = $('sp-foot');
    var n = studies.length, i = studies.indexOf(st);
    var prev = studies[(i - 1 + n) % n], next = studies[(i + 1) % n];
    var nav = h('nav', 'sp-nav');
    nav.setAttribute('aria-label', 'Other studies');
    function nb(s, dir) {
      var a = h('a', 'sp-nb sp-nb-' + dir); a.href = pageOf(s.id);
      a.rel = dir;
      a.appendChild(h('span', 'sp-nb-dir', dir === 'prev' ? '← Previous' : 'Next →'));
      var k = h('span', 'sp-nb-kind');
      k.appendChild(dot(s.stage));
      k.appendChild(doc.createTextNode(stageById[s.stage].label + ' · ' + s.kind));
      a.appendChild(k);
      a.appendChild(h('span', 'sp-nb-title', s.title));
      return a;
    }
    nav.appendChild(nb(prev, 'prev'));
    var back = h('a', 'sp-nav-loop', 'Back to the research loop');
    back.href = 'index.html?open=' + encodeURIComponent(st.id);
    nav.appendChild(back);
    nav.appendChild(nb(next, 'next'));
    f.appendChild(nav);
    fine(f);

    doc.addEventListener('keydown', function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented) { return; }
      var t = e.target, tn = t && t.tagName;
      if (tn === 'INPUT' || tn === 'TEXTAREA' || tn === 'SELECT' || (t && t.isContentEditable)) { return; }
      if (t && t.closest && t.closest('.sp-table-wrap')) { return; }   /* arrows scroll a wide table */
      if (e.key === 'ArrowLeft') { window.location.href = pageOf(prev.id); }
      else if (e.key === 'ArrowRight') { window.location.href = pageOf(next.id); }
    });
  }
  function fine(f) {
    var small = h('div', 'sp-fine');
    small.appendChild(h('p', null, SITE.funding));
    small.appendChild(h('p', null, SITE.copyright));
    f.appendChild(small);
  }

  /* ---------- the study ---------- */
  function renderStudy(D) {
    main.textContent = '';
    main.appendChild(head(D && D.lead ? D.lead : st.summary, D));

    if (!D) {
      var fb = h('div', 'sp-follow');
      fb.appendChild(h('p', null, 'Details to follow.'));
      main.appendChild(fb);
      foot();
      return;
    }
    if (D.basis === 'unpublished') {
      main.appendChild(h('p', 'sp-basis', 'Results on this page come from a manuscript in preparation and have not been peer reviewed.'));
    }
    if (D.facts && D.facts.length) {
      var ul = h('ul', 'sp-facts');
      ul.setAttribute('aria-label', 'Key figures');
      ul.style.setProperty('--n', D.facts.length);
      D.facts.forEach(function (f) {
        var li = h('li', 'sp-fact');
        li.appendChild(h('span', 'sp-fact-v', f.value));
        li.appendChild(h('span', 'sp-fact-l', f.label));
        ul.appendChild(li);
      });
      main.appendChild(ul);
    }
    var secs = h('div', 'sp-secs');
    (D.sections || []).forEach(function (s, k) {
      secs.appendChild(section(s.title, k, function (body) {
        (s.paragraphs || []).forEach(function (p) { body.appendChild(h('p', 'sp-p', p)); });
        if (s.figures && s.figures.length) {
          var row = h('div', 'sp-figs' + (s.figures.length > 1 ? ' is-multi' : ''));
          s.figures.forEach(function (f) { row.appendChild(figure(f)); });
          body.appendChild(row);
        }
        if (s.table) { body.appendChild(table(s.table)); }
      }));
    });
    if (D.references && D.references.length) {
      secs.appendChild(section(D.references.length > 1 ? 'References' : 'Reference', 'refs', function (body) {
        var ol = h('ol', 'sp-refs');
        D.references.forEach(function (r) {
          var li = h('li', 'sp-ref');
          li.appendChild(doc.createTextNode(r.text));
          if (r.link) {
            li.appendChild(doc.createTextNode(' '));
            var a = ext(h('a', 'sp-ref-link', (r.label || 'Read the paper') + ' ↗')); a.href = r.link;
            li.appendChild(a);
          }
          ol.appendChild(li);
        });
        body.appendChild(ol);
      }));
    }
    main.appendChild(secs);
    foot();
  }

  /* ---------- unknown or missing id ---------- */
  function renderIndex() {
    doc.title = 'Studies · ' + P.name;
    var sec = h('section', 'sp-index');
    sec.appendChild(h('h1', 'sp-index-h', 'Studies'));
    sec.appendChild(h('p', 'sp-index-note', id ? 'There is no study with the address “' + id + '”. These are the nine studies of the research loop.'
                                                : 'The nine studies of the research loop.'));
    var ol = h('ol', 'sp-index-list');
    studies.forEach(function (s) {
      var li = h('li');
      var a = h('a', 'sp-index-row'); a.href = pageOf(s.id);
      var k = h('span', 'sp-nb-kind');
      k.appendChild(dot(s.stage));
      k.appendChild(doc.createTextNode(stageById[s.stage].label + ' · ' + s.kind));
      a.appendChild(k);
      a.appendChild(h('span', 'sp-index-title', s.title));
      li.appendChild(a);
      ol.appendChild(li);
    });
    sec.appendChild(ol);
    main.appendChild(sec);
    fine($('sp-foot'));
  }
})();
