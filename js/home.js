/* G-SHOT · inicio, arranque y arreglos de iPhone */
(function () {
  'use strict';
  var G = window.G, S = G.S, $ = G.$, $$ = G.$$, esc = G.esc;
  G.VERSION = '3.7.0';

  /* ───────── alto real de la pantalla (evita la franja negra en la app de inicio) ───────── */
  function setH() {
    /* el body está fijo a toda la pantalla visible: su alto es el de verdad (ni más, que corta, ni menos, que deja franja) */
    var ae = document.activeElement, b = document.body ? document.body.getBoundingClientRect().height : 0;
    var h = Math.round(b || window.innerHeight);
    if (window.visualViewport && !(ae && ae.matches && ae.matches('input,textarea'))) h = Math.max(h, Math.round(window.visualViewport.height));
    h = Math.min(h, Math.round(Math.max(window.innerHeight, b)));
    document.documentElement.style.setProperty('--appH', h + 'px');
  }
  setH();
  document.addEventListener('DOMContentLoaded', setH);
  window.addEventListener('load', function () { setH(); setTimeout(setH, 400); });
  window.addEventListener('resize', setH);
  window.addEventListener('orientationchange', function () { setTimeout(setH, 250); });
  document.addEventListener('focusout', function () { setTimeout(setH, 60); });

  /* ───────── sin zoom ───────── */
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(function (ev) { document.addEventListener(ev, function (e) { e.preventDefault(); }, { passive: false }); });
  document.addEventListener('touchmove', function (e) { if (e.touches && e.touches.length > 1) e.preventDefault(); }, { passive: false });
  document.addEventListener('dblclick', function (e) { e.preventDefault(); }, { passive: false });

  /* ───────── pantalla siempre encendida mientras se juega ───────── */
  var wl = null, wantWake = false;
  G.wake = function (on) {
    wantWake = on;
    try {
      if (on && 'wakeLock' in navigator && !wl) navigator.wakeLock.request('screen').then(function (l) { wl = l; l.addEventListener('release', function () { wl = null; }); }).catch(function () {});
      if (!on && wl) { wl.release(); wl = null; }
    } catch (e) {}
  };
  document.addEventListener('visibilitychange', function () { if (!document.hidden && wantWake) G.wake(true); });
  var _shell = G.shell;
  G.shell = function (o) { G.wake(true); return _shell(o); };

  /* ───────── inicio ───────── */
  var TABS = { fiesta: ['mezcla', 'auto', 'previa', 'yonunca', 'verdad', 'probable', 'salseo', 'prefieres', 'trivial', 'cultura', 'bomba', 'impostor', 'encaso'], mesa: ['oca', 'botella', 'ruleta', 'dados', 'kingscup', 'rusa'], hot: ['pareja', 'calenton', 'conoces', 'cuerpo', 'vapareja', 'contrarreloj', 'sutil', 'guarreo', 'xxx', 'bestia', 'dadopicante'] };
  var LOGO = '<svg viewBox="0 0 40 40" class="lgi" aria-hidden="true"><defs><linearGradient id="lgg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff2e63"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs><rect width="40" height="40" rx="11" fill="url(#lgg)"/><path d="M11 9h18l-2.6 23H13.6Z" fill="#fff"/><path d="M12.4 18h15.2l-1.6 12.2H14Z" fill="#ffc93c"/><path d="M12 13.5h16" stroke="#ff2e63" stroke-width="1.2" opacity=".35"/></svg>';

  G.home = function () {
    if (G.needReload) { G.needReload = false; location.reload(); return; }
    G.stopTimer();
    G.closeLayer(true);
    if (G.onLeave) { var f = G.onLeave; G.onLeave = null; try { f(); } catch (e) {} }
    if (G.night) G.night.stop();
    G.wake(false);
    G.setTheme(S.tab === 'hot' ? 'hot' : 'home');
    var list = G.act(), rec = S.players.filter(function (p) { return p.on === false; });
    G.app.innerHTML = '<div class="screen home">' +
      '<header class="hdr"><div class="brand">' + LOGO + '<div><span class="logo">G-SHOT</span><small>La previa y lo que venga</small></div></div>' +
      '<div class="hbtns"><button type="button" class="ib sala" aria-label="Jugar con varios móviles">' + G.ic.sala + '</button><button type="button" class="ib hlp" aria-label="Cómo se juega">' + G.ic.help + '</button><button type="button" class="ib sets" aria-label="Ajustes">' + G.ic.gear + '</button></div></header>' +
      '<section class="pl"><button type="button" class="padd" aria-label="Añadir jugador">' + G.ic.plus + '</button>' +
      (rec.length ? '<button type="button" class="prec' + (list.length ? '' : ' big') + '" aria-label="Jugadores recientes">' + G.ic.clock + (list.length ? '<i>' + rec.length + '</i>' : '<span>Recientes</span>') + '</button>' : '') +
      '<div class="pscroll">' +
      (list.length ? list.map(function (p) { return '<button type="button" class="pc" data-id="' + p.id + '">' + G.avatar(p) + '<span>' + esc(p.name) + '</span></button>'; }).join('') : '<p class="pempty">' + (rec.length ? '¿Quién juega hoy?' : 'Añade a la gente que juega: toca <b>+</b>') + '</p>') +
      '</div></section>' +
      '<nav class="tabs" role="tablist">' + [['fiesta', 'Fiesta'], ['mesa', 'Mesa'], ['hot', '+18']].map(function (t) { return '<button type="button" role="tab" data-t="' + t[0] + '" aria-selected="' + (S.tab === t[0]) + '">' + t[1] + '</button>'; }).join('') + '<i class="tabind"></i></nav>' +
      '<main class="tiles"></main></div>';
    var root = $('.home', G.app);
    $('.sets', root).addEventListener('click', function () { SFX.tap(); G.settingsSheet(); });
    $('.sala', root).addEventListener('click', function () { G.roomSheet(); });
    if (G.room) { G.room.badge(); G.room.idle(); }
    $('.hlp', root).addEventListener('click', function () { SFX.tap(); G.guide(); });
    G.onSettingsClosed = function () { if ($('.home', G.app)) G.home(); };
    $('.padd', root).addEventListener('click', function () {
      SFX.pop();
      if (G.act().length >= G.MAXP) { G.toast('Máximo ' + G.MAXP + ' jugadores a la vez'); return; }
      G.playerSheet(null).then(function (p) { if (p) G.home(); });
    });
    var who = function () { SFX.tap(); G.whoPlays(function () { if ($('.home', G.app)) G.home(); }); };
    if ($('.prec', root)) $('.prec', root).addEventListener('click', who);
    if ($('.pempty', root)) $('.pempty', root).addEventListener('click', who);
    $$('.pc', root).forEach(function (b) {
      b.addEventListener('click', function () { SFX.tap(); G.playerSheet(G.byId(b.dataset.id)).then(G.home); });
    });
    G.onPlayersChanged = function () {};
    $('.tabs', root).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; setTab(b.dataset.t); });
    drawTiles(false);
    swipeTabs($('.tiles', root));
  };
  function setTab(t) {
    if (t === S.tab) return;
    SFX.tap();
    var order = ['fiesta', 'mesa', 'hot'], dir = order.indexOf(t) > order.indexOf(S.tab) ? 1 : -1;
    S.tab = t; G.save();
    $$('.tabs button', G.app).forEach(function (x) { x.setAttribute('aria-selected', x.dataset.t === t); });
    G.setTheme(t === 'hot' ? 'hot' : 'home');
    drawTiles(dir);
  }
  function swipeTabs(el) {
    var sx = 0, sy = 0, on = false;
    el.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; on = true; });
    el.addEventListener('pointerup', function (e) {
      if (!on) return; on = false;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        var order = ['fiesta', 'mesa', 'hot'], i = order.indexOf(S.tab) + (dx < 0 ? 1 : -1);
        if (i >= 0 && i < order.length) { el.dataset.swiped = '1'; setTab(order[i]); setTimeout(function () { el.dataset.swiped = ''; }, 50); }
      }
    });
  }
  function drawTiles(dir) {
    var box = $('.tiles', G.app);
    var ids = TABS[S.tab];
    box.className = 'tiles tab-' + S.tab + (S.tab === 'hot' && !S.adult ? ' locked' : '');
    $('.tabind', G.app).style.setProperty('--i', ['fiesta', 'mesa', 'hot'].indexOf(S.tab));
    var n = G.act().length;
    box.innerHTML = ids.map(function (id) {
      var M = G.MODES[id], need = M.min > 1 && n < M.min;
      var cls = 'tile m-' + id + (M.banner ? ' banner' : '') + (M.wide ? ' wide' : '') + (need ? ' need' : '') + (M.title.length > 11 ? ' long' : '');
      return '<button type="button" class="' + cls + '" data-m="' + id + '"><span class="art">' + GA.get(id) + '</span><span class="tt"><b>' + esc(M.title) + '</b><small>' + esc(M.sub) + '</small></span>' + (M.min > 2 ? '<i class="badge">' + M.min + '+</i>' : '') + '</button>';
    }).join('') + (S.tab === 'hot' && !S.adult ? '<div class="lock"><div>' + G.ic.bolt + '<b>Solo +18</b><small>Cartas sexuales y lenguaje fuerte. Toca para desbloquear.</small></div></div>' : '');
    if (dir) box.animate([{ transform: 'translateX(' + dir * 40 + 'px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.2,.8,.3,1)' });
    $$('.tile', box).forEach(function (t, i) {
      t.style.setProperty('--d', i * 28 + 'ms');
      t.addEventListener('click', function () { if (box.dataset.swiped) return; start(t.dataset.m); });
    });
    var lk = $('.lock', box);
    if (lk) lk.addEventListener('click', async function () { SFX.tap(); if (await G.adultGate()) drawTiles(0); });
  }
  async function start(id) {
    SFX.pop();
    var M = G.MODES[id];
    if (M.hot && !(await G.adultGate())) return;
    if (!G.enough(id)) return;
    try { await G.RUN[id](); } catch (e) { console.error(e); G.toast('Algo ha fallado: ' + e.message); }
  }
  G.start = start;

  /* ───────── arranque ───────── */
  SFX.set(S.sound);
  SFX.music(!!S.music);
  var asGuest = G.room && G.room.fromUrl();
  if (!asGuest) G.home();
  /* al abrir la app: la primera vez, bienvenida; luego (o si no juega nadie), ¿quién juega hoy? */
  function askWho() { if (!G.act().length && !G.sess('who')) { G.sess('who', 1); if ($('.home', G.app) && !G.layer.classList.contains('on')) G.whoPlays(function () { if ($('.home', G.app)) G.home(); }); } }
  if (!asGuest) setTimeout(function () {
    if (!S.welcomed && $('.home', G.app) && !G.layer.classList.contains('on')) G.welcome().then(function () { setTimeout(askWho, 260); });
    else askWho();
  }, 350);
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function () {
      var had = !!navigator.serviceWorker.controller, reloaded = false;
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
        /* al volver a la app, mira si hay versión nueva */
        document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') reg.update().catch(function () {}); });
      }).catch(function () {});
      /* si llega una versión nueva, se recarga sola (solo en el inicio, para no cortar una partida) */
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (!had || reloaded) return;
        if ($('.home')) { reloaded = true; location.reload(); } else { G.needReload = true; G.toast('Hay una versión nueva: se pondrá al volver al inicio'); }
      });
    });
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { $$('.card').forEach(G.refit); });
})();
