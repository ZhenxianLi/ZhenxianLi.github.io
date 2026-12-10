/* The language of the site: English, Chinese or French. Loaded in the head of both pages, before anything is built.
   The author writes and keeps the English; the Chinese and French follow it (tools/check_translations.sh).
   The language is taken, in this order, from ?lang=en|zh|fr in the address (and then remembered), from the
   visitor's earlier choice, from the browser (the first of Chinese, English, French in its list), else English.
   window.LANG gives the pages:
     code                'en' | 'zh' | 'fr'
     t                   the texts of the interface in that language
     site()              window.SITE, with the texts of window.SITE_ZH (shared/zh/content.js) or window.SITE_FR
                         (shared/fr/content.js) put in
     apply(root)         fills the elements marked data-i18n="key" (text) and data-i18n-<attribute>="key"
     loadDetails(ids, done)  loads shared/details/[zh/|fr/]<id>.js of each study, then calls done once (a missing
                         translation falls back to the English file; done is called after 4 s in any case)
     link(params, to)    the link to the same page in language `to`; params are put in its address
     switcher()          the language switch for the header of a page: EN · 中文 · FR, the current one marked
     relink(sw, params)  gives the links of a switch new params (e.g. { open: 'jnd' })
     restore()           after a change of language: the page goes back to where the visitor was reading
   French typography: the texts are written with an ordinary space before : ; ? ! and inside « »; the French
   texts are shown with non-breaking spaces there (frSpace), so that a line never starts with a colon. */
(function () {
  'use strict';
  var KEY = 'zl-lang', doc = document, root = doc.documentElement;
  var ORDER = ['en', 'zh', 'fr'];
  var LANGS = {
    en: { label: 'EN', html: 'en', title: 'English' },
    zh: { label: '中文', html: 'zh-CN', title: '中文' },
    fr: { label: 'FR', html: 'fr', title: 'Français' }
  };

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
      var l = String(list[i]).toLowerCase().slice(0, 2);
      if (LANGS.hasOwnProperty(l)) { return l; }
    }
    return 'en';
  }

  var code = param('lang');
  if (LANGS.hasOwnProperty(code)) { put('localStorage', KEY, code); }
  else {
    code = get('localStorage', KEY);
    if (!LANGS.hasOwnProperty(code)) { code = fromBrowser(); }
  }
  root.lang = LANGS[code].html;

  /* coming from the language switch: no entrance animation, and back to the same place */
  var back = get('sessionStorage', 'zl-switch');
  if (back !== null) { drop('sessionStorage', 'zl-switch'); root.classList.add('no-intro'); }

  var T = {
    en: {
      language: 'Language', portraitAlt: 'Portrait of Zhenxian Li',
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
      language: '语言', portraitAlt: 'Zhenxian Li 的肖像',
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
    },
    fr: {
      language: 'Langue', portraitAlt: 'Portrait de Zhenxian Li',
      researchLoop: 'Boucle de recherche', card: 'Étude', overview: 'Vue d’ensemble', goThrough: 'Parcourir les études',
      previous: 'Précédente', next: 'Suivante', firstStudy: 'Première étude',
      ixStudies: 'Études', ixStatus: 'État',
      studies: 'Études', publications: 'Publications', inPreparation: 'En préparation', contact: 'Contact',
      address: 'Adresse', email: 'Courriel',
      openStudy: 'Ouvrir l’étude →', paperShort: 'Article ↗', siteShort: 'Site ↗',
      openStudyAria: function (title) { return 'Ouvrir l’étude : ' + title; },
      newTab: function (web) { return (web ? 'Site' : 'Article') + ' (s’ouvre dans un nouvel onglet)'; },
      loopAria: function (labels) { return 'Boucle de recherche : ' + labels.join(', '); },
      stepOf: function (n, of) { return 'Étape ' + n + ' sur ' + of; },
      nStudies: function (n) { return n + (n === 1 ? ' étude' : ' études'); },
      stepAria: function (label, text, n) { return label + '. ' + text + ' ' + n + (n === 1 ? ' étude.' : ' études.'); },
      segAria: function (title, step, status) { return title + '. ' + step + '. ' + status.join('. ') + '.'; },
      pos: function (i, n) { return i + ' sur ' + n; },
      back: '← Boucle de recherche', backLoop: 'Retour à la boucle de recherche',
      prevArrow: '← Précédente', nextArrow: 'Suivante →', otherStudies: 'Autres études',
      wheelAria: 'Les neuf études de la boucle de recherche',
      studyAria: function (i, n, title, here) { return i + ' sur ' + n + ' : ' + title + (here ? ' (cette page)' : ''); },
      figAria: function (alt) { return 'Ouvrir la figure dans un nouvel onglet' + (alt ? ' : ' + alt : ''); },
      table: 'Tableau', keyFigures: 'Chiffres clés', references: 'Références', reference: 'Référence',
      readPaper: 'Lire l’article', detailsToFollow: 'Détails à venir.',
      unpublished: 'Les résultats de cette page proviennent d’un manuscrit en préparation et n’ont pas été évalués par les pairs.',
      indexTitle: 'Études', allStudies: 'Les neuf études de la boucle de recherche.',
      noStudy: function (id) { return 'Il n’y a pas d’étude à l’adresse « ' + id + ' ». Voici les neuf études de la boucle de recherche.'; }
    }
  };
  var t = T[code];

  /* French: a no-break space before :, a narrow no-break space before ; ? ! and inside « », and between a number
     and % (an ordinary space or a word joiner is not enough: Chrome may break after an ordinary space even before
     a colon; style.css gives the no-break space the width of a space, see :root:lang(fr)) */
  function frSpace(s) {
    return s.replace(/ :/g, ' :').replace(/ ([;?!»])/g, ' $1').replace(/« /g, '« ')
            .replace(/(\d) %/g, '$1 %');
  }
  var KEEP = { src: 1, link: 1, href: 1, basis: 1, id: 1 };     /* never texts */
  function frAll(o) {
    for (var k in o) {
      if (!o.hasOwnProperty(k) || KEEP[k]) { continue; }
      if (typeof o[k] === 'string') { o[k] = frSpace(o[k]); }
      else if (o[k] && typeof o[k] === 'object') { frAll(o[k]); }
    }
  }

  /* the translated texts over the English ones: same keys; lists of objects by id, other lists by position;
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
    if (!site) {
      var over = code === 'zh' ? window.SITE_ZH : code === 'fr' ? window.SITE_FR : null;
      site = over && window.SITE ? merge(window.SITE, over) : window.SITE;
      if (code === 'fr' && over) { frAll(site); }
    }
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
    function finish() {
      if (called) { return; }
      called = true;
      if (code === 'fr') { frAll(window.DETAILS); }
      done();
    }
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
      if (code !== 'en') { add('shared/details/' + code + '/' + encodeURIComponent(id) + '.js', function () { add(en); }); }
      else { add(en); }
    });
    if (!left) { finish(); }
    setTimeout(finish, 4000);
  }

  /* the same page in language `to`; params (e.g. { open: 'jnd' }) replace those of the address */
  function link(params, to) {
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
    q.lang = to;
    var parts = [];
    order.forEach(function (k) { if (q[k] != null) { parts.push(k + (q[k] === '' ? '' : '=' + q[k])); } });
    var path = window.location.pathname.split('/').pop() || '';
    return path + '?' + parts.join('&');
  }
  /* the language switch: the three languages, the current one marked; a click remembers where the visitor was */
  function switcher() {
    var box = doc.createElement('span');
    box.className = 'lang-sw';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', t.language);
    ORDER.forEach(function (c) {
      var L = LANGS[c], e;
      if (c === code) {
        e = doc.createElement('span');
        e.setAttribute('aria-current', 'true');
      } else {
        e = doc.createElement('a');
        e.href = link(null, c);
        e.hreflang = L.html;
        e.setAttribute('data-lang', c);
        e.addEventListener('click', function (ev) {
          if (ev.button || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) { return; }
          put('sessionStorage', 'zl-switch', String(Math.round(window.pageYOffset || 0)));
        });
      }
      e.className = 'lang-opt';
      e.lang = L.html;
      e.title = L.title;
      e.textContent = L.label;
      box.appendChild(e);
    });
    return box;
  }
  function relink(box, params) {
    Array.prototype.forEach.call(box.querySelectorAll('a[data-lang]'), function (a) {
      a.href = link(params, a.getAttribute('data-lang'));
    });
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
                  switcher: switcher, relink: relink, restore: restore };
})();
