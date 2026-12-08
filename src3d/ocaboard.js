// Tablero de la Oca: tablero de madera con su lámina, fichas de pie con medallón, dado físico y cámara que sigue al jugador.
import * as THREE from 'three';
import { createStage, createRig, fitDistance, tween, easeInOut } from './stage.js';
import { createWorld, addFloor, addBox, makeDie, throwDice, settle, physicsLoop } from './dice.js';
import { wood, toTexture, canvas, svgImage, shade, roundRect } from './textures.js';
import { makeToken } from './tokens.js';

const B = 10, CELL = B / 8, TOP = 0.25;
function spiral(n) {
  const seen = [], out = []; let r = n - 1, c = 0, d = 0; const D = [[0, 1], [-1, 0], [0, -1], [1, 0]];
  for (let i = 0; i < n; i++) seen.push(new Array(n).fill(false));
  for (let k = 0; k < n * n; k++) {
    out.push({ r, c }); seen[r][c] = true;
    let nr = r + D[d][0], nc = c + D[d][1];
    if (nr < 0 || nc < 0 || nr >= n || nc >= n || seen[nr][nc]) { d = (d + 1) % 4; nr = r + D[d][0]; nc = c + D[d][1]; }
    r = nr; c = nc;
  }
  return out;
}
export const COORD = spiral(8);
export function cellPos(i) { const { r, c } = COORD[i]; return new THREE.Vector3(-B / 2 + (c + 0.5) * CELL, TOP, -B / 2 + (r + 0.5) * CELL); }
/* sitio de cada ficha dentro de la casilla, según cuántos jugáis */
function slotGrid(n) {
  const cols = n <= 1 ? 1 : n <= 4 ? 2 : n <= 9 ? 3 : 4, rows = Math.ceil(n / cols), sp = 0.78 / cols;
  const out = [];
  for (let i = 0; i < n; i++) {
    const c = i % cols, r = Math.floor(i / cols), inRow = Math.min(cols, n - r * cols);
    out.push([(c - (inRow - 1) / 2) * sp, (r - (rows - 1) / 2) * sp * 0.92]);
  }
  return out;
}

export function createOcaBoard(host, opt = {}) {
  const stage = createStage(host, { fov: 36, shadowSize: 8.5, fog: '#0a120e', fogNear: 28, fogFar: 70, envIntensity: 0.6 });
  const { scene, camera } = stage;
  const rig = createRig(camera, 2.8);
  const w = createWorld();
  addFloor(w, TOP);
  const H = 3;
  [[0, -B / 2 - 0.25, B / 2 + 0.5, 0.25], [0, B / 2 + 0.25, B / 2 + 0.5, 0.25], [-B / 2 - 0.25, 0, 0.25, B / 2], [B / 2 + 0.25, 0, 0.25, B / 2]].forEach(([x, z, sx, sz]) => addBox(w, [x, TOP + H / 2, z], [sx, H / 2, sz]));

  // mesa y tablero
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshStandardMaterial({ map: wood({ base: '#3a2314', seed: 21, repeat: [9, 9] }), roughness: 0.75 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -0.3; floor.receiveShadow = true; scene.add(floor);
  const frameMat = new THREE.MeshStandardMaterial({ map: wood({ base: '#7d4824', seed: 3 }), roughness: 0.45 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(B + 0.9, 0.55, B + 0.9), frameMat);
  base.position.y = TOP - 0.28; base.castShadow = true; base.receiveShadow = true; scene.add(base);
  const c = canvas(2048, 2048);
  const tex = toTexture(c);
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(B, B), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55 }));
  sheet.rotation.x = -Math.PI / 2; sheet.position.y = TOP + 0.002; sheet.receiveShadow = true; scene.add(sheet);
  const c2 = canvas(2048, 2048), tex2 = toTexture(c2);
  const sheet2 = new THREE.Mesh(new THREE.PlaneGeometry(B, B), new THREE.MeshStandardMaterial({ map: tex2, roughness: 0.55, transparent: true, opacity: 0 }));
  sheet2.rotation.x = -Math.PI / 2; sheet2.position.y = TOP + 0.004; scene.add(sheet2);
  // marco dorado fino
  const trim = new THREE.Mesh(new THREE.BoxGeometry(B + 0.16, 0.04, B + 0.16), new THREE.MeshStandardMaterial({ color: '#d8a64a', metalness: 0.85, roughness: 0.3 }));
  trim.position.y = TOP - 0.026; scene.add(trim);

  // casilla resaltada
  const hl = new THREE.Mesh(new THREE.RingGeometry(CELL * 0.43, CELL * 0.5, 4, 1, Math.PI / 4), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.0, depthWrite: false }));
  hl.rotation.x = -Math.PI / 2; hl.scale.set(1.0, 1.0, 1); hl.position.y = TOP + 0.01; scene.add(hl);

  const icons = {};
  async function loadIcons(map) { await Promise.all(Object.keys(map).map(async (k) => { if (!icons[k]) icons[k] = await svgImage(map[k]); })); }
  async function draw(target, cells) {
    const g = target.getContext('2d'), S = 2048, cs = S / 8;
    const bg = g.createLinearGradient(0, 0, S, S); bg.addColorStop(0, '#24452f'); bg.addColorStop(1, '#16301f');
    g.fillStyle = bg; g.fillRect(0, 0, S, S);
    try { await document.fonts.load('900 60px Figtree'); } catch (e) {}
    cells.forEach((cell, i) => {
      const { r, c: col } = COORD[i];
      const x = col * cs, y = r * cs, p = 9;
      g.save();
      g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 14; g.shadowOffsetY = 6;
      roundRect(g, x + p, y + p, cs - p * 2, cs - p * 2, 38);
      const gr = g.createLinearGradient(x, y, x + cs, y + cs); gr.addColorStop(0, shade(cell.color, 0.18)); gr.addColorStop(1, shade(cell.color, -0.08));
      g.fillStyle = gr; g.fill(); g.restore();
      roundRect(g, x + p + 5, y + p + 5, cs - p * 2 - 10, cs - p * 2 - 10, 32);
      g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 4; g.stroke();
      if (cell.icon && icons[cell.icon]) { const s = cell.big ? 0.7 : 0.52; g.drawImage(icons[cell.icon], x + cs * (1 - s) / 2, y + cs * (1 - s) / 2 + 10, cs * s, cs * s); }
      if (i > 0) {
        g.font = '900 58px Figtree, system-ui, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'top';
        g.fillStyle = cell.dark ? 'rgba(255,255,255,.92)' : 'rgba(22,18,27,.75)';
        g.fillText(String(i), x + 30, y + 26);
      }
      if (cell.label) {
        g.font = '900 34px Figtree, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
        g.fillStyle = cell.dark ? '#fff' : 'rgba(22,18,27,.8)';
        g.fillText(cell.label.toUpperCase(), x + cs / 2, y + cs - 30);
      }
    });
  }
  async function setCells(cells, animate) {
    const all = {}; cells.forEach((cl) => { if (cl.icon && opt.icons[cl.icon]) all[cl.icon] = opt.icons[cl.icon]; });
    await loadIcons(all);
    if (!animate) { await draw(c, cells); tex.needsUpdate = true; stage.invalidate(); return; }
    await draw(c2, cells); tex2.needsUpdate = true;
    await tween(stage, 650, (k) => { sheet2.material.opacity = k; });
    const g = c.getContext('2d'); g.drawImage(c2, 0, 0); tex.needsUpdate = true;
    sheet2.material.opacity = 0; stage.invalidate();
  }

  // fichas: la que eligió cada uno, en 3D. Solas en su casilla se ven grandes; si coinciden varias, se apiñan.
  const pawns = {};
  const scaleFor = (k) => (k <= 1 ? 1 : k === 2 ? 0.82 : k <= 4 ? 0.68 : k <= 6 ? 0.58 : k <= 9 ? 0.5 : 0.42);
  // flecha que marca a quien le toca
  const marker = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.2, 24), new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.35, roughness: 0.3 }));
  marker.rotation.x = Math.PI; marker.visible = false; marker.castShadow = false; scene.add(marker);
  async function addPawn(p, slot) {
    const t = makeToken(p.token || 'peon', p.tokenSVG || '', p.color);
    const g = new THREE.Group();
    g.add(t.group);
    const body = addBox(w, [0, -5, 0], [0.2, 0.3, 0.2]);
    scene.add(g);
    pawns[p.id] = { g, fig: t.fig, flat: t.flat, top: t.top, body, slot, pos: 0, s: 1, p };
    place(p.id, 0, true);
    stage.invalidate();
  }
  function idsAt(i, add, skip) {
    return Object.values(pawns).filter((pw) => (pw.pos === i && pw.p.id !== skip) || pw.p.id === add)
      .sort((a, b) => a.slot - b.slot).map((pw) => pw.p.id);
  }
  function layoutOf(i, ids) {
    const grid = slotGrid(ids.length), sc = scaleFor(ids.length), c = cellPos(i), out = {};
    ids.forEach((id, j) => { out[id] = { v: new THREE.Vector3(c.x + grid[j][0] * CELL, TOP, c.z + grid[j][1] * CELL), s: sc }; });
    return out;
  }
  function setBody(pw, v, sc) { pw.body.position.set(v.x, TOP + 0.3 * sc, v.z); }
  function applyScale(pw, sc) { pw.s = sc; pw.g.scale.setScalar(sc); }
  /* recoloca las fichas de una casilla (las demás se apartan con un pequeño deslizamiento) */
  function relayout(i, ms, skip, add) {
    const ids = idsAt(i, add, skip), L = layoutOf(i, ids);
    ids.forEach((id) => {
      if (id === add || pawns[id].moving) return;
      const pw = pawns[id], a = pw.g.position.clone(), b = L[id].v, s0 = pw.s, s1 = L[id].s;
      setBody(pw, b, s1);
      if (!ms) { pw.g.position.copy(b); applyScale(pw, s1); return; }
      tween(stage, ms, (k) => { const e = easeInOut(k); pw.g.position.lerpVectors(a, b, e); applyScale(pw, s0 + (s1 - s0) * e); });
    });
    return L;
  }
  function place(id, i, instant) {
    const pw = pawns[id], from = pw.pos; pw.pos = i;
    relayout(i, instant ? 0 : 260);
    if (from !== i) relayout(from, instant ? 0 : 260);
    stage.invalidate();
  }
  function spot(id, i) { return layoutOf(i, idsAt(i, id))[id].v.clone(); }
  async function hop(id, i, ms, height) {
    const pw = pawns[id], from = pw.pos, a = pw.g.position.clone();
    const L = relayout(i, ms || 240, null, id);
    pw.pos = i;
    if (from !== i) relayout(from, ms || 240);
    const b = L[id].v, s0 = pw.s, s1 = L[id].s;
    setBody(pw, b, s1);
    if (follow === id) focusPoint(b, zoomNear, 5.5);
    pw.moving = true;
    await tween(stage, ms || 240, (k) => {
      const e = easeInOut(k);
      pw.g.position.lerpVectors(a, b, e);
      pw.g.position.y = TOP + Math.sin(Math.PI * k) * (height || 0.55);
      applyScale(pw, s0 + (s1 - s0) * e);
      pw.fig.scale.y = 1 - Math.sin(Math.PI * k) * 0.06;
    });
    pw.moving = false;
  }

  // cámara
  const dir = new THREE.Vector3(0, 1.28, 1).normalize();
  let farD = 20, zoomNear = 0.32, follow = null;
  stage.onResize(() => { farD = fitDistance(camera, B / 2 + 0.9, (B / 2 + 0.9) * 0.86) + 1.5; if (!follow) overview(true); else focusPoint(pawns[follow].g.position, zoomNear); });
  function focusPoint(v, zoom, speed, instant) {
    const t = new THREE.Vector3(v.x * 0.97, TOP, v.z * 0.97 - 0.15);
    rig.to(t.clone().add(dir.clone().multiplyScalar(farD * zoom)), t, instant, speed);
  }
  function overview(instant) { follow = null; rig.to(dir.clone().multiplyScalar(farD).add(new THREE.Vector3(0, 0, 0.6)), new THREE.Vector3(0, 0, 0.6), instant, 2.2); }
  function focus(id) { follow = id; if (pawns[id]) focusPoint(pawns[id].g.position, zoomNear, 2.6); }
  stage.onFrame((dt, t) => {
    const moving = rig.update(dt);
    let idle = false;
    Object.values(pawns).forEach((pw) => {
      // las fichas planas siempre miran a la cámara para que se vea bien la figura
      if (pw.flat) pw.fig.rotation.y = Math.atan2(camera.position.x - pw.g.position.x, camera.position.z - pw.g.position.z);
      if (pw.cur) {
        marker.visible = true;
        marker.position.set(pw.g.position.x, pw.g.position.y + pw.top * pw.s + 0.26 + Math.sin(t * 3) * 0.05, pw.g.position.z);
        marker.rotation.y = t * 1.6;
        idle = true;
      }
    });
    if (hl.material.opacity > 0) { hl.material.opacity = 0.55 + Math.sin(t * 5) * 0.3; idle = true; }
    return moving ? true : (idle ? 'idle' : false);
  });

  // dado
  const die = makeDie(w, { size: 0.62, onHit: opt.onHit, color: '#ffffff' });
  scene.add(die.mesh); die.mesh.visible = false;
  physicsLoop(stage, w, [die]);
  async function roll(id) {
    const pw = pawns[id], at = pw.g.position.clone();
    die.mesh.visible = true; die.mesh.scale.setScalar(1);
    focusPoint(at, zoomNear * 1.18, 2.6);
    const toward = new THREE.Vector3(at.x * 0.6, 0, at.z * 0.6);
    const from = new THREE.Vector3(Math.max(-4, Math.min(4, toward.x)), TOP + 2.2, Math.min(4.2, toward.z + 3.2));
    throwDice([die], from, toward, { speed: 7, spread: 1.4, spin: 24 });
    const [r] = await settle(stage, w, [die]);
    await new Promise((res) => setTimeout(res, 450));
    tween(stage, 300, (k) => die.mesh.scale.setScalar(1 - k * 0.999)).then(() => { die.mesh.visible = false; die.body.position.set(0, -5, 0); die.body.sleep(); });
    return r.label;
  }

  function highlight(i) {
    stage.invalidate();
    if (i == null) { hl.material.opacity = 0; return; }
    const v = cellPos(i); hl.position.set(v.x, TOP + 0.012, v.z); hl.material.opacity = 0.6;
  }
  function setCurrent(id) {
    Object.values(pawns).forEach((pw) => { pw.cur = pw.p.id === id; });
    const pw = pawns[id];
    if (pw) marker.material.color.set(pw.p.color), marker.material.emissive.set(pw.p.color);
    marker.visible = !!pw;
    stage.invalidate();
  }
  async function celebrate(i) {
    const v = cellPos(i);
    follow = null;
    let a = 0;
    await tween(stage, 2600, (k) => {
      a = k * Math.PI * 1.2;
      const d = farD * 0.5;
      const p = new THREE.Vector3(v.x + Math.sin(a) * d * 0.7, d * 0.75, v.z + Math.cos(a) * d * 0.7);
      rig.to(p, v, false, 3);
    });
  }

  return {
    stage, setCells, addPawn, place, hop, focus, overview, roll, highlight, setCurrent, celebrate,
    pawnAt(id) { return pawns[id] ? pawns[id].pos : 0; },
    dispose() { stage.dispose(); }
  };
}
