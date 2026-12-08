// Texturas dibujadas con canvas: madera, tapete, caras de dado y medallones de jugador.
import * as THREE from 'three';

function rnd(seed) { let s = seed || 1; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
export function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
export function toTexture(c, opt = {}) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (opt.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(opt.repeat[0], opt.repeat[1]); }
  return t;
}

/* madera con vetas */
export function wood(opt = {}) {
  const W = opt.w || 1024, H = opt.h || 1024, R = rnd(opt.seed || 7);
  const c = canvas(W, H), g = c.getContext('2d');
  const base = opt.base || '#7a4a24', dark = opt.dark || '50,26,10', light = opt.light || '255,214,160';
  g.fillStyle = base; g.fillRect(0, 0, W, H);
  if (opt.rings) {
    const cx = W / 2, cy = H / 2;
    for (let r = 4; r < W * 0.75; r += 3 + R() * 7) {
      g.beginPath();
      for (let a = 0; a <= Math.PI * 2 + 0.05; a += 0.05) {
        const rr = r + Math.sin(a * 3 + r * 0.05) * 3 + Math.sin(a * 7) * 1.5;
        const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
        a ? g.lineTo(x, y) : g.moveTo(x, y);
      }
      g.strokeStyle = `rgba(${R() < 0.5 ? dark : light},${0.05 + R() * 0.12})`;
      g.lineWidth = 1 + R() * 2.5; g.stroke();
    }
  } else {
    for (let i = 0; i < 260; i++) {
      const y0 = R() * H, amp = 4 + R() * 14, f = 0.002 + R() * 0.006, ph = R() * 9;
      g.beginPath();
      for (let x = 0; x <= W; x += 8) { const y = y0 + Math.sin(x * f + ph) * amp + Math.sin(x * f * 3.1 + ph) * amp * 0.3; x ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.strokeStyle = `rgba(${R() < 0.6 ? dark : light},${0.03 + R() * 0.09})`;
      g.lineWidth = 0.6 + R() * 2.4; g.stroke();
    }
    for (let k = 0; k < 4; k++) {
      const x = R() * W, y = R() * H, rx = 10 + R() * 22, ry = 4 + R() * 8;
      for (let j = 0; j < 6; j++) { g.beginPath(); g.ellipse(x, y, rx + j * 5, ry + j * 3, 0, 0, Math.PI * 2); g.strokeStyle = `rgba(${dark},${0.12 - j * 0.015})`; g.lineWidth = 2; g.stroke(); }
    }
  }
  noise(g, W, H, R, 0.05);
  return toTexture(c, opt);
}

/* tapete de fieltro */
export function felt(color, opt = {}) {
  const W = 512, H = 512, R = rnd(opt.seed || 3);
  const c = canvas(W, H), g = c.getContext('2d');
  g.fillStyle = color; g.fillRect(0, 0, W, H);
  noise(g, W, H, R, 0.09, 1.2);
  const t = toTexture(c, { repeat: opt.repeat || [4, 4] });
  return t;
}
function noise(g, W, H, R, amount, size) {
  const n = Math.floor(W * H * 0.06);
  for (let i = 0; i < n; i++) {
    const v = R() < 0.5 ? 0 : 255;
    g.fillStyle = `rgba(${v},${v},${v},${R() * amount})`;
    g.fillRect(R() * W, R() * H, size || 1, size || 1);
  }
}

/* caras del dado: número (puntos), texto o corazones */
const PIPS = { 1: [[.5, .5]], 2: [[.27, .27], [.73, .73]], 3: [[.27, .27], [.5, .5], [.73, .73]], 4: [[.27, .27], [.73, .27], [.27, .73], [.73, .73]], 5: [[.27, .27], [.73, .27], [.5, .5], [.27, .73], [.73, .73]], 6: [[.27, .25], [.73, .25], [.27, .5], [.73, .5], [.27, .75], [.73, .75]] };
export function dieFace(label, opt = {}) {
  const S = 256, c = canvas(S, S), g = c.getContext('2d');
  const bg = opt.color || '#ffffff', ink = opt.ink || '#16121b';
  const gr = g.createRadialGradient(S * 0.35, S * 0.3, 10, S / 2, S / 2, S * 0.75);
  gr.addColorStop(0, shade(bg, 0.12)); gr.addColorStop(1, shade(bg, -0.1));
  g.fillStyle = gr; g.fillRect(0, 0, S, S);
  if (typeof label === 'number') {
    (PIPS[label] || []).forEach(([x, y]) => {
      const r = label === 1 && opt.bigOne ? 34 : 23;
      if (opt.heart) { heart(g, x * S, y * S, r * 1.15, ink); return; }
      const pg = g.createRadialGradient(x * S - r * 0.3, y * S - r * 0.3, 2, x * S, y * S, r);
      pg.addColorStop(0, shade(ink, 0.25)); pg.addColorStop(1, ink);
      g.beginPath(); g.arc(x * S, y * S, r, 0, Math.PI * 2); g.fillStyle = pg; g.fill();
      g.beginPath(); g.arc(x * S, y * S + 2, r, 0.15 * Math.PI, 0.85 * Math.PI); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 2; g.stroke();
    });
  } else {
    const words = String(label).split(' ');
    let size = 64, lines;
    const font = (s) => `900 ${s}px Figtree, system-ui, sans-serif`;
    for (; size > 22; size -= 2) {
      g.font = font(size);
      lines = wrap(g, words, S * 0.84);
      if (lines.length <= 3 && lines.every((l) => g.measureText(l).width <= S * 0.86)) break;
    }
    g.font = font(size); g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle';
    const lh = size * 1.05, y0 = S / 2 - ((lines.length - 1) * lh) / 2;
    lines.forEach((l, i) => g.fillText(l, S / 2, y0 + i * lh));
  }
  return toTexture(c);
}
function wrap(g, words, max) {
  const lines = []; let cur = '';
  words.forEach((w) => { const t = cur ? cur + ' ' + w : w; if (g.measureText(t).width > max && cur) { lines.push(cur); cur = w; } else cur = t; });
  if (cur) lines.push(cur);
  return lines;
}
function heart(g, x, y, r, col) {
  g.save(); g.translate(x, y); g.scale(r / 12, r / 12);
  g.beginPath(); g.moveTo(0, 9); g.bezierCurveTo(-14, 0, -10, -12, 0, -5); g.bezierCurveTo(10, -12, 14, 0, 0, 9); g.closePath();
  g.fillStyle = col; g.fill(); g.restore();
}
export function shade(hex, amt) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex); if (!m) return hex;
  const n = parseInt(m[1], 16); let r = n >> 16, gg = (n >> 8) & 255, b = n & 255;
  const t = amt < 0 ? 0 : 255, p = Math.abs(amt);
  r = Math.round((t - r) * p + r); gg = Math.round((t - gg) * p + gg); b = Math.round((t - b) * p + b);
  return '#' + ((1 << 24) + (r << 16) + (gg << 8) + b).toString(16).slice(1);
}

/* carga un svg como imagen */
export function svgImage(svg) {
  return new Promise((res) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = () => res(null);
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  });
}

/* medallón del jugador con su ficha (y su nombre si se pide) */
export async function badge(player, opt = {}) {
  const S = 256, withName = !!opt.name;
  const c = canvas(S, withName ? S + 84 : S), g = c.getContext('2d');
  const col = player.color;
  g.save();
  g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 18; g.shadowOffsetY = 6;
  g.beginPath(); g.arc(S / 2, S / 2, S * 0.42, 0, Math.PI * 2); g.fillStyle = '#fff'; g.fill();
  g.restore();
  const gr = g.createRadialGradient(S * 0.38, S * 0.32, 8, S / 2, S / 2, S * 0.42);
  gr.addColorStop(0, shade(col, 0.35)); gr.addColorStop(0.6, col); gr.addColorStop(1, shade(col, -0.25));
  g.beginPath(); g.arc(S / 2, S / 2, S * 0.38, 0, Math.PI * 2); g.fillStyle = gr; g.fill();
  const img = await svgImage(player.glyph);
  if (img) g.drawImage(img, S * 0.27, S * 0.27, S * 0.46, S * 0.46);
  if (withName) {
    g.font = '800 44px Figtree, system-ui, sans-serif';
    const tw = Math.min(S - 8, g.measureText(player.name).width + 36);
    const y = S + 10;
    g.fillStyle = opt.win ? '#ffffff' : 'rgba(10,8,14,.78)';
    roundRect(g, S / 2 - tw / 2, y, tw, 62, 31); g.fill();
    g.fillStyle = opt.win ? '#16121b' : '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(fitText(g, player.name, S - 40), S / 2, y + 33);
  }
  return toTexture(c);
}
function fitText(g, t, max) { if (g.measureText(t).width <= max) return t; while (t.length > 1 && g.measureText(t + '…').width > max) t = t.slice(0, -1); return t + '…'; }
export function roundRect(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
