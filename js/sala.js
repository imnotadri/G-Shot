/* G-SHOT · Sala: varios móviles conectados con un código o un QR.
   Un móvil crea la sala (es la pantalla principal) y los demás se unen. Cada uno vota desde su móvil,
   ve las cartas, recibe en secreto lo que solo debe ver él y tira los dados cuando le toca.
   Se conecta directamente entre móviles (WebRTC con PeerJS, gratis y sin cuentas). Sin sala, todo funciona igual con un solo móvil. */
(function () {
  'use strict';
  var G = window.G, S = G.S, $ = G.$, $$ = G.$$, esc = G.esc;
  var PREFIX = 'gshot-sala-';
  var R = null;
  G.ic.sala = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="6" width="8" height="14" rx="2"/><rect x="13.5" y="4" width="8" height="14" rx="2"/><path d="M10.5 11.5h3M10.5 14.5h3"/></svg>';
  G.ic.qr = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="6" height="6" rx="1"/><rect x="14.5" y="3.5" width="6" height="6" rx="1"/><rect x="3.5" y="14.5" width="6" height="6" rx="1"/><path d="M14.5 14.5h2v2M20.5 14.5v6h-6M17.5 20.5v-1"/></svg>';

  function loadScript(src) {
    return new Promise(function (res, rej) {
      if (document.querySelector('script[data-src="' + src + '"]')) return res();
      var s = document.createElement('script'); s.src = src; s.dataset.src = src; s.onload = function () { res(); }; s.onerror = rej; document.head.appendChild(s);
    });
  }
  function newCode() { var A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = ''; for (var i = 0; i < 5; i++) s += A[Math.floor(Math.random() * A.length)]; return s; }
  function lite(p) { return { id: p.id, name: p.name, color: p.color, token: p.token, g: p.g, noAlc: !!p.noAlc }; }
  function byId(list, id) { return (list || []).filter(function (p) { return p.id === id; })[0] || null; }
  function linkFor(code) { return location.origin + location.pathname.replace(/index\.html$/, '') + '?sala=' + code; }
  var LOCAL = /[?&]local=1/.test(location.search);

  /* lo que manda el móvil principal se pinta en los demás: se limpia por si acaso */
  function clean(html) {
    var d = new DOMParser().parseFromString('<div>' + (html || '') + '</div>', 'text/html');
    $$('script,iframe,object,embed,link,style,meta,form,input,textarea,img,video,audio', d.body).forEach(function (x) { x.remove(); });
    $$('*', d.body).forEach(function (el) {
      [].slice.call(el.attributes).forEach(function (a) { if (/^on/i.test(a.name) || /href|src/i.test(a.name) || /javascript:/i.test(a.value)) el.removeAttribute(a.name); });
    });
    return d.body.firstChild ? d.body.firstChild.innerHTML : '';
  }

  /* ───────── transporte: PeerJS (real) o BroadcastChannel (pruebas en el mismo navegador) ───────── */
  function hostTransport(code, h) {
    if (LOCAL) {
      var bc = new BroadcastChannel('gshot-' + code), conns = {};
      bc.onmessage = function (e) {
        var m = e.data; if (m.to !== 'host') return;
        var c = conns[m.from];
        if (!c) { c = conns[m.from] = { id: m.from, send: function (d) { bc.postMessage({ to: m.from, from: 'host', d: d }); }, close: function () { bc.postMessage({ to: m.from, from: 'host', bye: 1 }); } }; h.conn(c); }
        if (m.bye) { delete conns[m.from]; h.close(c); return; }
        if (m.d) h.data(c, m.d);
      };
      setTimeout(h.ready, 50);
      return { destroy: function () { Object.keys(conns).forEach(function (k) { conns[k].close(); }); bc.close(); } };
    }
    var peer = new window.Peer(PREFIX + code, { debug: 0 });
    peer.on('open', h.ready);
    peer.on('error', function (e) { h.error(e && e.type); });
    peer.on('connection', function (pc) {
      var c = { id: pc.peer, send: function (d) { try { pc.send(d); } catch (e) {} }, close: function () { try { pc.close(); } catch (e) {} } };
      pc.on('open', function () { h.conn(c); });
      pc.on('data', function (d) { h.data(c, d); });
      pc.on('close', function () { h.close(c); });
      pc.on('error', function () { h.close(c); });
    });
    return { destroy: function () { try { peer.destroy(); } catch (e) {} } };
  }
  function guestTransport(code, h) {
    if (LOCAL) {
      var bc = new BroadcastChannel('gshot-' + code), me = 'g' + Math.random().toString(36).slice(2, 8);
      var c = { send: function (d) { bc.postMessage({ to: 'host', from: me, d: d }); }, close: function () { bc.postMessage({ to: 'host', from: me, bye: 1 }); bc.close(); } };
      bc.onmessage = function (e) { var m = e.data; if (m.to !== me) return; if (m.bye) h.close(); else h.data(m.d); };
      setTimeout(function () { h.open(c); c.send({ t: 'hi' }); }, 50);
      return c;
    }
    var peer = new window.Peer({ debug: 0 }), out = { send: function () {}, close: function () { try { peer.destroy(); } catch (e) {} } };
    peer.on('error', function (e) { h.error(e && e.type); });
    peer.on('open', function () {
      var pc = peer.connect(PREFIX + code, { reliable: true });
      out.send = function (d) { try { pc.send(d); } catch (e) {} };
      pc.on('open', function () { h.open(out); out.send({ t: 'hi' }); });
      pc.on('data', function (d) { h.data(d); });
      pc.on('close', function () { h.close(); });
    });
    return out;
  }
  function libs(qr) { return Promise.all([LOCAL ? null : loadScript('js/vendor/peerjs.min.js'), qr ? loadScript('js/vendor/qrcode.js') : null]); }

  /* ═════════════ MÓVIL PRINCIPAL (anfitrión) ═════════════ */
  function guests() { return R && R.host ? R.guests.filter(function (g) { return g.pid; }) : []; }
  function send(g, m) { g.c.send(m); }
  function bcast(m) { if (R && R.host) R.guests.forEach(function (g) { send(g, m); }); }
  function playersMsg() { return { t: 'players', list: G.act().map(lite), taken: R.guests.filter(function (g) { return g.pid; }).map(function (g) { return g.pid; }), code: R.code }; }
  function hostData(c, m) {
    var g = R.guests.filter(function (x) { return x.c === c; })[0]; if (!g) return;
    if (m.t === 'hi') send(g, playersMsg());
    else if (m.t === 'iam') {
      var taken = R.guests.some(function (x) { return x !== g && x.pid === m.pid; });
      if (taken || !byId(G.act(), m.pid)) { send(g, playersMsg()); return; }
      g.pid = m.pid; send(g, { t: 'ok', pid: m.pid });
      G.toast(byId(G.act(), m.pid).name + ' se ha unido a la sala');
      if (R.last) send(g, R.last);
      if (R.vote) send(g, voteMsg(R.vote));
      if (R.turn) send(g, R.turn);
      bcast({ t: 'taken', taken: guests().map(function (x) { return x.pid; }) });
      refreshSheet();
    } else if (m.t === 'vote' && R.vote && R.vote.id === m.id && g.pid) {
      R.vote.votes[g.pid] = m.pick; R.vote.changed();
    } else if (m.t === 'act' && R.turnCb && R.turn && g.pid === R.turn.pid) {
      var f = R.turnCb; R.turnCb = null; R.turn = null; bcast({ t: 'turn', pid: null }); f();
    }
  }
  function startHost() {
    return libs(true).then(function () {
      return new Promise(function (res, rej) {
        var code = newCode(), tries = 0;
        function go() {
          R = { host: true, code: code, guests: [], anon: !!S.anonVotes, last: null, vote: null, turn: null };
          R.tp = hostTransport(code, {
            ready: function () { res(R); },
            error: function (t) { if (t === 'unavailable-id' && tries++ < 3) { R.tp.destroy(); code = newCode(); go(); } else { R = null; rej(t || 'error'); } },
            conn: function (c) { R.guests.push({ c: c, pid: null }); },
            data: hostData,
            close: function (c) { if (!R) return; var g = R.guests.filter(function (x) { return x.c === c; })[0]; R.guests = R.guests.filter(function (x) { return x.c !== c; }); if (g && g.pid) { var p = byId(G.act(), g.pid); if (p) G.toast(p.name + ' ha salido de la sala'); } if (R.vote) R.vote.changed(); refreshSheet(); }
          });
        }
        go();
      });
    });
  }
  function closeRoom() { if (!R) return; if (R.host) bcast({ t: 'bye' }); try { R.tp && R.tp.destroy(); } catch (e) {} R = null; updateBadge(); }

  /* hoja de la sala: crear, QR, quién está conectado */
  var sheetEl = null;
  function qrSVG(text) {
    if (!window.qrcode) return '';
    var q = window.qrcode(0, 'M'); q.addData(text); q.make();
    var n = q.getModuleCount(), d = '';
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (q.isDark(y, x)) d += 'M' + x + ' ' + y + 'h1v1h-1z';
    return '<svg viewBox="-2 -2 ' + (n + 4) + ' ' + (n + 4) + '" class="qr" aria-label="Código QR de la sala"><rect x="-2" y="-2" width="' + (n + 4) + '" height="' + (n + 4) + '" fill="#fff" rx="2"/><path d="' + d + '" fill="#16121b"/></svg>';
  }
  function sheetHTML() {
    if (!R) return '<h2 class="stitle">' + G.ic.sala + 'Jugar con varios móviles</h2>' +
      '<p class="shint">Crea una sala y que los demás se unan con el QR o el código. Así cada uno vota desde su móvil, ve las cartas y tira los dados cuando le toca. Sin sala se juega igual con un solo móvil.</p>' +
      '<ol class="hlsteps"><li>Este móvil crea la sala y es la pantalla principal.</li><li>Los demás escanean el QR (o abren G-SHOT y meten el código).</li><li>Cada uno elige quién es. ¡Listo!</li></ol>' +
      '<div class="acts col"><button type="button" class="btn pri mk">' + G.ic.qr + 'Crear sala</button><button type="button" class="btn ghostb jn">Unirme a una sala</button></div>';
    var g = guests(), lnk = linkFor(R.code);
    return '<h2 class="stitle">' + G.ic.sala + 'Sala ' + esc(R.code) + '</h2>' +
      '<div class="sqr">' + qrSVG(lnk) + '<div><small>Código</small><b class="scode">' + esc(R.code) + '</b><small>Escanead el QR con la cámara o meted el código en «Unirme a una sala».</small></div></div>' +
      '<div class="sgl"><span class="fl">Conectados (' + g.length + ')</span><div class="sgw">' + (g.length ? g.map(function (x) { var p = byId(G.act(), x.pid); return p ? G.pill(p) : ''; }).join('') : '<small>Todavía nadie. Este móvil sigue siendo la pantalla principal.</small>') + '</div></div>' +
      '<label class="frow tog"><span class="fl">Votos anónimos<small>Si está apagado, se ve quién ha votado a quién</small></span>' + G.swHTML('anon', R.anon) + '</label>' +
      '<div class="acts"><button type="button" class="btn ghostb cl">Cerrar sala</button><button type="button" class="btn pri ok">Listo</button></div>';
  }
  function refreshSheet() { updateBadge(); if (sheetEl && sheetEl.isConnected) { sheetEl.innerHTML = sheetHTML(); bindSheet(sheetEl); } }
  function bindSheet(sh) {
    if ($('.mk', sh)) $('.mk', sh).addEventListener('click', function () {
      var b = this; b.disabled = true; b.innerHTML = 'Creando sala…';
      startHost().then(refreshSheet).catch(function () { b.disabled = false; b.innerHTML = G.ic.qr + 'Crear sala'; G.toast('No se ha podido crear la sala: revisa la conexión'); });
    });
    if ($('.jn', sh)) $('.jn', sh).addEventListener('click', joinAsk);
    if ($('.cl', sh)) $('.cl', sh).addEventListener('click', function () { closeRoom(); refreshSheet(); });
    if ($('.ok', sh)) $('.ok', sh).addEventListener('click', function () { G.closeLayer(); });
    if ($('.anon', sh)) $('.anon', sh).addEventListener('change', function (e) { R.anon = S.anonVotes = e.target.checked; G.save(); });
  }
  function joinAsk() {
    var sh = G.sheet('<h2 class="stitle">' + G.ic.sala + 'Unirme a una sala</h2><p class="shint">Mete el código que sale en el móvil principal.</p><input class="nin codein" maxlength="5" autocapitalize="characters" autocomplete="off" placeholder="ABCDE"><div class="acts"><button type="button" class="btn ghostb no">Cancelar</button><button type="button" class="btn pri go">Entrar</button></div>', { cls: 'joins' });
    var inp = $('.codein', sh);
    setTimeout(function () { inp.focus(); }, 200);
    $('.no', sh).addEventListener('click', function () { G.closeLayer(); });
    $('.go', sh).addEventListener('click', function () {
      var c = inp.value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (c.length < 5) { G.toast('El código tiene 5 letras'); return; }
      G.closeLayer(); join(c);
    });
  }
  G.roomJoinAsk = joinAsk;
  G.roomSheet = function () { sheetEl = G.sheet(sheetHTML(), { cls: 'tall salas', onClose: function () { sheetEl = null; } }); bindSheet(sheetEl); };
  function updateBadge() {
    var b = document.querySelector('.home .ib.sala'); if (!b) return;
    var n = guests().length;
    b.classList.toggle('on', !!(R && R.host));
    b.innerHTML = G.ic.sala + (R && R.host ? '<i>' + n + '</i>' : '');
  }

  /* ───────── API para los juegos ───────── */
  var room = G.room = {
    on: function () { return !!(R && R.host && guests().length); },
    hosting: function () { return !!(R && R.host); },
    badge: updateBadge,
    /* la carta que está en la mesa se ve en todos los móviles (y lo secreto, solo en el de quien toca) */
    card: function (c) {
      if (!R || !R.host) return;
      if (R.vote && R.vote.card !== c) R.vote.close();
      var html = c.kind === 'prefer' ? esc(c.a) + ' <b>o</b> ' + esc(c.b) : c.kind === 'trivia' ? esc(c.q) : (c.html || '');
      var m = { t: 'card', theme: c.theme || 'previa', label: c.label || '', icon: c.icon || (c.it && c.it.type) || 'R', html: html, foot: c.foot || '', to: c.A ? c.A.id : null };
      R.last = m;
      R.guests.forEach(function (g) { var mm = Object.assign({}, m); if (c.word && g.pid && c.A && g.pid === c.A.id) mm.secret = c.word; send(g, mm); });
    },
    /* turno de alguien: en su móvil sale el botón */
    turn: function (p, label, cb) {
      if (!R || !R.host) return;
      R.turn = p ? { t: 'turn', pid: p.id, label: label } : null; R.turnCb = p ? cb : null;
      bcast(R.turn || { t: 'turn', pid: null });
    },
    /* votación desde los móviles */
    vote: function (o) {
      if (!R || !R.host) return null;
      var V = { id: 'v' + Date.now(), q: o.q, opts: o.opts.map(lite), votes: {}, anon: o.anon != null ? o.anon : R.anon, subs: [] };
      V.changed = function () { V.subs.forEach(function (f) { f(V); }); };
      V.onChange = function (f) { V.subs.push(f); };
      V.voters = function () { return guests().map(function (g) { return g.pid; }).concat(o.hostVoter ? ['host'] : []); };
      V.count = function () { return Object.keys(V.votes).length; };
      V.cast = function (voter, pick) { V.votes[voter] = pick; V.changed(); };
      V.tally = function () {
        var t = {};
        Object.keys(V.votes).forEach(function (v) { var k = V.votes[v]; (t[k] = t[k] || []).push(v); });
        return Object.keys(t).map(function (k) { return { p: byId(o.opts, k), n: t[k].length, by: t[k] }; }).filter(function (x) { return x.p; }).sort(function (a, b) { return b.n - a.n; });
      };
      V.close = function () { if (R && R.vote === V) { R.vote = null; bcast({ t: 'voteEnd', id: V.id }); } };
      R.vote = V; bcast(voteMsg(V));
      return V;
    },
    connected: function (pid) { return guests().some(function (g) { return g.pid === pid; }); },
    sendTo: function (pid, m) { guests().forEach(function (g) { if (g.pid === pid) send(g, m); }); },
    /* «¿Quién es más probable…?» votando cada uno desde su móvil */
    probable: function (c, el) {
      if (!room.on() || !c.it || c.it.type !== 'P') return;
      var V = c._vote;
      if (!V) { V = c._vote = room.vote({ q: (c.html || '').replace(/<[^>]+>/g, ''), opts: G.act(), hostVoter: true }); V.card = c; }
      var ft = $('.cft', el);
      var lbl = function () { return 'Votos ' + V.count() + ' de ' + V.voters().length + ' · Ver resultado'; };
      ft.innerHTML = '<button type="button" class="tk rv">' + G.ic.users + '<span>' + lbl() + '</span></button>';
      V.onChange(function () { var sp = $('.rv span', el); if (sp) sp.textContent = lbl(); });
      $('.rv', el).addEventListener('click', function (e) { e.stopPropagation(); room.voteSheet(V, function () { room.result(V, true); }); });
    },
    /* hoja del móvil principal: su voto, cuántos van y cerrar */
    voteSheet: function (V, done) {
      var players = V.opts;
      var sh = G.sheet('<h2 class="stitle">' + G.ic.users + 'Votación</h2><p class="shint">' + esc(V.q) + '</p><span class="fl">Voto de este móvil (opcional)</span><div class="pgrid' + (players.length > 8 ? ' many' : '') + '">' + players.map(function (p) { return '<button type="button" data-id="' + p.id + '"' + (V.votes.host === p.id ? ' class="on"' : '') + '>' + G.avatar(p, 'big') + '<span>' + esc(p.name) + '</span></button>'; }).join('') + '</div><p class="vcnt"></p><div class="acts"><button type="button" class="btn ghostb no">Esperar</button><button type="button" class="btn pri go">Cerrar y ver resultado</button></div>', { cls: 'tall' });
      var cnt = function () { var e = $('.vcnt', sh); if (e) e.textContent = V.count() + ' de ' + V.voters().length + ' han votado'; };
      cnt(); V.onChange(cnt);
      $('.pgrid', sh).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; V.cast('host', b.dataset.id); $$('.pgrid button', sh).forEach(function (x) { x.classList.toggle('on', x === b); }); });
      $('.no', sh).addEventListener('click', function () { G.closeLayer(); });
      $('.go', sh).addEventListener('click', function () { G.closeLayer(); V.close(); setTimeout(done, 200); });
    },
    /* resultado: ranking y, si no es anónima, quién votó a quién */
    result: function (V, drink) {
      var t = V.tally();
      if (!t.length) { G.toast('Nadie ha votado'); return; }
      var top = t.filter(function (x) { return x.n === t[0].n; });
      var html = '<div class="vres">' + t.map(function (x) {
        return '<div class="vrow"><span>' + G.pill(x.p) + '</span><b>' + x.n + (x.n === 1 ? ' voto' : ' votos') + '</b>' + (V.anon ? '' : '<small>' + x.by.map(function (v) { return esc(room.name(v)); }).join(', ') + '</small>') + '</div>';
      }).join('') + '</div>' + (drink ? '<p class="vdr">' + G.render(top.length > 1 ? 'Empate: beben {S} los más votados.' : 'Bebe {S} quien más votos tiene.', {}) + '</p>' : '');
      bcast({ t: 'card', theme: 'probable', label: 'Resultado', icon: 'P', html: top.map(function (x) { return G.pill(x.p); }).join(' ') + ' ' + (top.length > 1 ? 'empatan' : 'gana') + ' con ' + top[0].n + (top[0].n === 1 ? ' voto' : ' votos'), foot: '' });
      SFX.event && SFX.event();
      return G.modal({ icon: G.ic.users, title: 'Resultado', html: html, buttons: [{ label: 'Seguir', value: true, cls: 'pri' }] });
    },
    idle: function () { if (R && R.host) { R.last = null; R.turn = null; R.turnCb = null; bcast({ t: 'idle' }); } },
    name: function (pid) { if (pid === 'host') return 'Móvil principal'; var p = byId(G.act(), pid); return p ? p.name : '¿?'; },
    close: closeRoom,
    state: function () { return R; }
  };
  function voteMsg(V) { return { t: 'vote', id: V.id, q: V.q, opts: V.opts, anon: V.anon }; }

  /* ═════════════ MÓVIL INVITADO ═════════════ */
  function join(code) {
    G.app.innerHTML = '<div class="screen game guest"><header class="top gtop"><button type="button" class="ib back" aria-label="Salir">' + G.ic.back + '</button><div class="ttl"><b>Sala ' + esc(code) + '</b><small class="gst">Conectando…</small></div></header><main class="gmain"><div class="gwait"><span class="spin"></span><p>Conectando con el móvil principal…</p></div></main></div>';
    G.setTheme('home');
    var root = $('.guest', G.app), main = $('.gmain', root), st = $('.gst', root);
    R = { host: false, code: code, me: null, players: [], taken: [] };
    $('.back', root).addEventListener('click', function () {
      G.modal({ title: '¿Salir de la sala?', html: 'Este móvil vuelve a ser un G-SHOT normal.', buttons: [{ label: 'Quedarme', value: false }, { label: 'Salir', value: true, cls: 'pri' }] }).then(function (v) { if (v) leave(); });
    });
    var timeout = setTimeout(function () { if (R && !R.c) fail('No encuentro la sala ' + code + '. Revisa el código y que el móvil principal tenga la sala abierta.'); }, 15000);
    libs().then(function () {
      R.c = guestTransport(code, {
        open: function (c) { clearTimeout(timeout); R.c = c; st.textContent = 'Conectado'; },
        data: guestData,
        close: function () { fail('El móvil principal ha cerrado la sala.'); },
        error: function (t) { clearTimeout(timeout); fail(t === 'peer-unavailable' ? 'No existe la sala ' + code + '. Revisa el código.' : 'No se ha podido conectar. Revisa la conexión a internet.'); }
      });
    }).catch(function () { fail('No se ha podido cargar la conexión. ¿Hay internet?'); });
    function fail(msg) {
      if (!R || R.host) return;
      main.innerHTML = '<div class="gwait"><p>' + esc(msg) + '</p><button type="button" class="btn pri wide rt">Volver a G-SHOT</button></div>';
      $('.rt', main).addEventListener('click', leave);
      R = null;
    }
    function leave() { try { R && R.c && R.c.close(); } catch (e) {} R = null; history.replaceState(null, '', location.pathname); G.home(); }
    function me() { return byId(R.players, R.me); }
    function header() { var p = me(); st.innerHTML = p ? 'Eres ' + G.pill(p) : 'Elige quién eres'; }
    function pickWho() {
      var free = R.players.filter(function (p) { return R.taken.indexOf(p.id) < 0; });
      main.innerHTML = '<div class="gpick"><h2>¿Quién eres?</h2><p>Toca tu ficha.</p><div class="pgrid">' + free.map(function (p) { return '<button type="button" data-id="' + p.id + '">' + G.avatar(p, 'big') + '<span>' + esc(p.name) + '</span></button>'; }).join('') + '</div>' + (free.length ? '' : '<p>Ya están todos cogidos. Pídele al móvil principal que te añada como jugador.</p>') + '</div>';
      $('.pgrid', main).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; R.c.send({ t: 'iam', pid: b.dataset.id }); });
    }
    function idle(text) { main.innerHTML = '<div class="gwait">' + (me() ? G.avatar(me(), 'huge') : '') + '<p>' + (text || 'Mira la pantalla principal: cuando haya algo para ti, sale aquí.') + '</p></div>'; }
    function guestData(m) {
      if (!R || !m) return;
      if (m.t === 'players') { R.players = m.list; R.taken = m.taken || []; if (!R.me || !me()) pickWho(); header(); }
      else if (m.t === 'taken') { R.taken = m.taken || []; if (!R.me) pickWho(); }
      else if (m.t === 'ok') { R.me = m.pid; header(); idle('¡Dentro! Ahora este móvil es tu mando: aquí verás las cartas, votarás y tirarás cuando te toque.'); }
      else if (m.t === 'bye') { fail('El móvil principal ha cerrado la sala.'); }
      else if (!R.me) return;
      else if (m.t === 'card') showCard(m);
      else if (m.t === 'vote') showVote(m);
      else if (m.t === 'voteEnd') { if (R.voteId === m.id) { R.voteId = null; idle('Votación cerrada. Mira el resultado en la pantalla principal.'); } }
      else if (m.t === 'turn') showTurn(m);
      else if (m.t === 'idle') idle();
    }
    function showCard(m) {
      R.voteId = null;
      var c = { kind: m.secret ? 'mimic' : 'text', theme: m.theme, label: m.label, icon: m.icon, html: clean(m.html), foot: clean(m.foot), word: m.secret };
      main.innerHTML = '<div class="cardslot gslot"></div>' + (m.to === R.me ? '<p class="gnote">¡Esta carta es para ti!</p>' : '');
      var el = G.cardEl(c); $('.gslot', main).appendChild(el); G.refit(el);
      el.animate([{ transform: 'translateY(20px) scale(.96)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320 });
    }
    function showVote(m) {
      R.voteId = m.id;
      main.innerHTML = '<div class="gvote"><small class="awk">Votación' + (m.anon ? ' anónima' : '') + '</small><h2>' + esc(m.q) + '</h2><div class="pgrid">' + m.opts.map(function (p) { return '<button type="button" data-id="' + p.id + '">' + G.avatar(p, 'big') + '<span>' + esc(p.name) + '</span></button>'; }).join('') + '</div><p class="gnote vst">Toca a quien votas. Puedes cambiarlo hasta que se cierre.</p></div>';
      $('.pgrid', main).addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        R.c.send({ t: 'vote', id: m.id, pick: b.dataset.id });
        $$('.pgrid button', main).forEach(function (x) { x.classList.toggle('on', x === b); });
        $('.vst', main).textContent = 'Voto enviado. Puedes cambiarlo hasta que se cierre.';
      });
    }
    function showTurn(m) {
      if (!m.pid) { if ($('.gturn', main)) idle(); return; }
      if (m.pid !== R.me) { if ($('.gturn', main)) idle(); return; }
      main.innerHTML = '<div class="gwait gturn">' + G.avatar(me(), 'huge') + '<h2>¡Te toca!</h2><button type="button" class="btn pri wide big gact">' + G.ic.dice + esc(m.label || 'Tirar') + '</button></div>';
      $('.gact', main).addEventListener('click', function () { this.disabled = true; R.c.send({ t: 'act' }); idle('¡Hecho! Mira la pantalla principal.'); });
    }
  }
  G.joinRoom = join;
  /* abrir la app con ?sala=CODIGO entra directo como invitado */
  room.fromUrl = function () {
    var m = /[?&]sala=([A-Za-z0-9]{5})/.exec(location.search);
    if (!m) return false;
    join(m[1].toUpperCase());
    return true;
  };
  window.addEventListener('pagehide', function () { if (R && R.host) bcast({ t: 'bye' }); });
})();
