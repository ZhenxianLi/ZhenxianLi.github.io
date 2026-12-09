/* The language of the site, English or Chinese. Loaded in the head of both pages, before anything is built.
   The language is taken, in this order, from ?lang=en or ?lang=zh in the address (and then remembered),
   from the visitor's earlier choice, from the browser (Chinese when Chinese comes before English), else English.
   window.LANG gives the pages:
     code                'en' | 'zh'
     t                   the texts of the interface in that language
     site()              window.SITE, with the Chinese texts of window.SITE_ZH (shared/zh/content.js) put in for 'zh'
     apply(root)         fills the elements marked data-i18n="key" (text) and data-i18n-<attribute>="key"
     loadDetails(ids, done)  loads shared/details/[zh/]<id>.js of each study, then calls done once (a missing
                         Chinese file falls back to the English one; done is called after 4 s in any case)
     link(params)        the link to the same page in the other language; params are put in its address
     restore()           after a change of language: the page goes back to where the visitor was reading */
(function () {
  'use strict';
  var KEY = 'zl-lang', doc = document, root = doc.documentElement;

  function get(store, k) { try { return window[store].getItem(k); } catch (e) { return null; } }
  function put(store, k, v) { try { window[store].setItem(k, v); } catch (e) { /* storage blocked: no memory */ } }
  function drop(store, k) { try { window[store].removeItem(k); } catch (e) { /* nothing to do */ } }
  function param(name) {
    var m = new RegExp('[?&]' + name + '=([^&#]*)').exec(window.location.search);
    return m ? decodeURIComponent(m[1]) : null;
  }
  function fromBrowser() {
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var l = String(list[i]).toLowerCase();
      if (l.indexOf('zh') === 0) { return 'zh'; }
      if (l.indexOf('en') === 0) { return 'en'; }
    }
    return 'en';
  }

  var code = param('lang');
  if (code === 'en' || code === 'zh') { put('localStorage', KEY, code); }
  else {
    code = get('localStorage', KEY);
    if (code !== 'en' && code !== 'zh') { code = fromBrowser(); }
  }
  root.lang = code === 'zh' ? 'zh-CN' : 'en';

  /* coming from the language link: no entrance animation, and back to the same place */
  var back = get('sessionStorage', 'zl-switch');
  if (back !== null) { drop('sessionStorage', 'zl-switch'); root.classList.add('no-intro'); }

  var T = {
    en: {
      other: 'zh', otherLabel: '中文', otherLang: 'zh-CN', otherTitle: '中文版',
      portraitAlt: 'Portrait of Zhenxian Li',
      researchLoop: 'Research loop', card: 'Study', overview: 'Overview', goThrough: 'Go through the studies',
      previous: 'Previous', next: 'Next', firstStudy: 'First study',
      ixStudies: 'Studies', ixStatus: 'Status',
      studies: 'Studies', publications: 'Publications', inPreparation: 'In preparation', contact: 'Contact',
      address: 'Address', email: 'Email',
      openStudy: 'Open the study →', paperShort: 'Paper ↗', siteShort: 'Site ↗',
      openStudyAria: function (title) { return 'Open the study: ' + title; },
      newTab: function (web) { return (web ? 'Site' : 'Paper') + ' (opens in a new tab)'; },
      loopAria: function (labels) { return 'Research loop: ' + labels.join(', '); },
      stepOf: function (n, of) { return 'Step ' + n + ' of ' + of; },
      nStudies: function (n) { return n + (n === 1 ? ' study' : ' studies'); },
      stepAria: function (label, text, n) { return label + '. ' + text + ' ' + n + (n === 1 ? ' study.' : ' studies.'); },
      segAria: function (title, step, status) { return title + '. ' + step + '. ' + status.join('. ') + '.'; },
      pos: function (i, n) { return i + ' of ' + n; },
      /* study page */
      back: '← Research loop', backLoop: 'Back to the research loop',
      prevArrow: '← Previous', nextArrow: 'Next →', otherStudies: 'Other studies',
      wheelAria: 'The nine studies on the research loop',
      studyAria: function (i, n, title, here) { return i + ' of ' + n + ': ' + title + (here ? ' (this page)' : ''); },
      figAria: function (alt) { return 'Open the figure in a new tab' + (alt ? ': ' + alt : ''); },
      table: 'Table', keyFigures: 'Key figures', references: 'References', reference: 'Reference',
      readPaper: 'Read the paper', detailsToFollow: 'Details to follow.',
      unpublished: 'Results on this page come from a manuscript in preparation and have not been peer reviewed.',
      indexTitle: 'Studies', allStudies: 'The nine studies of the research loop.',
      noStudy: function (id) { return 'There is no study with the address “' + id + '”. These are the nine studies of the research loop.'; }
    },
    zh: {
      other: 'en', otherLabel: 'English', otherLang: 'en', otherTitle: 'English version',
      portraitAlt: 'Zhenxian Li 的肖像',
      researchLoop: '研究闭环', card: '研究', overview: '概览', goThrough: '逐项浏览研究',
      previous: '上一项', next: '下一项', firstStudy: '第一项研究',
      ixStudies: '研究', ixStatus: '状态',
      studies: '研究', publications: '发表论文', inPreparation: '撰写中', contact: '联系方式',
      address: '地址', email: '电子邮箱',
      openStudy: '查看研究 →', paperShort: '论文 ↗', siteShort: '网站 ↗',
      openStudyAria: function (title) { return '查看研究：' + title; },
      newTab: function (web) { return (web ? '网站' : '论文') + '（在新标签页中打开）'; },
      loopAria: function (labels) { return '研究闭环：' + labels.join('、'); },
      stepOf: function (n, of) { return '环节 ' + n + ' / ' + of; },
      nStudies: function (n) { return n + ' 项研究'; },
      stepAria: function (label, text, n) { return label + '。' + text + n + ' 项研究。'; },
      segAria: function (title, step, status) { return title + '。' + step + '。' + status.join('。') + '。'; },
      pos: function (i, n) { return i + ' / ' + n; },
      back: '← 研究闭环', backLoop: '返回研究闭环',
      prevArrow: '← 上一项', nextArrow: '下一项 →', otherStudies: '其他研究',
      wheelAria: '研究闭环上的九项研究',
      studyAria: function (i, n, title, here) { return '第 ' + i + ' 项，共 ' + n + ' 项：' + title + (here ? '（本页）' : ''); },
      figAria: function (alt) { return '在新标签页中打开图片' + (alt ? '：' + alt : ''); },
      table: '表格', keyFigures: '关键数据', references: '参考文献', reference: '参考文献',
      readPaper: '阅读论文', detailsToFollow: '详细内容待补充。',
      unpublished: '本页结果来自撰写中的论文，尚未经过同行评审。',
      indexTitle: '研究', allStudies: '研究闭环上的九项研究。',
      noStudy: function (id) { return '没有地址为“' + id + '”的研究。以下是研究闭环上的九项研究。'; }
    }
  };
  var t = T[code];

  /* the Chinese texts over the English ones: same keys; lists of objects by id, other lists by position;
     a key that the English does not have is ignored, so links, numbers and order always come from the English */
  function merge(base, over) {
    if (over == null) { return base; }
    if (Array.isArray(base)) {
      if (!Array.isArray(over)) { return base; }
      var byId = {};
      over.forEach(function (o) { if (o && o.id) { byId[o.id] = o; } });
      return base.map(function (b, i) { return merge(b, b && b.id ? byId[b.id] : over[i]); });
    }
    if (base && typeof base === 'object') {
      if (typeof over !== 'object') { return base; }
      var out = {};
      for (var k in base) { if (base.hasOwnProperty(k)) { out[k] = merge(base[k], over[k]); } }
      return out;
    }
    return typeof over === typeof base ? over : base;
  }
  var site = null;
  function siteFor() {
    if (!site) { site = code === 'zh' && window.SITE ? merge(window.SITE, window.SITE_ZH) : window.SITE; }
    return site;
  }

  function apply(node) {
    var attrs = ['aria-label', 'alt', 'title'];
    Array.prototype.forEach.call((node || doc).querySelectorAll('[data-i18n]'), function (e) {
      var v = t[e.getAttribute('data-i18n')];
      if (typeof v === 'string') { e.textContent = v; }
    });
    attrs.forEach(function (a) {
      Array.prototype.forEach.call((node || doc).querySelectorAll('[data-i18n-' + a + ']'), function (e) {
        var v = t[e.getAttribute('data-i18n-' + a)];
        if (typeof v === 'string') { e.setAttribute(a, v); }
      });
    });
  }

  function loadDetails(ids, done) {
    var left = ids.length, called = false;
    window.DETAILS = window.DETAILS || {};
    function finish() { if (!called) { called = true; done(); } }
    function one() { left -= 1; if (left <= 0) { finish(); } }
    function add(src, onFail) {
      var s = doc.createElement('script');
      s.src = src;
      s.onload = one;
      s.onerror = onFail || one;
      (doc.head || root).appendChild(s);
    }
    ids.forEach(function (id) {
      var en = 'shared/details/' + encodeURIComponent(id) + '.js';
      if (code === 'zh') { add('shared/details/zh/' + encodeURIComponent(id) + '.js', function () { add(en); }); }
      else { add(en); }
    });
    if (!left) { finish(); }
    setTimeout(finish, 4000);
  }

  /* the same page in the other language; params (e.g. { open: 'jnd' }) replace those of the address */
  function link(params) {
    var q = {}, order = [];
    window.location.search.replace(/^\?/, '').split('&').forEach(function (kv) {
      if (!kv) { return; }
      var i = kv.indexOf('='), k = i < 0 ? kv : kv.slice(0, i);
      if (!(k in q)) { order.push(k); }
      q[k] = i < 0 ? '' : kv.slice(i + 1);
    });
    params = params || {};
    for (var k in params) {
      if (!params.hasOwnProperty(k)) { continue; }
      if (!(k in q)) { order.push(k); }
      q[k] = params[k] == null ? null : encodeURIComponent(params[k]);
    }
    if (!('lang' in q)) { order.push('lang'); }
    q.lang = t.other;
    var parts = [];
    order.forEach(function (k) { if (q[k] != null) { parts.push(k + (q[k] === '' ? '' : '=' + q[k])); } });
    var path = window.location.pathname.split('/').pop() || '';
    return path + '?' + parts.join('&');
  }
  /* the language link: an <a> for the header of a page; on click it remembers where the visitor was */
  function switcher() {
    var a = doc.createElement('a');
    a.className = 'lang-sw';
    a.textContent = t.otherLabel;
    a.lang = t.otherLang;
    a.hreflang = t.otherLang;
    a.title = t.otherTitle;
    a.href = link();
    a.addEventListener('click', function (e) {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) { return; }
      put('sessionStorage', 'zl-switch', String(Math.round(window.pageYOffset || 0)));
    });
    return a;
  }
  function restore() {
    var y = back === null ? NaN : parseInt(back, 10);
    if (!(y > 0)) { return; }
    var sb = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, y);
    root.style.scrollBehavior = sb;
  }

  window.LANG = { code: code, t: t, site: siteFor, apply: apply, loadDetails: loadDetails, link: link,
                  switcher: switcher, restore: restore };
})();
