/* G-SHOT · interfaz: hojas, avisos, cartas, eventos, ruleta, perfiles, ajustes y juguetes */
(function () {
  'use strict';
  var G = window.G, S = G.S, $ = G.$, $$ = G.$$, esc = G.esc, rnd = G.rnd, pick = G.pick;
  var app = $('#app'), layer = $('#layer'), toastEl = $('#toast'), bgEl = $('#bg');
  G.app = app; G.layer = layer;

  /* ───────── iconos de interfaz ───────── */
  function I(d, extra) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || '') + '>' + d + '</svg>'; }
  var ic = G.ic = {
    back: I('<path d="M15 5l-7 7 7 7"/>'),
    next: I('<path d="M9 5l7 7-7 7"/>'),
    close: I('<path d="M6 6l12 12M18 6L6 18"/>'),
    gear: I('<circle cx="12" cy="12" r="3.2"/><path d="M19.4 13.5a7.7 7.7 0 0 0 0-3l2-1.6-2-3.4-2.4.9a7.6 7.6 0 0 0-2.6-1.5L14 2.5h-4l-.4 2.4A7.6 7.6 0 0 0 7 6.4l-2.4-.9-2 3.4 2 1.6a7.7 7.7 0 0 0 0 3l-2 1.6 2 3.4 2.4-.9a7.6 7.6 0 0 0 2.6 1.5l.4 2.4h4l.4-2.4a7.6 7.6 0 0 0 2.6-1.5l2.4.9 2-3.4Z"/>'),
    users: I('<circle cx="9" cy="8" r="3.4"/><path d="M2.8 20c.6-3.6 3.1-5.6 6.2-5.6s5.6 2 6.2 5.6"/><path d="M16 4.8a3.3 3.3 0 0 1 0 6.4M18 14.6c1.8.6 3 2.6 3.3 5.4"/>'),
    plus: I('<path d="M12 5v14M5 12h14"/>'),
    check: I('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    sound: I('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18.3 6.4a8.3 8.3 0 0 1 0 11.2"/>'),
    mute: I('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>'),
    timer: I('<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.5M9.5 2.5h5"/>'),
    eye: I('<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>'),
    trash: I('<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>'),
    refresh: I('<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4.5V11h-6.5"/>'),
    dice: I('<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>'),
    spark: I('<path d="M12 2.5l2.2 6.3 6.3 2.2-6.3 2.2L12 19.5l-2.2-6.3L3.5 11l6.3-2.2Z"/>'),
    heart: I('<path d="M12 20.5S3.5 15.6 3.5 9.6A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.6c0 6-8.5 10.9-8.5 10.9Z"/>'),
    bolt: I('<path d="M13.5 2 5 13.6h5.6L9.4 22 19 9.8h-5.7Z"/>'),
    info: I('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'),
    toy: I('<rect x="8.5" y="2.5" width="7" height="14" rx="3.5"/><path d="M12 16.5v5M9 21.5h6M10.5 6.5h3"/>'),
    map: I('<path d="M3.5 6.5l5-2.5 7 2.5 5-2.5v13.5l-5 2.5-7-2.5-5 2.5Z"/><path d="M8.5 4v13.5M15.5 6.5V20"/>'),
    flag: I('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
    home: I('<path d="M3.5 11 12 4l8.5 7M6 9.5V20h12V9.5"/>'),
    clock: I('<path d="M4 12.5a8 8 0 1 0 2.4-5.7"/><path d="M4 4.5v4h4"/><path d="M12 8v4.5l3 2"/>'),
    cards: I('<rect x="4" y="5.5" width="11" height="15" rx="2.5"/><path d="M9 3.5h8.5A2.5 2.5 0 0 1 20 6v12"/>'),
    help: I('<circle cx="12" cy="12" r="9"/><path d="M9.4 9.3a2.7 2.7 0 1 1 3.8 2.5c-.8.4-1.2.9-1.2 1.8v.4"/><path d="M12 17v.2"/>'),
    trophy: I('<path d="M8 3.5h8v5.5a4 4 0 0 1-8 0Z"/><path d="M8 5.5H5.2a3 3 0 0 0 3 4.2M16 5.5h2.8a3 3 0 0 1-3 4.2M12 13v4.5M8.5 21h7M9.5 17.5h5"/>'),
    glass: I('<path d="M6 3.5h12l-1.8 17H7.8Z"/><path d="M7.2 10h9.6"/>'),
    play: I('<path d="M7 4.5v15l12.5-7.5Z"/>')
  };

  /* iconos de cada tipo de carta */
  var KIC = {
    R: I('<path d="M13.5 2 5 13.6h5.6L9.4 22 19 9.8h-5.7Z"/>'),
    Q: I('<path d="M8.8 9a3.4 3.4 0 1 1 4.8 3.1c-1 .5-1.6 1.2-1.6 2.4v.5"/><path d="M12 18.6v.4"/>'),
    D: I('<path d="M4 20l8-8M20 20l-8-8M5 4l4 1 9 9-4 4-9-9Z" /><path d="M19 4l-1 4-9 9"/>'),
    T: I('<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2.5 19c.5-3.2 2.8-5 5.5-5s5 1.8 5.5 5M10.5 19c.5-3.2 2.8-5 5.5-5s5 1.8 5.5 5"/>'),
    J: I('<path d="M12 20.5S3.5 15.6 3.5 9.6A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.6c0 6-8.5 10.9-8.5 10.9Z"/>'),
    M: I('<path d="M8 13V6.5a1.5 1.5 0 0 1 3 0V12M11 11V4.5a1.5 1.5 0 0 1 3 0V12M14 11.5V6a1.5 1.5 0 0 1 3 0v8c0 4-2.5 7-6 7-2.5 0-4-1.2-5.5-3.5L3.8 15a1.6 1.6 0 0 1 2.6-1.8L8 15"/>'),
    H: I('<path d="M4 5.5h16v10H9l-5 4Z"/><path d="M8 9.5h8M8 12.5h5"/>'),
    B: I('<path d="M6 3.5h12l-1.8 17H7.8Z"/><path d="M7.2 10h9.6"/>'),
    Y: I('<path d="M7 11V5.5a1.5 1.5 0 0 1 3 0V11M10 10V4a1.5 1.5 0 0 1 3 0v6M13 10.5V5.5a1.5 1.5 0 0 1 3 0V12M16 11a1.5 1.5 0 0 1 3 0v3.5c0 4-2.7 6.5-6.5 6.5-2.8 0-4.4-1.3-6-3.8L4.6 14"/>'),
    P: I('<path d="M5 18h14l1.5-9-5 3.5L12 5l-3.5 7.5-5-3.5Z"/>'),
    W: I('<path d="M12 21v-7M12 14 5.5 5M12 14l6.5-9M3.5 7.5 5.5 5l2.6 1M20.5 7.5 18.5 5l-2.6 1"/>'),
    V: I('<path d="M12 3c-2 3-6 4.5-6 9a6 6 0 0 0 12 0c0-4.5-4-6-6-9Z"/>'),
    E: I('<path d="M12 2.5l2.2 6.3 6.3 2.2-6.3 2.2L12 19.5l-2.2-6.3L3.5 11l6.3-2.2Z"/>'),
    S: I('<path d="M4 6.5h16v9H9l-5 4Z"/><circle cx="9" cy="11" r=".8" fill="currentColor"/><circle cx="12" cy="11" r=".8" fill="currentColor"/><circle cx="15" cy="11" r=".8" fill="currentColor"/>'),
    K: I('<path d="M12 2.5l1.9 4.6 4.6-1.9-1.9 4.6 4.9 1.2-4.6 2.2 2.4 4.4-4.9-.9-.4 5-2.8-4.1-2.8 4.1-.4-5-4.9.9 2.4-4.4L2.6 11l4.9-1.2-1.9-4.6 4.6 1.9Z"/>'),
    X: I('<path d="M9.5 18h5M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.9.7 1.6 1.7 1.6 2.8v.4h4v-.4c0-1.1.7-2.1 1.6-2.8A6 6 0 0 0 12 3Z"/>')
  };
  G.KIC = KIC;

  /* ───────── fondo animado por modo ───────── */
  var THEMES = {
    home: ['#120e18', 'rgba(255,46,99,.32)', 'rgba(139,92,246,.30)'],
    previa: ['#1a0d14', 'rgba(255,46,99,.42)', 'rgba(255,138,0,.30)'],
    yonunca: ['#191307', 'rgba(255,201,60,.38)', 'rgba(255,107,53,.28)'],
    verdad: ['#0d1020', 'rgba(61,123,255,.40)', 'rgba(139,92,246,.34)'],
    probable: ['#1a1206', 'rgba(255,176,32,.40)', 'rgba(255,78,80,.28)'],
    salseo: ['#071613', 'rgba(20,200,168,.38)', 'rgba(34,197,94,.26)'],
    prefieres: ['#140b1c', 'rgba(236,72,153,.36)', 'rgba(6,182,212,.34)'],
    trivial: ['#0b0f1f', 'rgba(79,70,229,.42)', 'rgba(14,165,233,.32)'],
    bomba: ['#170909', 'rgba(239,68,68,.42)', 'rgba(255,138,0,.26)'],
    impostor: ['#0f0b18', 'rgba(124,58,237,.42)', 'rgba(20,20,20,.5)'],
    mezcla: ['#140b18', 'rgba(255,46,99,.36)', 'rgba(61,123,255,.32)'],
    mesa: ['#0b130e', 'rgba(34,197,94,.30)', 'rgba(250,204,21,.22)'],
    rusa: ['#120707', 'rgba(185,28,28,.45)', 'rgba(120,113,108,.3)'],
    pareja: ['#1a0710', 'rgba(244,63,94,.45)', 'rgba(236,72,153,.32)'],
    sutil: ['#1a0b12', 'rgba(251,113,133,.40)', 'rgba(244,114,182,.30)'],
    guarreo: ['#170718', 'rgba(219,39,119,.45)', 'rgba(147,51,234,.36)'],
    xxx: ['#170606', 'rgba(220,38,38,.48)', 'rgba(127,29,29,.5)'],
    bestia: ['#0d0404', 'rgba(185,28,28,.5)', 'rgba(234,179,8,.18)'],
    hot: ['#170610', 'rgba(244,63,94,.40)', 'rgba(168,85,247,.30)'],
    encaso: ['#170808', 'rgba(239,35,60,.42)', 'rgba(255,183,3,.24)'],
    cultura: ['#0a1020', 'rgba(14,165,233,.36)', 'rgba(250,204,21,.26)'],
    kingscup: ['#140c05', 'rgba(255,201,60,.34)', 'rgba(124,29,63,.40)']
  };
  var HOTT = ['pareja', 'sutil', 'guarreo', 'xxx', 'bestia', 'hot', 'conoces', 'cuerpo', 'vapareja', 'contrarreloj', 'dadopicante'], MESAT = ['mesa', 'rusa', 'kingscup', 'oca'];
  G.setTheme = function (t) {
    var th = THEMES[t] || THEMES.home;
    bgEl.style.setProperty('--bg0', th[0]); bgEl.style.setProperty('--b1', th[1]); bgEl.style.setProperty('--b2', th[2]);
    /* capa animada según el tipo de juego: luces de discoteca, humo rojo o motas doradas */
    var fam = HOTT.indexOf(t) >= 0 ? 'hot' : MESAT.indexOf(t) >= 0 ? 'mesa' : 'fiesta';
    var fx = bgEl.querySelector('.fx');
    if (!fx) { fx = document.createElement('div'); bgEl.appendChild(fx); }
    if (fx.dataset.f !== fam) { fx.dataset.f = fam; fx.className = 'fx f-' + fam; fx.innerHTML = '<i class="fx1"></i><i class="fx2"></i><i class="fx3"></i>'; }
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', '#000000');
  };

  /* ───────── aviso corto ───────── */
  var tT;
  G.toast = function (msg) { toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(tT); tT = setTimeout(function () { toastEl.classList.remove('on'); }, 2400); };

  /* ───────── hojas y ventanas ───────── */
  var layerTok = 0, onCloseFn = null;
  G.sheet = function (html, opt) {
    opt = opt || {};
    var tok = ++layerTok;
    onCloseFn = null;
    layer.innerHTML = '<div class="scrim"></div><section class="sheet ' + (opt.cls || '') + '" role="dialog" aria-modal="true">' + html + '</section>';
    layer.classList.add('on');
    var sh = $('.sheet', layer);
    $('.scrim', layer).addEventListener('click', function () { if (!opt.locked) G.closeLayer(); });
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (tok === layerTok) layer.classList.add('in'); }); });
    onCloseFn = opt.onClose || null;
    return sh;
  };
  G.closeLayer = function (instant) {
    if (!layer.classList.contains('on')) return;
    var f = onCloseFn; onCloseFn = null;
    var tok = ++layerTok;
    layer.classList.remove('in');
    var done = function () { if (tok !== layerTok) return; layer.classList.remove('on'); layer.innerHTML = ''; };
    if (instant) done(); else setTimeout(done, 230);
    if (f) f();
  };
  G.modal = function (o) {
    return new Promise(function (res) {
      var bs = o.buttons || [{ label: 'Vale', value: true, cls: 'pri' }];
      var html = (o.icon ? '<div class="micon">' + o.icon + '</div>' : '') + '<h2 class="mtitle">' + (o.title || '') + '</h2>' + (o.html ? '<div class="mbody">' + o.html + '</div>' : '') +
        '<div class="acts' + (bs.length > 2 ? ' col' : '') + '">' + bs.map(function (b, i) { return '<button type="button" class="btn ' + (b.cls || 'ghostb') + '" data-i="' + i + '">' + b.label + '</button>'; }).join('') + '</div>';
      var sh = G.sheet(html, { cls: 'modal ' + (o.cls || ''), locked: o.locked, onClose: function () { res(o.dismiss); } });
      $$('.acts .btn', sh).forEach(function (b) {
        b.addEventListener('click', function () { SFX.tap(); onCloseFn = null; G.closeLayer(); res(bs[+b.dataset.i].value); });
      });
      if (o.after) o.after(sh);
    });
  };

  /* ───────── confeti ───────── */
  G.confetti = function (n, colors) {
    var cv = document.createElement('canvas'); cv.className = 'confetti';
    document.body.appendChild(cv);
    var dpr = Math.min(2, window.devicePixelRatio || 1), W = cv.width = innerWidth * dpr, H = cv.height = innerHeight * dpr, g = cv.getContext('2d');
    var cols = colors || ['#ff2e63', '#ffc93c', '#8b5cf6', '#14c8a8', '#3d7bff', '#ffffff', '#ff7a2f'];
    var ps = [];
    for (var i = 0; i < (n || 140); i++) ps.push({ x: W / 2 + (Math.random() - 0.5) * W * 0.3, y: H * 0.42, vx: (Math.random() - 0.5) * 26 * dpr, vy: (-Math.random() * 24 - 8) * dpr, r: (4 + Math.random() * 6) * dpr, a: Math.random() * 6, va: (Math.random() - 0.5) * 0.4, c: pick(cols), s: Math.random() < 0.5 });
    var t0 = performance.now();
    (function f(t) {
      var k = (t - t0) / 1000; g.clearRect(0, 0, W, H);
      ps.forEach(function (p) { p.vy += 0.9 * dpr; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.a += p.va; g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.globalAlpha = Math.max(0, 1 - k / 2.6); g.fillStyle = p.c; if (p.s) g.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); else { g.beginPath(); g.arc(0, 0, p.r / 2.4, 0, 6.3); g.fill(); } g.restore(); });
      if (k < 2.6) requestAnimationFrame(f); else cv.remove();
    })(t0);
  };

  /* ───────── texto que cabe siempre (sin scroll) ───────── */
  G.fitText = function (box, el, max, min) {
    if (!box || !el) return;
    max = max || 34; min = min || 13;
    var lo = min, hi = max, best = min;
    el.style.fontSize = hi + 'px';
    if (box.scrollHeight <= box.clientHeight + 1 && box.scrollWidth <= box.clientWidth + 1) return;
    for (var i = 0; i < 9; i++) {
      var mid = (lo + hi) / 2;
      el.style.fontSize = mid + 'px';
      if (box.scrollHeight <= box.clientHeight + 1 && box.scrollWidth <= box.clientWidth + 1) { best = mid; lo = mid; } else hi = mid;
    }
    el.style.fontSize = best + 'px';
  };

  /* ───────── temporizador de las cartas ───────── */
  var activeTimer = null;
  G.stopTimer = function () { if (activeTimer) { activeTimer.stop(); activeTimer = null; } };
  function timerChip(secs) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'tmr';
    var label = secs >= 60 ? (secs % 60 ? Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0') : (secs / 60) + ' min') : secs + ' s';
    b.innerHTML = '<svg viewBox="0 0 36 36" class="ring"><circle cx="18" cy="18" r="15.5"/><circle class="pr" cx="18" cy="18" r="15.5"/></svg><span class="tl">' + ic.timer + label + '</span>';
    var raf = 0, t0 = 0, run = false;
    function fmt(s) { s = Math.ceil(s); return s >= 60 ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : s + ''; }
    function stop() { run = false; cancelAnimationFrame(raf); b.classList.remove('run'); b.style.setProperty('--p', 0); $('.tl', b).innerHTML = ic.timer + label; }
    var lastSec = -1;
    function step(t) {
      var left = secs - (t - t0) / 1000;
      b.style.setProperty('--p', Math.min(1, 1 - left / secs));
      var s = Math.ceil(left);
      if (s !== lastSec) { lastSec = s; $('.tl', b).textContent = fmt(Math.max(0, left)); if (s <= 5 && s > 0) SFX.beep(false); }
      if (left <= 0) { run = false; b.classList.remove('run'); b.classList.add('done'); $('.tl', b).textContent = '¡Tiempo!'; SFX.alarm(); activeTimer = null; return; }
      raf = requestAnimationFrame(step);
    }
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      if (run) { stop(); activeTimer = null; return; }
      G.stopTimer();
      b.classList.remove('done'); run = true; b.classList.add('run'); t0 = performance.now(); lastSec = -1; SFX.beep(true);
      activeTimer = { stop: stop };
      raf = requestAnimationFrame(step);
    });
    return b;
  }
  G.timerChip = timerChip;

  /* ───────── la carta ───────── */
  var LABEL = { R: 'Reto', Q: 'Pregunta', D: 'Duelo', T: 'Para todos', J: 'Juntos', M: 'Mímica', H: 'Anécdota', B: 'Trago' };
  G.LABEL = LABEL;
  /* «Hecho» o «Bebe»: lo que ha pasado con la carta (cuenta para los premios) */
  function trackHTML(c) {
    var q = c.it && (c.it.type === 'Q' || c.it.type === 'S'), na = c.A && c.A.noAlc;
    var amount = na ? G.sorbosTxt(true).replace(' sin alcohol', '') : G.sipsTxt(true);
    return '<div class="trkb"><button type="button" class="tk ok' + (c.mark === 'ok' ? ' on' : '') + '" data-v="ok">' + ic.check + '<span>' + (q ? 'Contesta' : 'Hecho') + '</span></button>' +
      '<button type="button" class="tk ko' + (na ? ' na' : '') + (c.mark === 'ko' ? ' on' : '') + '" data-v="ko">' + ic.glass + '<span>Bebe ' + amount + '</span></button></div>';
  }
  G.cardEl = function (c) {
    var el = document.createElement('article');
    el.className = 'card t-' + (c.theme || 'previa') + ' k-' + (c.kind || 'text') + (c.gold ? ' gold' : '');
    var trk = c.track && G.night && G.night.get();
    var right = c.reader ? '<span class="krd">' + (c.readerLabel || 'Lee') + ' ' + G.pill(c.reader) + '</span>' : (c.src && !(trk && c.timer) ? '<span class="ksrc">' + esc(c.src) + '</span>' : '');
    var kt = c.icon || (c.it && c.it.type) || 'R', ill = window.GA && GA.card ? GA.card(kt) : '';
    var head = '<header class="khd"><span class="kic' + (ill ? ' ill' : '') + '">' + (ill || KIC[kt] || KIC.R) + '</span><span class="klb">' + esc(c.label || '') + '</span>' + right + '</header>';
    var body = '';
    if (c.kind === 'choice') {
      body = '<div class="cbody"><p class="ctext">' + c.html + '</p></div><div class="choice">' + c.choices.map(function (ch, i) {
        return '<button type="button" class="chb ' + ch.cls + '" data-i="' + i + '"' + (ch.disabled ? ' disabled' : '') + '><span class="chi">' + ch.icon + '</span><b>' + ch.label + '</b>' + (ch.note ? '<small>' + ch.note + '</small>' : '') + '</button>';
      }).join('') + '</div>';
    } else if (c.kind === 'prefer') {
      body = '<div class="cbody pref"><div class="po a"><span>A</span><p>' + esc(c.a) + '</p></div><div class="vs">VS</div><div class="po b"><span>B</span><p>' + esc(c.b) + '</p></div></div>';
    } else if (c.kind === 'trivia') {
      body = '<div class="cbody tq"><p class="ctext">' + esc(c.q) + '</p></div><div class="opts">' + c.opts.map(function (o, i) { return '<button type="button" class="opt" data-i="' + i + '"><i>' + 'ABCD'[i] + '</i><span>' + esc(o) + '</span></button>'; }).join('') + '</div><div class="tres" hidden></div>';
    } else if (c.kind === 'mimic') {
      body = '<div class="cbody"><p class="ctext">' + c.html + '</p></div><button type="button" class="hid"><span class="hw">' + esc(c.word) + '</span><span class="hh">' + ic.eye + 'Mantén pulsado para verlo (que no miren)</span></button>';
    } else {
      body = '<div class="cbody"><p class="ctext">' + c.html + '</p></div>';
    }
    var foot = '<footer class="cft' + (trk ? ' trk' : '') + '">' + (trk ? trackHTML(c) : c.foot ? '<span class="pass">' + c.foot + '</span>' : '<span></span>') + '</footer>';
    el.innerHTML = '<div class="cbg"><span class="cwm">' + (KIC[c.icon || (c.it && c.it.type) || 'R'] || KIC.R) + '</span></div><div class="cin">' + head + body + foot + '</div>';
    if (c.timer) (trk ? $('.khd', el) : $('.cft', el)).appendChild(timerChip(c.timer));
    if (trk) $$('.tk', el).forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var v = b.dataset.v;
        G.night.mark(c, v, G.sipsN(true));
        $$('.tk', el).forEach(function (x) { x.classList.toggle('on', x === b); });
        if (v === 'ok') SFX.good(); else SFX.pop();
        b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 260 });
        if (c.onMarked) c.onMarked(v);
      });
    });
    if (c.kind === 'choice') $$('.chb', el).forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); SFX.pop(); c.choices[+b.dataset.i].go(); }); });
    if (c.kind === 'trivia') {
      $$('.opt', el).forEach(function (b) {
        b.addEventListener('click', function (e) {
          e.stopPropagation();
          if (c.answered != null) return;
          c.answered = +b.dataset.i;
          var ok = c.answered === c.ok;
          $$('.opt', el).forEach(function (x, i) { x.classList.add(i === c.ok ? 'ok' : (i === c.answered ? 'ko' : 'off')); });
          var r = $('.tres', el); r.hidden = false;
          r.innerHTML = ok ? '<b>¡Correcto!</b> ' + G.render('{A} reparte {S}.', { A: c.A }) : '<b>¡Fallo!</b> ' + G.render('{A} bebe {S}.', { A: c.A });
          r.className = 'tres ' + (ok ? 'ok' : 'ko');
          if (ok) { SFX.good(); } else SFX.bad();
          if (c.onAnswer) c.onAnswer(ok);
          if (G.night && G.night.get()) G.night.mark(c, ok ? 'ok' : 'ko', ok ? 0 : G.sipsN(false));
          refit(el);
        });
      });
      if (c.answered != null) setTimeout(function () { $$('.opt', el).forEach(function (x, i) { x.classList.add(i === c.ok ? 'ok' : (i === c.answered ? 'ko' : 'off')); }); }, 0);
    }
    if (c.kind === 'mimic') {
      var h = $('.hid', el);
      var showW = function (e) { e.preventDefault(); e.stopPropagation(); h.classList.add('on'); };
      var hideW = function () { h.classList.remove('on'); };
      h.addEventListener('pointerdown', showW); h.addEventListener('pointerup', hideW); h.addEventListener('pointerleave', hideW); h.addEventListener('pointercancel', hideW);
      h.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    }
    return el;
  };
  function refit(el) {
    var w = el.clientWidth || 320;
    if (el.classList.contains('k-prefer')) { $$('.po', el).forEach(function (po) { G.fitText(po, $('p', po), Math.max(16, Math.min(30, w * 0.072)), 12); }); return; }
    var box = $('.cbody', el), t = $('.ctext', el);
    if (!box || !t) return;
    var max = Math.max(20, Math.min(46, w * 0.112)), min = 12;
    if (el.classList.contains('k-trivia')) max = Math.min(max, w * 0.078);
    if (el.classList.contains('k-choice')) max = Math.min(max, w * 0.1);
    G.fitText(box, t, max, min);
  }
  G.refit = refit;

  /* ───────── esqueleto de pantalla de juego ───────── */
  /* tras salir de un juego, el tablero 3D se cambia por esto: cualquier llamada pendiente se queda quieta y no rompe nada */
  G.halted = function () {
    var never = function () { return new Promise(function () {}); };
    return typeof Proxy === 'function' ? new Proxy({}, { get: function () { return never; } }) : null;
  };
  G.shell = function (o) {
    G.stopTimer();
    G.closeLayer(true);
    if (G.onLeave) { var f = G.onLeave; G.onLeave = null; try { f(); } catch (e) {} }
    app.innerHTML = '<div class="screen game t-' + o.theme + '">' +
      '<header class="top"><button type="button" class="ib back" aria-label="Volver">' + ic.back + '</button>' +
      '<div class="ttl"><b>' + esc(o.title) + '</b><small>' + (o.sub || '') + '</small></div>' +
      (o.finish ? '<button type="button" class="fin" aria-label="Finalizar partida y ver premios">' + ic.trophy + '<span>Finalizar</span></button>' : '') +
      (o.players === false ? '' : '<button type="button" class="ib ppl" aria-label="Jugadores">' + ic.users + '</button>') +
      (o.gear === false ? '' : '<button type="button" class="ib gear" aria-label="Ajustes del juego">' + ic.gear + '</button>') + '</header>' +
      '<main class="stage"></main><footer class="ctrls"></footer></div>';
    G.setTheme(o.theme);
    var root = $('.screen', app);
    /* que el título se lea entero: primero se encoge un poco y, si aun así no cabe, pasa a dos líneas */
    function fitTitle() {
      var t = $('.ttl', root), b = $('.ttl b', root); if (!b || !root.isConnected) return;
      t.classList.remove('two'); b.style.fontSize = '';
      var fs = parseFloat(getComputedStyle(b).fontSize);
      while (b.scrollWidth > b.clientWidth + 1 && fs > 14) { fs -= 0.5; b.style.fontSize = fs + 'px'; }
      if (b.scrollWidth > b.clientWidth + 1) { b.style.fontSize = ''; t.classList.add('two'); }
    }
    requestAnimationFrame(fitTitle);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTitle);
    window.addEventListener('resize', fitTitle);
    if (o.finish && G.night) G.night.start(o.mode);
    function finish() { if (o.onFinish) o.onFinish(); else G.finishNight({ mode: o.mode, title: o.title }); }
    function exit() {
      if (o.confirmExit) G.modal({ title: '¿Salir de la partida?', html: o.confirmExit === true ? 'Se perderá cómo va el tablero.' : o.confirmExit, buttons: [{ label: 'Seguir jugando', value: false }, { label: 'Salir', value: true, cls: 'pri' }] }).then(function (v) { if (v) G.home(); });
      else G.home();
    }
    $('.back', root).addEventListener('click', function () {
      SFX.tap();
      if (o.finish && G.leaveGame) G.leaveGame(o).then(function (v) { if (v === 'prizes') finish(); else if (v === 'few') exit(); else if (v === 'out') G.home(); });
      else exit();
    });
    if ($('.fin', root)) $('.fin', root).addEventListener('click', function () {
      SFX.tap();
      var n = G.night && G.night.get();
      if (n && !n.cards && !o.onFinish) { G.toast('Jugad alguna carta antes de los premios'); return; }
      finish();
    });
    if ($('.gear', root)) $('.gear', root).addEventListener('click', function () { SFX.tap(); if (o.onGear) o.onGear(); });
    if ($('.ppl', root)) $('.ppl', root).addEventListener('click', function () { SFX.tap(); G.playersSheet(o.onPlayers); });
    return { root: root, stage: $('.stage', root), ctrls: $('.ctrls', root), sub: function (t) { $('.ttl small', root).innerHTML = t; } };
  };

  /* ───────── juego de cartas con deslizamiento (derecha = siguiente, izquierda = anterior) ───────── */
  G.deckGame = function (o) {
    if (o.finish == null) o.finish = true;
    var sh = G.shell(o);
    var deck = document.createElement('div');
    deck.className = 'deck';
    deck.innerHTML = '<div class="ghost g2"></div><div class="ghost g1"></div>';
    sh.stage.appendChild(deck);
    sh.ctrls.innerHTML = '<button type="button" class="btn ghostb prev" aria-label="Carta anterior">' + ic.back + '<span>Anterior</span></button>' +
      '<button type="button" class="btn pri next" aria-label="Siguiente carta"><span>' + (o.nextLabel || 'Siguiente') + '</span>' + ic.next + '</button>';
    var hist = [], pos = -1, cur = null, busy = false, count = 0;
    var nextEvent = 6 + rnd(6);
    var ctl = { hist: hist, sh: sh };

    function place(card, dir, fromX) {
      G.stopTimer();
      var old = cur;
      var el = G.cardEl(card);
      card.onMarked = function () { setTimeout(function () { if (cur === el && !busy) forward(); }, 420); };
      if (G.room && G.room.hosting()) { G.room.card(card); G.room.probable(card, el); }
      deck.appendChild(el);
      cur = el;
      refit(el);
      if (old) {
        var ox = dir >= 0 ? 1 : -1;
        old.style.pointerEvents = 'none';
        var start = fromX || 0;
        old.animate([{ transform: 'translateX(' + start + 'px) rotate(' + start / 22 + 'deg)', opacity: 1 }, { transform: 'translateX(' + ox * (deck.clientWidth + 80) + 'px) rotate(' + ox * 18 + 'deg)', opacity: 0.2 }], { duration: 320, easing: 'cubic-bezier(.3,.6,.4,1)' }).onfinish = function () { old.remove(); };
      }
      if (dir >= 0) el.animate([{ transform: 'perspective(1200px) scale(.9) translateY(14px) rotateY(-28deg)', opacity: 0 }, { transform: 'perspective(1200px) scale(1.02) rotateY(4deg)', opacity: 1, offset: 0.7 }, { transform: 'perspective(1200px) scale(1) rotateY(0)', opacity: 1 }], { duration: 430, easing: 'cubic-bezier(.2,.8,.3,1)' });
      else el.animate([{ transform: 'translateX(-40%) rotate(-8deg)', opacity: 0 }, { transform: 'translateX(0) rotate(0)', opacity: 1 }], { duration: 340, easing: 'cubic-bezier(.2,.8,.3,1)' });
      if (o.onShow) o.onShow(card, el);
      updateCtl();
    }
    function updateCtl() { $('.prev', sh.ctrls).disabled = pos <= 0; }

    async function forward(fromX) {
      if (busy) return;
      if (pos < hist.length - 1) { pos++; SFX.swipe(); place(hist[pos], 1, fromX); return; }
      busy = true;
      try {
        count++;
        if (o.event && S.events !== false && G.cfg(o.mode).events !== false && count >= nextEvent) {
          nextEvent = count + 7 + rnd(7);
          var ev = o.event();
          if (ev) { if (cur) cur.animate([{ opacity: 1 }, { opacity: 0.35 }], { duration: 200, fill: 'forwards' }); await G.runEvent(ev); }
        }
        var c = o.next(ctl);
        if (!c) return;
        hist.push(c); if (hist.length > 80) hist.shift();
        pos = hist.length - 1;
        if (G.night) G.night.seen(c);
        SFX.swipe();
        place(c, 1, fromX);
      } finally { busy = false; }
    }
    function back(fromX) {
      if (busy) return;
      if (pos <= 0) { if (cur) cur.animate([{ transform: 'translateX(' + (fromX || 0) + 'px)' }, { transform: 'translateX(0)' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.3,1)' }); G.toast('Es la primera carta'); return; }
      pos--; SFX.swipe();
      place(hist[pos], -1, fromX);
    }
    ctl.forward = forward; ctl.back = back;
    ctl.replace = function (card) { hist[pos] = card; if (G.night) G.night.seen(card); SFX.flip(); place(card, 1); };
    ctl.current = function () { return hist[pos]; };
    ctl.redraw = function () { if (pos >= 0 && hist[pos] && hist[pos].redraw) { hist[pos] = hist[pos].redraw(); place(hist[pos], 1); } };
    ctl.restart = function () { hist.length = 0; pos = -1; forward(); };

    $('.next', sh.ctrls).addEventListener('click', function () { SFX.tap(); forward(); });
    $('.prev', sh.ctrls).addEventListener('click', function () { SFX.tap(); back(); });

    /* deslizar */
    var sx = 0, sy = 0, dx = 0, drag = false, pid = null, axis = null;
    deck.addEventListener('pointerdown', function (e) {
      if (busy || !cur || e.button > 0) return;
      if (e.target.closest('button, .hid')) return;
      sx = e.clientX; sy = e.clientY; dx = 0; drag = true; axis = null; pid = e.pointerId;
    });
    deck.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== pid || !cur) return;
      var mx = e.clientX - sx, my = e.clientY - sy;
      if (!axis) { if (Math.abs(mx) > 8 || Math.abs(my) > 8) { axis = Math.abs(mx) > Math.abs(my) ? 'x' : 'y'; if (axis === 'x') { try { deck.setPointerCapture(pid); } catch (er) {} } } else return; }
      if (axis !== 'x') return;
      dx = mx;
      cur.style.transition = 'none';
      cur.style.transform = 'translateX(' + dx + 'px) rotate(' + dx / 22 + 'deg)';
      cur.classList.toggle('lean-r', dx > 40); cur.classList.toggle('lean-l', dx < -40);
    });
    function end(e) {
      if (!drag || (e && e.pointerId !== pid)) return;
      drag = false;
      if (!cur || axis !== 'x') return;
      cur.classList.remove('lean-r', 'lean-l');
      var th = Math.min(90, deck.clientWidth * 0.22);
      if (dx > th) { cur.style.transform = ''; forward(dx); }
      else if (dx < -th) { cur.style.transform = ''; back(dx); }
      else { var c = cur; c.style.transition = 'transform .28s cubic-bezier(.2,.9,.3,1.2)'; c.style.transform = ''; setTimeout(function () { c.style.transition = ''; }, 300); }
    }
    deck.addEventListener('pointerup', end); deck.addEventListener('pointercancel', end);

    var ro = new ResizeObserver(function () { if (cur) refit(cur); });
    ro.observe(deck);
    G.onLeave = function () { ro.disconnect(); G.stopTimer(); };
    forward();
    return ctl;
  };

  /* ───────── eventos sorpresa ───────── */
  G.runEvent = function (ev) {
    if (ev.wheel) return G.wheelOverlay(ev);
    return new Promise(function (res) {
      SFX.event();
      var el = document.createElement('div');
      el.className = 'evo' + (ev.hot ? ' hot' : '');
      el.innerHTML = '<div class="rays"></div><div class="evc"><div class="evtag">' + KIC.E + '<span>¡Evento sorpresa!</span></div>' +
        '<h2 class="evt">' + ev.title + '</h2><div class="evbody"><p class="evp">' + ev.html + '</p></div>' +
        '<div class="evf"></div><button type="button" class="btn pri go">¡Hecho!</button></div>';
      document.body.appendChild(el);
      if (ev.timer) $('.evf', el).appendChild(timerChip(ev.timer));
      requestAnimationFrame(function () { el.classList.add('in'); G.fitText($('.evbody', el), $('.evp', el), 30, 14); });
      G.confetti(110);
      $('.go', el).addEventListener('click', function () { SFX.tap(); G.stopTimer(); el.classList.remove('in'); el.classList.add('out'); setTimeout(function () { el.remove(); res(); }, 300); });
    });
  };

  /* ───────── ruleta (SVG) ───────── */
  var WCOL = ['#ff2e63', '#ffb020', '#8b5cf6', '#14c8a8', '#3d7bff', '#ff7a2f', '#ec4899', '#22c55e'];
  G.wheelSVG = function (segs) {
    var n = segs.length, R = 100, out = '';
    for (var i = 0; i < n; i++) {
      var a0 = (i / n) * Math.PI * 2 - Math.PI / 2 - Math.PI / n, a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2 - Math.PI / n;
      var x0 = R * Math.cos(a0), y0 = R * Math.sin(a0), x1 = R * Math.cos(a1), y1 = R * Math.sin(a1);
      var col = segs[i].color || WCOL[i % WCOL.length];
      out += '<path d="M0 0L' + x0.toFixed(2) + ' ' + y0.toFixed(2) + 'A' + R + ' ' + R + ' 0 0 1 ' + x1.toFixed(2) + ' ' + y1.toFixed(2) + 'Z" fill="' + col + '"/>';
      var am = (a0 + a1) / 2, deg = am * 180 / Math.PI;
      var label = esc(segs[i].label);
      var fs = label.length > 9 ? 9 : label.length > 6 ? 10.5 : 12;
      var flip = Math.cos(am) < -0.01;
      out += '<text x="' + ((flip ? -1 : 1) * R * 0.6).toFixed(1) + '" y="0" transform="rotate(' + (deg + (flip ? 180 : 0)).toFixed(2) + ')" text-anchor="middle" dominant-baseline="central" font-size="' + fs + '" font-weight="900" fill="#fff" font-family="Figtree, system-ui">' + label + '</text>';
    }
    var rim = '';
    for (var k = 0; k < n * 2; k++) { var a = (k / (n * 2)) * Math.PI * 2; rim += '<circle cx="' + (104 * Math.cos(a)).toFixed(1) + '" cy="' + (104 * Math.sin(a)).toFixed(1) + '" r="2.6" fill="' + (k % 2 ? '#ffe7a3' : '#fff') + '"/>'; }
    return '<svg viewBox="-112 -112 224 224" class="wsvg"><defs><radialGradient id="wsh" cx="35%" cy="30%"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></radialGradient></defs>' +
      '<circle r="110" fill="#1c1622"/><circle r="108" fill="none" stroke="#e7b85c" stroke-width="5"/><g class="wrot">' + out + '<circle r="100" fill="url(#wsh)"/></g>' + rim +
      '<circle r="17" fill="#fff"/><circle r="12" fill="#16121b"/><circle r="5" fill="#e7b85c"/></svg>';
  };
  /* gira la ruleta hasta el segmento k */
  G.spinWheel = function (wrap, n, k) {
    return new Promise(function (res) {
      var g = $('.wrot', wrap);
      var seg = 360 / n, cur = +(g.dataset.rot || 0);
      var target = 360 - k * seg + (Math.random() - 0.5) * seg * 0.6;
      var base = cur - (cur % 360);
      var to = base + 360 * (5 + rnd(3)) + target;
      var from = cur, dur = 4200 + rnd(800), t0 = performance.now(), lastSeg = Math.floor(((from % 360) + seg / 2) / seg);
      SFX.spin();
      (function f(t) {
        var x = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - x, 3.6);
        var r = from + (to - from) * e;
        g.style.transform = 'rotate(' + r + 'deg)';
        var sIdx = Math.floor((r + seg / 2) / seg);
        if (sIdx !== lastSeg) { lastSeg = sIdx; SFX.wheelTick(); var p = $('.pointer', wrap); if (p) { p.classList.remove('kick'); void p.offsetWidth; p.classList.add('kick'); } }
        if (x < 1) requestAnimationFrame(f); else { g.dataset.rot = to % 360; g.style.transform = 'rotate(' + (to % 360) + 'deg)'; res(); }
      })(t0);
    });
  };
  /* ruleta a pantalla completa (evento) */
  G.wheelOverlay = function (ev) {
    return new Promise(function (res) {
      SFX.event();
      var el = document.createElement('div');
      el.className = 'evo wheelo' + (ev.hot ? ' hot' : '');
      el.innerHTML = '<div class="rays"></div><div class="evc wv"><div class="evtag">' + KIC.W + '<span>¡Ruleta sorpresa!</span></div>' +
        '<h2 class="evt">' + ev.title + '</h2><div class="wwrap"><div class="pointer"></div>' + G.wheelSVG(ev.segs) + '</div>' +
        '<div class="wres" hidden></div><button type="button" class="btn pri go">Girar</button></div>';
      document.body.appendChild(el);
      requestAnimationFrame(function () { el.classList.add('in'); });
      var btn = $('.go', el), spun = false;
      btn.addEventListener('click', async function () {
        if (spun === 'done') { SFX.tap(); G.stopTimer(); el.classList.remove('in'); el.classList.add('out'); setTimeout(function () { el.remove(); res(); }, 300); return; }
        if (spun) return;
        spun = true; btn.disabled = true;
        var k = rnd(ev.segs.length);
        await G.spinWheel($('.wwrap', el), ev.segs.length, k);
        var out = ev.resolve(k);
        SFX.chime();
        var r = $('.wres', el); r.hidden = false;
        r.innerHTML = '<b>' + esc(ev.segs[k].label) + '</b><p>' + out.html + '</p>';
        if (out.timer) r.appendChild(timerChip(out.timer));
        el.classList.add('done');
        btn.textContent = '¡Hecho!'; btn.disabled = false; spun = 'done';
      });
    });
  };

  /* ───────── jugadores: los que juegan hoy y los recientes (guardados de otras noches) ───────── */
  G.playersSheet = function (onChange, opt) {
    opt = opt || {};
    var onlyRec = !!opt.recents;
    function row(p) {
      var pa = G.partnerOf(p);
      return '<div class="prow' + (p.on === false ? ' off' : '') + '" data-id="' + p.id + '"><button type="button" class="pedit">' + G.avatar(p) + '<span><b>' + esc(p.name) + '</b><small>' + profileLine(p, pa) + '</small></span></button>' +
        '<label class="sw"><input type="checkbox"' + (p.on !== false ? ' checked' : '') + '><i></i></label></div>';
    }
    function draw() {
      var on = G.act(), rec = S.players.filter(function (p) { return p.on === false; }).sort(function (a, b) { return (b.seen || 0) - (a.seen || 0); });
      var shown = onlyRec ? rec : on.concat(rec);
      var html = '<h2 class="stitle">' + (onlyRec ? ic.clock + 'Recientes' : ic.users + 'Jugadores') + '</h2>' +
        '<p class="shint">' + (onlyRec ? 'Activa a los que juegan hoy. Entran con su perfil guardado.' : 'Toca para editar el perfil. El interruptor dice quién juega hoy.') + '</p>' +
        (shown.length ? '<div class="plist' + (shown.length > 7 ? ' two' : '') + '">' +
          (onlyRec ? rec.map(row).join('') : on.map(row).join('') + (rec.length ? '<span class="plsep">Recientes</span>' + rec.map(row).join('') : '')) + '</div>' : '<p class="pempty">No hay nadie guardado todavía.</p>') +
        '<div class="acts"><button type="button" class="btn ghostb add">' + ic.plus + 'Nuevo</button><button type="button" class="btn pri ok">Listo</button></div>';
      var sh = G.sheet(html, { cls: 'tall', onClose: function () { if (onChange) onChange(); } });
      $$('.prow', sh).forEach(function (r) {
        var p = G.byId(r.dataset.id), inp = $('input', r);
        inp.addEventListener('change', function (e) {
          if (e.target.checked) {
            if (!G.activate(p)) { e.target.checked = false; G.toast('Máximo ' + G.MAXP + ' jugadores a la vez'); SFX.bad(); return; }
            r.querySelector('.av').outerHTML = G.avatar(p);
          } else p.on = false;
          r.classList.toggle('off', p.on === false); G.save(); SFX.tap();
          if (G.onPlayersChanged) G.onPlayersChanged();
        });
        $('.pedit', r).addEventListener('click', function () { SFX.tap(); G.playerSheet(p).then(draw); });
      });
      $('.add', sh).addEventListener('click', function () { SFX.tap(); if (G.act().length >= G.MAXP) { G.toast('Máximo ' + G.MAXP + ' jugadores a la vez'); return; } G.playerSheet(null).then(draw); });
      $('.ok', sh).addEventListener('click', function () { SFX.tap(); G.closeLayer(); });
    }
    draw();
  };
  /* ───────── ¿quién juega hoy? (sale al abrir la app y con el botón de recientes) ───────── */
  G.whoPlays = function (onDone) {
    var sel = {};
    G.act().forEach(function (p) { sel[p.id] = 1; });
    function count() { return Object.keys(sel).length; }
    function finish() {
      S.players.forEach(function (p) { if (!sel[p.id]) p.on = false; });
      var order = S.players.filter(function (p) { return sel[p.id]; }).sort(function (a, b) { return (a.on === false) - (b.on === false); });
      order.forEach(function (p) { G.activate(p); });
      G.save();
      if (G.onPlayersChanged) G.onPlayersChanged();
      if (onDone) onDone();
    }
    function draw() {
      var list = S.players.slice().sort(function (a, b) { return (!!sel[b.id] - !!sel[a.id]) || ((b.seen || 0) - (a.seen || 0)); });
      var n = count();
      var html = '<h2 class="stitle">' + ic.users + '¿Quién juega hoy?</h2>' +
        (list.length ? '<p class="shint">Toca a los que estáis hoy. Entran con su perfil guardado.</p><div class="whogrid' + (list.length > 9 ? ' many' : '') + '">' + list.map(function (p) {
          return '<button type="button" class="who" data-id="' + p.id + '" aria-pressed="' + !!sel[p.id] + '">' + G.avatar(p, 'big') + '<b>' + esc(p.name) + '</b><i class="ck">' + ic.check + '</i></button>';
        }).join('') + '</div>' : '<p class="shint">Todavía no hay nadie guardado. Crea a cada jugador con su nombre, si es chico o chica, qué le gusta y su ficha.</p>') +
        '<div class="acts"><button type="button" class="btn ghostb add">' + ic.plus + 'Nuevo</button><button type="button" class="btn pri go"' + (n ? '' : ' disabled') + '>' + (n ? 'Jugar ' + n : 'Elige jugadores') + '</button></div>' +
        '<button type="button" class="linkb jroom">' + (G.ic.sala || '') + '¿Os unís desde otro móvil? Entrar con código</button>';
      var sh = G.sheet(html, { cls: 'tall whos', onClose: function () { finish(); } });
      $('.jroom', sh).addEventListener('click', function () { G.closeLayer(); setTimeout(function () { G.roomJoinAsk ? G.roomJoinAsk() : G.roomSheet(); }, 250); });
      var go = $('.go', sh);
      if ($('.whogrid', sh)) $('.whogrid', sh).addEventListener('click', function (e) {
        var b = e.target.closest('.who'); if (!b) return;
        var id = b.dataset.id;
        if (sel[id]) delete sel[id];
        else { if (count() >= G.MAXP) { G.toast('Máximo ' + G.MAXP + ' jugadores a la vez'); SFX.bad(); return; } sel[id] = 1; }
        SFX.tap();
        b.setAttribute('aria-pressed', !!sel[id]);
        var k = count(); go.disabled = !k; go.textContent = k ? 'Jugar ' + k : 'Elige jugadores';
      });
      $('.add', sh).addEventListener('click', function () {
        SFX.tap();
        if (count() >= G.MAXP) { G.toast('Máximo ' + G.MAXP + ' jugadores a la vez'); return; }
        G.playerSheet(null).then(function (p) { if (p) sel[p.id] = 1; draw(); });
      });
      go.addEventListener('click', function () { SFX.good(); G.closeLayer(); });
    }
    if (!S.players.length) G.playerSheet(null).then(function (p) { if (p) sel[p.id] = 1; draw(); });
    else draw();
  };
  function profileLine(p, pa) {
    var g = { h: 'Chico', m: 'Chica', x: 'Otro' }[p.g] || '¿?';
    var l = { h: 'le van chicos', m: 'le van chicas', t: 'le va todo' }[p.likes] || 'sin gustos';
    return g + ' · ' + l + (pa ? ' · pareja de ' + esc(pa.name) : '') + (p.noAlc ? ' · sin alcohol' : '') + (p.sub ? ' · le va que le dominen' : '');
  }
  G.profileLine = profileLine;

  /* ───────── perfil de jugador (salta al darle a +) ───────── */
  G.playerSheet = function (p0, opt) {
    opt = opt || {};
    return new Promise(function (res) {
      var isNew = !p0;
      var d = p0 ? Object.assign({}, p0) : { id: G.uid(), name: '', color: G.freeColor(null), token: G.freeToken(null), g: null, likes: null, partner: null, sub: false, on: true, seen: Date.now() };
      if (isNew) d.token = G.freeToken(null);
      var curPartner = p0 ? (G.partnerOf(p0) || {}).id || null : null;
      var others = G.act().filter(function (o) { return o.id !== d.id; });
      if (curPartner && !others.some(function (o) { return o.id === curPartner; })) { var cp = G.byId(curPartner); if (cp) others.push(cp); }
      var rivals = d.on === false ? [] : G.act().filter(function (o) { return o.id !== d.id; });
      function seg(name, opts, val) { return '<div class="seg" data-f="' + name + '">' + opts.map(function (o) { return '<button type="button" data-v="' + o[0] + '" aria-pressed="' + (val === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div>'; }
      var html =
        '<div class="pform">' +
        '<div class="pfhead"><span class="pvw">' + G.avatar(d, 'big') + '</span><input class="nin" maxlength="16" placeholder="Nombre" value="' + esc(d.name) + '" autocomplete="off" autocapitalize="words" enterkeyhint="done"></div>' +
        '<div class="frow"><span class="fl">Es</span>' + seg('g', [['h', 'Chico'], ['m', 'Chica'], ['x', 'Otro']], d.g) + '</div>' +
        '<div class="frow"><span class="fl">Le gustan</span>' + seg('likes', [['h', 'Chicos'], ['m', 'Chicas'], ['t', 'Ambos']], d.likes) + '</div>' +
        (others.length ? '<div class="fsec"><span class="fl">Pareja<small>Si tiene pareja jugando</small></span><div class="chips pchips"><button type="button" data-v="" aria-pressed="' + !curPartner + '">Nadie</button>' + others.map(function (o) { return '<button type="button" data-v="' + o.id + '" aria-pressed="' + (curPartner === o.id) + '" style="--pc:' + o.color + '">' + G.avatar(o, 'xs') + esc(o.name) + '</button>'; }).join('') + '</div></div>' : '') +
        '<div class="frow"><span class="fl">Bebe alcohol<small>Si no, sus tragos son sorbos sin alcohol</small></span>' + seg('alc', [['si', 'Sí'], ['no', 'No']], d.noAlc ? 'no' : 'si') + '</div>' +
        '<label class="frow tog"><span class="fl">Le va que le dominen<small>Solo así le saldrán cartas en las que le mandan</small></span><span class="sw"><input type="checkbox" class="subin"' + (d.sub ? ' checked' : '') + '><i></i></span></label>' +
        '<button type="button" class="frow link tkbtn"><span class="tkcur">' + G.avatar(d, 'big') + '</span><span class="fl">Ficha y color<small class="tkname">' + esc((G.TOKENS[d.token] || {}).n || 'Elige la tuya') + ' · toca para cambiarla</small></span>' + ic.next + '</button>' +
        '</div><div class="acts">' + (isNew ? '<button type="button" class="btn ghostb cancel">Cancelar</button>' : '<button type="button" class="btn ghostb del">' + ic.trash + 'Borrar</button>') + '<button type="button" class="btn pri save">' + (isNew ? 'Añadir' : 'Guardar') + '</button></div>';
      var done = false;
      var sh = G.sheet(html, { cls: 'tall top pfs', onClose: function () { if (!done) { done = true; res(null); } } });
      var nin = $('.nin', sh);
      function preview() { $('.pvw', sh).innerHTML = G.avatar(d, 'big'); if (typeof drawToks === 'function') drawToks(); }
      $$('.seg', sh).forEach(function (sg) {
        sg.addEventListener('click', function (e) {
          var b = e.target.closest('button'); if (!b) return;
          SFX.tap(); if (sg.dataset.f === 'alc') d.noAlc = b.dataset.v === 'no'; else d[sg.dataset.f] = b.dataset.v; sg.classList.remove('need');
          $$('button', sg).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        });
      });
      var pc = $('.pchips', sh);
      if (pc) pc.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; SFX.tap(); curPartner = b.dataset.v || null; $$('button', pc).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); });
      $('.subin', sh).addEventListener('change', function (e) { d.sub = e.target.checked; SFX.tap(); });
      /* fichas: si eliges una que ya tiene otro, os las cambiáis (solo al guardar) */
      var tokOf = {}; rivals.forEach(function (o) { tokOf[o.id] = o.token; });
      function ownerOf(t) { return rivals.find(function (o) { return tokOf[o.id] === t; }); }
      function drawToks() {
        var cur = $('.tkcur', sh); if (cur) cur.innerHTML = G.avatar(d, 'big');
        var nm = $('.tkname', sh); if (nm) nm.textContent = ((G.TOKENS[d.token] || {}).n || 'Elige la tuya') + ' · toca para cambiarla';
      }
      /* pantalla grande para elegir ficha y color */
      function picker() {
        SFX.tap();
        var pk = document.createElement('div');
        pk.className = 'tkpick';
        function body() {
          return '<div class="tkph"><b>Elige tu ficha</b><button type="button" class="ib tkx" aria-label="Cerrar">' + ic.close + '</button></div>' +
            '<div class="tkpv"><span class="tkbig">' + G.avatar(d, 'huge') + '</span><b>' + esc(nin.value.trim() || 'Tu ficha') + '</b><small>' + esc((G.TOKENS[d.token] || {}).n || '') + '</small></div>' +
            '<div class="tkpb"><span class="tkpl">Ficha</span><div class="tkgrid">' + G.TOKEN_IDS.map(function (t) {
              var ow = ownerOf(t);
              return '<button type="button" class="tkb' + (ow ? ' taken' : '') + '" data-tk="' + t + '" aria-pressed="' + (d.token === t) + '">' + G.avatar({ color: ow ? ow.color : d.color, token: t }, 'big') + '<span>' + esc(G.TOKENS[t].n) + '</span>' + (ow ? '<i>de ' + esc(ow.name) + '</i>' : '') + '</button>';
            }).join('') + '</div>' +
            '<span class="tkpl">Color</span><div class="tkcols">' + G.COLORS.map(function (c) { return '<button type="button" data-c="' + c + '" style="--c:' + c + '" aria-pressed="' + (d.color === c) + '" aria-label="Color"></button>'; }).join('') + '</div></div>' +
            '<div class="tkpf"><button type="button" class="btn pri wide tkok">' + ic.check + 'Listo</button></div>';
        }
        pk.innerHTML = body();
        layer.appendChild(pk);
        requestAnimationFrame(function () { pk.classList.add('in'); });
        function refresh(bounce) {
          $('.tkbig', pk).innerHTML = G.avatar(d, 'huge');
          $('small', $('.tkpv', pk)).textContent = (G.TOKENS[d.token] || {}).n || '';
          $$('.tkb', pk).forEach(function (x) {
            var t = x.dataset.tk, ow = ownerOf(t);
            x.setAttribute('aria-pressed', d.token === t); x.classList.toggle('taken', !!ow);
            x.innerHTML = G.avatar({ color: ow ? ow.color : d.color, token: t }, 'big') + '<span>' + esc(G.TOKENS[t].n) + '</span>' + (ow ? '<i>de ' + esc(ow.name) + '</i>' : '');
          });
          $$('.tkcols button', pk).forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.c === d.color); });
          if (bounce) $('.tkbig', pk).animate([{ transform: 'scale(.7) rotate(-10deg)' }, { transform: 'scale(1.12) rotate(4deg)', offset: .6 }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.3,1.4,.5,1)' });
        }
        $('.tkgrid', pk).addEventListener('click', function (e) {
          var b = e.target.closest('.tkb'); if (!b) return; SFX.pop();
          var t = b.dataset.tk, owner = ownerOf(t);
          if (t === d.token) return;
          var prev = d.token;
          if (owner) tokOf[owner.id] = prev;
          d.token = t; refresh(true);
          if (owner) $('small', $('.tkpv', pk)).textContent = G.TOKENS[t].n + ' · ' + owner.name + ' se queda con tu ' + ((G.TOKENS[prev] || {}).n || 'ficha anterior').toLowerCase();
        });
        $('.tkcols', pk).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; SFX.tap(); d.color = b.dataset.c; refresh(true); });
        function shut() { pk.classList.remove('in'); setTimeout(function () { pk.remove(); }, 260); preview(); }
        $('.tkok', pk).addEventListener('click', function () { SFX.tap(); shut(); });
        $('.tkx', pk).addEventListener('click', function () { SFX.tap(); shut(); });
      }
      $('.tkbtn', sh).addEventListener('click', picker);
      $('.pvw', sh).addEventListener('click', picker);
      nin.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); nin.blur(); } });
      if (isNew && !opt.noFocus) setTimeout(function () { try { nin.focus({ preventScroll: true }); } catch (e) {} }, 320);
      function close(v) { done = true; G.closeLayer(); res(v); }
      if ($('.cancel', sh)) $('.cancel', sh).addEventListener('click', function () { SFX.tap(); close(null); });
      if ($('.del', sh)) $('.del', sh).addEventListener('click', function () {
        SFX.tap();
        G.forget(p0);
        G.save(); close(null); G.toast(p0.name + ' borrado');
        if (G.onPlayersChanged) G.onPlayersChanged();
      });
      $('.save', sh).addEventListener('click', function () {
        var name = nin.value.trim().replace(/\s+/g, ' ');
        if (!name) { nin.classList.add('need'); nin.focus(); G.toast('Ponle nombre'); SFX.bad(); return; }
        var twin = S.players.find(function (o) { return o.id !== d.id && o.name.toLowerCase() === name.toLowerCase(); });
        if (twin && isNew && twin.on === false) {
          if (!G.activate(twin)) { G.toast('Máximo ' + G.MAXP + ' jugadores a la vez'); SFX.bad(); return; }
          G.save(); SFX.good(); G.toast(twin.name + ' estaba en recientes: ya juega');
          close(twin); if (G.onPlayersChanged) G.onPlayersChanged(); return;
        }
        if (twin) { nin.classList.add('need'); G.toast('Ya hay alguien con ese nombre'); SFX.bad(); return; }
        if (!d.g) { $('.seg[data-f="g"]', sh).classList.add('need'); G.toast('Elige si es chico, chica u otro'); SFX.bad(); return; }
        if (!d.likes) { $('.seg[data-f="likes"]', sh).classList.add('need'); G.toast('Elige qué le gusta'); SFX.bad(); return; }
        d.name = name;
        rivals.forEach(function (o) { if (tokOf[o.id] !== o.token) o.token = tokOf[o.id]; });
        var p = p0;
        if (isNew) {
          p = d;
          if (S.players.length >= G.MAXSAVED) {
            var old = S.players.filter(function (o) { return o.on === false; }).sort(function (a, b) { return (a.seen || 0) - (b.seen || 0); })[0];
            if (old) G.forget(old);
          }
          S.players.push(p);
        } else Object.assign(p, d);
        if ((G.partnerOf(p) || {}).id !== (curPartner || undefined)) G.setPartner(p, curPartner);
        G.save(); SFX.good();
        close(p);
        if (G.onPlayersChanged) G.onPlayersChanged();
      });
    });
  };

  /* ───────── juguetes y cosas ───────── */
  var ITEM_IC = {
    vibrador: '<rect x="8" y="2.5" width="8" height="15" rx="4"/><path d="M12 17.5v4M9.5 7.5h5M9.5 10.5h5"/>',
    succionador: '<path d="M12 3c4 0 6.5 3.6 6.5 8.2S16 20.5 12 20.5 5.5 15.8 5.5 11.2 8 3 12 3Z"/><circle cx="12" cy="8.5" r="2.2"/>',
    consolador: '<path d="M9.5 21.5v-13a2.5 2.5 0 0 1 5 0v13M8 21.5h8"/><path d="M9.5 8.5c0-3.5 1-5.5 2.5-5.5s2.5 2 2.5 5.5"/>',
    plug: '<path d="M12 3c2.6 3 3.6 5.3 3.6 7.4A3.6 3.6 0 0 1 12 14a3.6 3.6 0 0 1-3.6-3.6C8.4 8.3 9.4 6 12 3Z"/><path d="M12 14v3.5M7.5 19.5c1.2-1.4 2.7-2 4.5-2s3.3.6 4.5 2"/>',
    esposas: '<circle cx="7.5" cy="14.5" r="4.5"/><circle cx="16.5" cy="14.5" r="4.5"/><path d="M10 7.5h4M7.5 10V7.5M16.5 10V7.5"/>',
    cuerda: '<path d="M4 7c3-3 6 3 9 0s6 3 7 0M4 12c3-3 6 3 9 0s6 3 7 0M4 17c3-3 6 3 9 0s6 3 7 0"/>',
    antifaz: '<path d="M2.5 10c2-2.5 6-3 9.5-1 3.5-2 7.5-1.5 9.5 1-.5 4-3 6-5.5 6-1.8 0-2.6-1.6-4-1.6S9.8 16 8 16c-2.5 0-5-2-5.5-6Z"/><circle cx="8" cy="11.5" r="1.4"/><circle cx="16" cy="11.5" r="1.4"/>',
    latigo: '<path d="M5 20l4-4M9 16c2-6 8-4 10-9 1-2.5-1-4-3-3"/><path d="M3.5 21.5l3-3"/>',
    plumas: '<path d="M19.5 4.5C12 5 6.5 10 5 19.5M19.5 4.5c-.5 6-5 11.5-12 13.5M10 13.5l4.5-.5M12.5 10l4-.6"/>',
    aceite: '<path d="M9 2.5h6M10 2.5v3h4v-3M8 8.5c0-1.7 1.3-3 3-3h2c1.7 0 3 1.3 3 3V19a2.5 2.5 0 0 1-2.5 2.5h-3A2.5 2.5 0 0 1 8 19Z"/><path d="M12 11.5c1.2 1.5 1.8 2.5 1.8 3.4a1.8 1.8 0 0 1-3.6 0c0-.9.6-1.9 1.8-3.4Z"/>',
    lubricante: '<path d="M8 21.5h8l-1-14H9Z"/><rect x="9.5" y="3" width="5" height="4.5" rx="1"/><path d="M10 12h4"/>',
    condones: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="12" cy="12" r="4.2"/><circle cx="12" cy="12" r="2"/>',
    nata: '<path d="M9 8.5h6v12.5H9Z"/><path d="M10.5 8.5V6h3v2.5M12 6V3.5h3.5"/><path d="M9 12.5h6"/>',
    chocolate: '<rect x="5.5" y="3" width="13" height="18" rx="1.8"/><path d="M5.5 9h13M5.5 15h13M12 3v18"/>',
    hielo: '<path d="M12 3l7.5 4.3v9.4L12 21l-7.5-4.3V7.3Z"/><path d="M12 12l7.5-4.7M12 12v9M12 12 4.5 7.3"/>',
    lenceria: '<path d="M3.5 6.5c1.5 4 4 6.5 8.5 7.5 4.5-1 7-3.5 8.5-7.5"/><path d="M6.5 9.5c-.8 2.4-.2 4.8 2 6.2 1.6.9 3 .2 3.5-1.7.5 1.9 1.9 2.6 3.5 1.7 2.2-1.4 2.8-3.8 2-6.2"/>'
  };
  G.itemIcon = function (k) { return I(ITEM_IC[k] || ''); };
  G.toysSheet = function () {
    return new Promise(function (res) {
      var html = '<h2 class="stitle">' + ic.toy + '¿Qué tenéis a mano?</h2><p class="shint">Las cartas solo usarán lo que marquéis. Comida y hielo también cuentan.</p>' +
        '<div class="toygrid">' + GS.items.map(function (it) { return '<button type="button" class="toy" data-k="' + it[0] + '" aria-pressed="' + (S.toys.indexOf(it[0]) >= 0) + '">' + G.itemIcon(it[0]) + '<span>' + it[1] + '</span></button>'; }).join('') + '</div>' +
        '<div class="acts"><button type="button" class="btn ghostb none">Nada</button><button type="button" class="btn pri ok">Listo</button></div>';
      var sh = G.sheet(html, { cls: 'tall', onClose: function () { res(); } });
      $('.toygrid', sh).addEventListener('click', function (e) {
        var b = e.target.closest('.toy'); if (!b) return; SFX.tap();
        var k = b.dataset.k, i = S.toys.indexOf(k);
        if (i >= 0) S.toys.splice(i, 1); else S.toys.push(k);
        b.setAttribute('aria-pressed', i < 0); G.save();
      });
      $('.none', sh).addEventListener('click', function () { SFX.tap(); S.toys.length = 0; G.save(); $$('.toy', sh).forEach(function (b) { b.setAttribute('aria-pressed', 'false'); }); });
      $('.ok', sh).addEventListener('click', function () { SFX.tap(); G.closeLayer(); });
    });
  };

  /* ───────── ajustes generales ───────── */
  function segHTML(name, opts, val) { return '<div class="seg" data-f="' + name + '">' + opts.map(function (o) { return '<button type="button" data-v="' + o[0] + '" aria-pressed="' + (String(val) === String(o[0])) + '">' + o[1] + '</button>'; }).join('') + '</div>'; }
  G.segHTML = segHTML;
  function swHTML(cls, on) { return '<span class="sw"><input type="checkbox" class="' + cls + '"' + (on ? ' checked' : '') + '><i></i></span>'; }
  G.swHTML = swHTML;
  G.settingsSheet = function () {
    var html = '<h2 class="stitle">' + ic.gear + 'Ajustes</h2>' +
      '<div class="frow"><span class="fl">Tragos<small>Normal 1-2 · Medio 3-4 · Fuerte 5-6</small></span>' + segHTML('drink', [['suave', 'Normal'], ['normal', 'Medio'], ['fuerte', 'Fuerte']], S.drink) + '</div>' +
      '<label class="frow tog"><span class="fl">Sonido<small>Suena aunque el iPhone esté en silencio</small></span>' + swHTML('snd', S.sound) + '</label>' +
      '<label class="frow tog"><span class="fl">Música de fondo<small>Ritmo suave y bajito mientras jugáis</small></span>' + swHTML('mus', !!S.music) + '</label>' +
      '<label class="frow tog"><span class="fl">Eventos sorpresa<small>Saltan de vez en cuando, nunca seguidos</small></span>' + swHTML('evs', S.events) + '</label>' +
      '<label class="frow tog"><span class="fl">Modos +18<small>Solo si todos sois mayores de edad</small></span>' + swHTML('adl', S.adult) + '</label>' +
      '<button type="button" class="frow link toys">' + ic.toy + '<span class="fl">Juguetes y cosas<small>' + (S.toys.length ? S.toys.length + ' marcados' : 'Ninguno marcado') + '</small></span>' + ic.next + '</button>' +
      '<button type="button" class="frow link reset">' + ic.refresh + '<span class="fl">Barajar de cero<small>Vuelven a salir cartas que ya visteis</small></span></button>' +
      '<p class="gver">Versión ' + esc(G.VERSION || '') + '</p><div class="acts"><button type="button" class="btn pri ok">Listo</button></div>';
    var sh = G.sheet(html, { cls: 'tall', onClose: function () { if (G.onSettingsClosed) G.onSettingsClosed(); } });
    $('.seg', sh).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; SFX.tap(); S.drink = b.dataset.v; $$('.seg button', sh).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); G.save(); });
    $('.snd', sh).addEventListener('change', function (e) { S.sound = e.target.checked; SFX.set(S.sound); if (!S.sound && $('.mus', sh)) $('.mus', sh).checked = false; else if ($('.mus', sh)) $('.mus', sh).checked = !!S.music; G.save(); SFX.tap(); });
    $('.evs', sh).addEventListener('change', function (e) { S.events = e.target.checked; G.save(); SFX.tap(); });
    $('.mus', sh).addEventListener('change', function (e) { S.music = e.target.checked; if (S.music && !S.sound) { S.sound = true; SFX.set(true); $('.snd', sh).checked = true; } SFX.music(S.music); G.save(); });
    $('.adl', sh).addEventListener('change', function (e) { S.adult = e.target.checked; G.save(); SFX.tap(); });
    $('.toys', sh).addEventListener('click', function () { SFX.tap(); G.toysSheet().then(G.settingsSheet); });
    $('.reset', sh).addEventListener('click', function () { SFX.tap(); S.seen = {}; G.save(); G.toast('Mazos barajados de cero'); });
    $('.ok', sh).addEventListener('click', function () { SFX.tap(); G.closeLayer(); });
  };

  /* ───────── carga del 3D cuando hace falta ───────── */
  var p3d = null;
  G.load3D = function () {
    if (window.G3D) return Promise.resolve(window.G3D);
    if (p3d) return p3d;
    p3d = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = 'js/3d.js?v=' + (G.VERSION || '3');
      s.onload = function () { window.G3D ? res(window.G3D) : rej(new Error('3D')); };
      s.onerror = function () { p3d = null; rej(new Error('No se pudo cargar el 3D')); };
      document.head.appendChild(s);
    });
    return p3d;
  };
  G.loader = function (host, text) {
    var d = document.createElement('div');
    d.className = 'loader';
    d.innerHTML = '<div class="spin"></div><span>' + (text || 'Preparando la mesa…') + '</span>';
    host.appendChild(d);
    return { done: function () { d.classList.add('out'); setTimeout(function () { d.remove(); }, 300); } };
  };
})();
