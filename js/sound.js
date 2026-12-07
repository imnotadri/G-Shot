/* G-SHOT · sonidos sintetizados (sin archivos) */
window.SFX = (function () {
  var ctx = null, on = true;
  function ac() {
    if (!on) return null;
    try {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    } catch (e) { return null; }
  }
  function tone(freq, dur, type, vol, when, slideTo) {
    var c = ac(); if (!c) return;
    var t = c.currentTime + (when || 0);
    var o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(dur, vol, when, filterFreq, q) {
    var c = ac(); if (!c) return;
    var t = c.currentTime + (when || 0);
    var len = Math.max(1, Math.floor(c.sampleRate * dur));
    var b = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
    var s = c.createBufferSource(); s.buffer = b;
    var f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = filterFreq || 1200; f.Q.value = q || 0.8;
    var g = c.createGain(); g.gain.value = vol || 0.3;
    s.connect(f); f.connect(g); g.connect(c.destination); s.start(t);
  }
  function buzz() { /* sin vibración */ }
  return {
    set: function (v) { on = !!v; },
    get on() { return on; },
    unlock: function () { ac(); },
    tap: function () { tone(520, 0.06, 'triangle', 0.12); },
    flip: function () { noise(0.18, 0.35, 0, 2400, 0.6); tone(300, 0.12, 'sine', 0.06, 0, 700); },
    next: function () { noise(0.12, 0.25, 0, 1600, 0.7); },
    good: function () { tone(660, 0.12, 'triangle', 0.15); tone(990, 0.18, 'triangle', 0.15, 0.09); },
    bad: function () { tone(220, 0.25, 'sawtooth', 0.08, 0, 120); buzz(80); },
    rattle: function () { for (var i = 0; i < 9; i++) noise(0.05, 0.4, i * 0.07 + Math.random() * 0.03, 2800 + Math.random() * 1500, 2); buzz([20, 40, 20, 40, 20]); },
    land: function () { noise(0.09, 0.5, 0, 900, 1.2); tone(140, 0.12, 'sine', 0.2); buzz(30); },
    hop: function () { tone(380 + Math.random() * 120, 0.07, 'square', 0.05); },
    tick: function (hi) { tone(hi ? 1500 : 1100, 0.04, 'square', 0.08); },
    boom: function () { noise(1.4, 0.9, 0, 180, 0.4); noise(0.6, 0.6, 0, 900, 0.5); tone(90, 1.2, 'sine', 0.6, 0, 30); buzz([300, 80, 300]); },
    spin: function () { for (var i = 0; i < 26; i++) tone(700, 0.03, 'square', 0.04, Math.pow(i / 26, 1.8) * 4); },
    win: function () { [523, 659, 784, 1046].forEach(function (f, i) { tone(f, 0.22, 'triangle', 0.16, i * 0.11); }); buzz([60, 40, 60, 40, 160]); },
    event: function () { [392, 523, 659, 784, 1046].forEach(function (f, i) { tone(f, 0.28, 'triangle', 0.14, i * 0.09); tone(f * 1.5, 0.2, 'sine', 0.05, i * 0.09); }); noise(0.5, 0.25, 0.45, 5000, 0.4); },
    wheel: function (dur) { var n = 34, d = dur || 4.2; for (var i = 0; i < n; i++) tone(900, 0.025, 'square', 0.035, d * (1 - Math.pow(1 - i / n, 0.55)) * 0.98); },
    alarm: function () { for (var i = 0; i < 4; i++) tone(i % 2 ? 880 : 660, 0.16, 'square', 0.08, i * 0.17); buzz([200, 100, 200]); }
  };
})();
