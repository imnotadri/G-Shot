// Tablero de la Oca: tablero de madera con su lámina, fichas de pie con medallón, dado físico y cámara que sigue al jugador.
import * as THREE from 'three';
import { createStage, createRig, fitDistance, tween, easeInOut } from './stage.js';
import { createWorld, addFloor, addBox, makeDie, throwDice, settle, physicsLoop } from './dice.js';
import { wood, badge, toTexture, canvas, svgImage, shade, roundRect } from './textures.js';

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
const SLOTS = [[-0.24, 0.16], [0.24, 0.16], [-0.24, -0.2], [0.24, -0.2], [0, -0.02], [0, 0.34], [-0.36, -0.02], [0.36, -0.02]];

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

  // fichas
  const pawns = {};
  const lathe = new THREE.LatheGeometry([[0, 0], [0.3, 0], [0.31, 0.05], [0.27, 0.1], [0.19, 0.15], [0.13, 0.32], [0.11, 0.46], [0.18, 0.5], [0.18, 0.54], [0.1, 0.57], [0, 0.57]].map((p) => new THREE.Vector2(p[0], p[1])), 40);
  const headGeo = new THREE.SphereGeometry(0.155, 32, 20);
  async function addPawn(p, slot) {
    const mat = new THREE.MeshPhysicalMaterial({ color: p.color, roughness: 0.22, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.12 });
    const g = new THREE.Group();
    const b = new THREE.Mesh(lathe, mat), h = new THREE.Mesh(headGeo, mat);
    h.position.y = 0.7; b.castShadow = h.castShadow = true;
    const fig = new THREE.Group(); fig.add(b, h); g.add(fig);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: await badge(p), transparent: true, depthWrite: false }));
    sp.scale.set(0.62, 0.62, 1); sp.position.y = 1.32; g.add(sp);
    const body = addBox(w, [0, TOP + 0.45, 0], [0.24, 0.45, 0.24]);
    scene.add(g);
    pawns[p.id] = { g, fig, sp, body, slot, pos: 0, p };
    place(p.id, 0, true);
    stage.invalidate();
  }
  function slotOf(id) { return SLOTS[pawns[id].slot % SLOTS.length]; }
  function spot(id, i) { const v = cellPos(i), s = slotOf(id); v.x += s[0] * CELL; v.z += s[1] * CELL; return v; }
  function place(id, i, instant) {
    const pw = pawns[id]; pw.pos = i; const v = spot(id, i);
    if (instant) pw.g.position.copy(v);
    pw.body.position.set(v.x, TOP + 0.45, v.z);
    stage.invalidate();
  }
  async function hop(id, i, ms, height) {
    const pw = pawns[id], a = pw.g.position.clone(), b = spot(id, i);
    pw.pos = i; pw.body.position.set(b.x, TOP + 0.45, b.z);
    if (follow === id) focusPoint(b, zoomNear, 5.5);
    await tween(stage, ms || 240, (k) => {
      const e = easeInOut(k);
      pw.g.position.lerpVectors(a, b, e);
      pw.g.position.y = TOP + Math.sin(Math.PI * k) * (height || 0.55);
      pw.fig.scale.y = 1 - Math.sin(Math.PI * k) * 0.06;
    });
  }

  // cámara
  const dir = new THREE.Vector3(0, 1.28, 1).normalize();
  let farD = 20, zoomNear = 0.42, follow = null;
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
    Object.values(pawns).forEach((pw) => { if (pw.cur) { pw.sp.position.y = 1.32 + Math.sin(t * 2.6) * 0.06; idle = true; } else pw.sp.position.y = 1.32; });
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
  function setCurrent(id) { Object.values(pawns).forEach((pw) => { pw.cur = pw.p.id === id; pw.sp.scale.setScalar(pw.cur ? 0.78 : 0.56); }); stage.invalidate(); }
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
