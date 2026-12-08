/* G-SHOT · sonidos sintetizados (sin archivos) y desbloqueo de audio en iPhone, también en modo silencio */
(function () {
  'use strict';
  var ctx = null, master = null, comp = null, on = true, noiseBuf = null, unlocked = false, silentEl = null;

  function init() {
    if (ctx) return ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { ctx = new AC({ latencyHint: 'interactive' }); } catch (e) { ctx = new AC(); }
    comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.knee.value = 10; comp.ratio.value = 5; comp.attack.value = 0.002; comp.release.value = 0.2;
    master = ctx.createGain(); master.gain.value = 0.9;
    master.connect(comp); comp.connect(ctx.destination);
    var n = ctx.sampleRate * 1.5;
    noiseBuf = ctx.createBuffer(1, n, ctx.sampleRate);
    var d = noiseBuf.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    return ctx;
  }

  /* iOS: el interruptor de silencio apaga Web Audio salvo que la sesión sea de reproducción */
  function silentWavURL() {
    var sr = 8000, n = 1600, buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf);
    function str(o, s) { for (var i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); }
    str(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); str(8, 'WAVE'); str(12, 'fmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, sr, true);
    v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, n * 2, true);
    return URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
  }
  function unlock() {
    if (!on) return;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    var c = init(); if (!c) return;
    if (c.state !== 'running') c.resume().catch(function () {});
    if (!unlocked) {
      unlocked = true;
      try { var b = c.createBuffer(1, 1, 22050), s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(0); } catch (e) {}
      if (!navigator.audioSession) {
        try {
          silentEl = document.createElement('audio');
          silentEl.src = silentWavURL(); silentEl.loop = true; silentEl.setAttribute('playsinline', ''); silentEl.setAttribute('x-webkit-airplay', 'deny');
          silentEl.play().catch(function () {});
        } catch (e) {}
      }
    } else if (silentEl && silentEl.paused) silentEl.play().catch(function () {});
  }
  ['touchend', 'pointerup', 'click', 'keydown'].forEach(function (ev) { window.addEventListener(ev, unlock, { capture: true, passive: true }); });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { if (silentEl) silentEl.pause(); }
    else if (ctx && on) { ctx.resume().catch(function () {}); if (silentEl) silentEl.play().catch(function () {}); }
  });

  /* piezas básicas */
  function now() { return ctx.currentTime; }
  function ready() { if (!on) return false; init(); if (!ctx) return false; if (ctx.state !== 'running') ctx.resume().catch(function () {}); return true; }
  function env(g, t, a, peak, d) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  function tone(o) {
    var t = now() + (o.at || 0), osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(o.f, t);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + (o.slide || o.d || 0.2));
    if (o.detune) osc.detune.value = o.detune;
    env(g, t, o.a || 0.005, o.v || 0.3, o.d || 0.2);
    var last = g;
    if (o.lp) { var f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.lp; g.connect(f); last = f; }
    osc.connect(g); last.connect(master);
    osc.start(t); osc.stop(t + (o.a || 0.005) + (o.d || 0.2) + 0.05);
  }
  function noise(o) {
    var t = now() + (o.at || 0), s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    s.buffer = noiseBuf; s.playbackRate.value = o.rate || 1;
    f.type = o.ft || 'bandpass'; f.frequency.setValueAtTime(o.f || 2000, t); f.Q.value = o.q || 1;
    if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + (o.d || 0.2));
    env(g, t, o.a || 0.002, o.v || 0.3, o.d || 0.15);
    s.connect(f); f.connect(g); g.connect(master);
    var off = Math.random() * 0.8;
    s.start(t, off); s.stop(t + (o.a || 0.002) + (o.d || 0.15) + 0.05);
  }

  var SFX = {
    set: function (v) { on = !!v; if (on) unlock(); },
    on: function () { return on; },
    unlock: unlock,
    tap: function () { if (!ready()) return; tone({ f: 880, to: 620, d: 0.06, v: 0.12, type: 'triangle' }); },
    pop: function () { if (!ready()) return; tone({ f: 520, to: 1040, d: 0.09, v: 0.18, type: 'sine' }); },
    swipe: function () { if (!ready()) return; noise({ ft: 'bandpass', f: 600, to: 2600, q: 0.8, d: 0.18, v: 0.16 }); },
    flip: function () { if (!ready()) return; noise({ ft: 'highpass', f: 2500, d: 0.05, v: 0.14 }); tone({ f: 300, to: 180, d: 0.08, v: 0.12, type: 'triangle', at: 0.02 }); },
    good: function () { if (!ready()) return; [660, 880, 1320].forEach(function (f, i) { tone({ f: f, d: 0.22, v: 0.18, type: 'triangle', at: i * 0.08 }); }); },
    bad: function () { if (!ready()) return; tone({ f: 220, to: 110, d: 0.35, v: 0.22, type: 'sawtooth', lp: 900 }); tone({ f: 233, to: 116, d: 0.35, v: 0.15, type: 'square', lp: 700 }); },
    event: function () {
      if (!ready()) return;
      [523, 659, 784, 1046, 1318].forEach(function (f, i) { tone({ f: f, d: 0.28, v: 0.16, type: 'triangle', at: i * 0.06 }); tone({ f: f * 2, d: 0.2, v: 0.05, type: 'sine', at: i * 0.06 + 0.01 }); });
      noise({ ft: 'highpass', f: 6000, d: 0.6, v: 0.08, at: 0.25 });
      tone({ f: 130, to: 65, d: 0.4, v: 0.3, type: 'sine' });
    },
    whoosh: function () { if (!ready()) return; noise({ ft: 'bandpass', f: 300, to: 3000, q: 0.6, d: 0.45, v: 0.18, a: 0.08 }); },
    tick: function () { if (!ready()) return; noise({ ft: 'bandpass', f: 4200, q: 5, d: 0.025, v: 0.22 }); tone({ f: 1900, d: 0.02, v: 0.06, type: 'square' }); },
    tock: function () { if (!ready()) return; noise({ ft: 'bandpass', f: 2600, q: 5, d: 0.03, v: 0.22 }); tone({ f: 1200, d: 0.02, v: 0.06, type: 'square' }); },
    /* golpe de dado contra la mesa o contra otro dado (fuerza de 0 a 1) */
    clack: function (k) {
      if (!ready()) return;
      k = Math.max(0.15, Math.min(1, k || 0.6));
      var f = 1800 + Math.random() * 1600;
      noise({ ft: 'bandpass', f: f, q: 3 + Math.random() * 3, d: 0.035 + k * 0.03, v: 0.12 + k * 0.32, rate: 0.9 + Math.random() * 0.3 });
      tone({ f: 160 + Math.random() * 60, to: 90, d: 0.05, v: 0.06 + k * 0.16, type: 'sine' });
    },
    rattle: function () { if (!ready()) return; for (var i = 0; i < 7; i++) noise({ ft: 'bandpass', f: 2400 + Math.random() * 2000, q: 4, d: 0.03, v: 0.12 + Math.random() * 0.1, at: i * 0.045 + Math.random() * 0.02 }); },
    hop: function (i) { if (!ready()) return; var f = 420 + ((i || 0) % 6) * 40; tone({ f: f, to: f * 1.6, d: 0.09, v: 0.14, type: 'sine' }); noise({ ft: 'bandpass', f: 1500, q: 2, d: 0.03, v: 0.06, at: 0.08 }); },
    land: function () { if (!ready()) return; tone({ f: 180, to: 90, d: 0.12, v: 0.25, type: 'sine' }); noise({ ft: 'lowpass', f: 900, d: 0.08, v: 0.12 }); },
    goose: function () {
      if (!ready()) return;
      [0, 0.22].forEach(function (at) {
        tone({ f: 520, to: 380, d: 0.18, v: 0.16, type: 'sawtooth', lp: 1600, at: at });
        tone({ f: 780, to: 560, d: 0.16, v: 0.08, type: 'square', lp: 1800, at: at + 0.01 });
      });
      [784, 988, 1175].forEach(function (f, i) { tone({ f: f, d: 0.2, v: 0.12, type: 'triangle', at: 0.5 + i * 0.07 }); });
    },
    bonus: function () { if (!ready()) return; [784, 1046, 1568].forEach(function (f, i) { tone({ f: f, d: 0.18, v: 0.14, type: 'triangle', at: i * 0.06 }); }); },
    trap: function () { if (!ready()) return; tone({ f: 400, to: 120, d: 0.5, v: 0.22, type: 'triangle' }); tone({ f: 300, to: 90, d: 0.5, v: 0.12, type: 'sawtooth', lp: 600, at: 0.05 }); },
    fuse: function (d) {
      if (!ready()) return;
      var t = now(), dur = d || 0.6;
      for (var i = 0; i < dur * 40; i++) noise({ ft: 'highpass', f: 3000 + Math.random() * 3000, d: 0.012, v: 0.04 + Math.random() * 0.08, at: i / 40 + Math.random() * 0.02 });
    },
    boom: function () {
      if (!ready()) return;
      noise({ ft: 'lowpass', f: 3000, to: 120, d: 1.3, v: 0.9, a: 0.004, rate: 0.6 });
      noise({ ft: 'bandpass', f: 900, to: 200, q: 0.7, d: 0.5, v: 0.5 });
      tone({ f: 120, to: 32, d: 1.1, v: 0.7, type: 'sine', slide: 0.9 });
      tone({ f: 70, to: 28, d: 1.4, v: 0.5, type: 'triangle' });
    },
    click: function () { if (!ready()) return; noise({ ft: 'bandpass', f: 3200, q: 8, d: 0.02, v: 0.35 }); noise({ ft: 'bandpass', f: 1400, q: 6, d: 0.04, v: 0.2, at: 0.03 }); tone({ f: 2400, d: 0.015, v: 0.08, type: 'square' }); },
    bang: function () {
      if (!ready()) return;
      noise({ ft: 'highpass', f: 800, d: 0.09, v: 1, a: 0.001 });
      noise({ ft: 'lowpass', f: 2200, to: 150, d: 0.8, v: 0.75, a: 0.002, rate: 0.7 });
      tone({ f: 180, to: 40, d: 0.5, v: 0.6, type: 'sine' });
    },
    cylinder: function (dur) {
      if (!ready()) return;
      var d = dur || 1.4, t = 0, step = 0.035;
      while (t < d) { noise({ ft: 'bandpass', f: 2800 + Math.random() * 800, q: 7, d: 0.018, v: 0.18, at: t }); step *= 1.09; t += step; }
    },
    spin: function () { if (!ready()) return; noise({ ft: 'bandpass', f: 400, to: 1800, q: 0.7, d: 0.6, v: 0.14, a: 0.1 }); },
    wheelTick: function () { if (!ready()) return; noise({ ft: 'bandpass', f: 3600, q: 6, d: 0.02, v: 0.16 }); },
    bottle: function () { if (!ready()) return; noise({ ft: 'bandpass', f: 900, to: 300, q: 1.2, d: 1.6, v: 0.12, a: 0.1 }); tone({ f: 1400, to: 1100, d: 0.8, v: 0.03, type: 'sine' }); },
    chime: function () { if (!ready()) return; [1046, 1318, 1568, 2093].forEach(function (f, i) { tone({ f: f, d: 0.6, v: 0.1, type: 'sine', at: i * 0.05 }); }); },
    win: function () {
      if (!ready()) return;
      [523, 659, 784, 1046].forEach(function (f, i) { tone({ f: f, d: 0.25, v: 0.18, type: 'triangle', at: i * 0.12 }); });
      [1046, 1318, 1568].forEach(function (f) { tone({ f: f, d: 0.9, v: 0.12, type: 'triangle', at: 0.5 }); });
      noise({ ft: 'highpass', f: 7000, d: 1, v: 0.06, at: 0.5 });
    },
    beep: function (hi) { if (!ready()) return; tone({ f: hi ? 1320 : 880, d: 0.09, v: 0.16, type: 'square', lp: 4000 }); },
    alarm: function () { if (!ready()) return; for (var i = 0; i < 4; i++) { tone({ f: 1320, d: 0.08, v: 0.2, type: 'square', lp: 5000, at: i * 0.16 }); tone({ f: 990, d: 0.07, v: 0.15, type: 'square', lp: 5000, at: i * 0.16 + 0.08 }); } },
    heart: function () { if (!ready()) return; tone({ f: 70, to: 50, d: 0.12, v: 0.4, type: 'sine' }); tone({ f: 70, to: 48, d: 0.14, v: 0.3, type: 'sine', at: 0.18 }); },
    kiss: function () { if (!ready()) return; noise({ ft: 'bandpass', f: 1800, to: 900, q: 4, d: 0.06, v: 0.25 }); tone({ f: 900, to: 1500, d: 0.06, v: 0.08, type: 'sine', at: 0.01 }); },
    /* redoble antes de desvelar un premio, con platillo al final */
    drum: function (dur) {
      if (!ready()) return;
      var d = dur || 1.1, t = 0;
      while (t < d) {
        noise({ ft: 'bandpass', f: 1700 + Math.random() * 500, q: 1.1, d: 0.05, v: 0.05 + (t / d) * 0.17, at: t });
        tone({ f: 190, to: 120, d: 0.04, v: 0.03 + (t / d) * 0.07, type: 'triangle', at: t });
        t += 0.044;
      }
      noise({ ft: 'highpass', f: 5200, d: 1, v: 0.2, at: d + 0.08 });
      tone({ f: 120, to: 55, d: 0.35, v: 0.4, type: 'sine', at: d + 0.08 });
    },
    /* carta que se gana y vuela al montón */
    coin: function () { if (!ready()) return; tone({ f: 988, d: 0.08, v: 0.16, type: 'square', lp: 5000 }); tone({ f: 1319, d: 0.28, v: 0.16, type: 'square', lp: 5000, at: 0.08 }); },
    buzz: function () {}
  };
  /* sin «clics» al tocar botones: solo suenan bombas, dados, fichas, disparos, ruletas, eventos, confeti y premios */
  ['tap', 'pop', 'swipe', 'flip', 'good', 'bad', 'chime', 'coin', 'whoosh', 'kiss', 'heart'].forEach(function (k) { if (SFX[k]) SFX[k] = function () {}; });
  window.SFX = SFX;
})();
