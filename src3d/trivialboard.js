// Tablero del Trivial en 3D: rueda de madera con su lámina, fichas de cada uno, dado físico y casillas que brillan para elegir.
import * as THREE from 'three';
import { createStage, createRig, fitDistance, tween, easeInOut } from './stage.js';
import { createWorld, addFloor, addBox, makeDie, throwDice, settle, physicsLoop } from './dice.js';
import { wood, toTexture, canvas, svgImage } from './textures.js';
import { makeToken } from './tokens.js';

const B = 10, TOP = 0.25;
/* del lienzo del tablero (1000 × 1000) al mundo */
function toWorld(xy) { return new THREE.Vector3((xy[0] - 500) / 1000 * B, TOP, (xy[1] - 500) / 1000 * B); }

export function createTrivialBoard(host, opt = {}) {
  const stage = createStage(host, { fov: 36, shadowSize: 8.5, fog: '#0c0912', fogNear: 28, fogFar: 70, envIntensity: 0.6 });
  const { scene, camera } = stage;
  const rig = createRig(camera, 2.8);
  const w = createWorld();
  addFloor(w, TOP);
  // paredes invisibles para que el dado no se salga
  const H = 3, R = B / 2;
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; addBox(w, [Math.cos(a) * (R + 0.3), TOP + H / 2, Math.sin(a) * (R + 0.3)], [0.3, H / 2, 1.5]).quaternion.setFromAxisAngle({ x: 0, y: 1, z: 0 }, -a); }

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshStandardMaterial({ map: wood({ base: '#2c1a10', seed: 17, repeat: [9, 9] }), roughness: 0.78 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -0.3; floor.receiveShadow = true; scene.add(floor);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.42, R + 0.5, 0.55, 96), new THREE.MeshStandardMaterial({ map: wood({ base: '#6d3d1f', seed: 5 }), roughness: 0.45 }));
  base.position.y = TOP - 0.28; base.castShadow = true; base.receiveShadow = true; scene.add(base);
  const trim = new THREE.Mesh(new THREE.TorusGeometry(R + 0.06, 0.045, 12, 128), new THREE.MeshStandardMaterial({ color: '#d8a64a', metalness: 0.85, roughness: 0.3 }));
  trim.rotation.x = Math.PI / 2; trim.position.y = TOP + 0.005; scene.add(trim);
  const c = canvas(2048, 2048), tex = toTexture(c);
  const sheet = new THREE.Mesh(new THREE.CircleGeometry(R, 128), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5, metalness: 0.02 }));
  sheet.rotation.x = -Math.PI / 2; sheet.position.y = TOP + 0.002; sheet.receiveShadow = true; scene.add(sheet);
  // la textura del círculo se mapea del cuadrado: girada para que coincida con el lienzo
  sheet.rotation.z = 0;
  async function setSVG(svg) {
    const img = await svgImage(svg);
    const g = c.getContext('2d'); g.clearRect(0, 0, 2048, 2048); g.drawImage(img, 0, 0, 2048, 2048);
    tex.needsUpdate = true; stage.invalidate();
  }

  // casillas a las que se puede ir: anillos que laten y se tocan
  const targets = new THREE.Group(); scene.add(targets);
  const ringGeo = new THREE.RingGeometry(0.24, 0.38, 48);
  let pickCb = null, tList = [];
  function setTargets(list, cb) {
    targets.clear(); tList = list || []; pickCb = cb || null;
    tList.forEach((t) => {
      const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: '#ffe27a', transparent: true, opacity: 0.85, depthWrite: false }));
      m.rotation.x = -Math.PI / 2; const v = toWorld(t.xy); m.position.set(v.x, TOP + 0.02, v.z); m.userData.id = t.id;
      const dot = new THREE.Mesh(new THREE.CircleGeometry(0.24, 32), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.4, depthWrite: false }));
      dot.rotation.x = -Math.PI / 2; dot.position.set(v.x, TOP + 0.018, v.z);
      targets.add(m, dot);
    });
    if (tList.length) {
      const box = new THREE.Box3(); tList.forEach((t) => box.expandByPoint(toWorld(t.xy)));
      const ctr = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
      const span = Math.max(size.x, size.z) / 2 + 1.4;
      follow = null; rig.to(ctr.clone().add(dir.clone().multiplyScalar(Math.min(farD, Math.max(farD * 0.42, fitDistance(camera, span, span * 0.86) + 1)))), ctr, false, 2.4);
    }
    stage.invalidate();
  }
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -TOP);
  stage.renderer.domElement.addEventListener('click', (e) => {
    if (!pickCb || !tList.length) return;
    const r = stage.renderer.domElement.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const hit = new THREE.Vector3();
    if (!ray.ray.intersectPlane(plane, hit)) return;
    let best = null, bd = 0.75;
    tList.forEach((t) => { const d = toWorld(t.xy).distanceTo(hit); if (d < bd) { bd = d; best = t; } });
    if (best) { const f = pickCb; pickCb = null; f(best.id); }
  });

  // fichas
  const pawns = {}, NODES = opt.nodes || {};
  const slot = (n, i) => { if (n <= 1) return [0, 0]; const a = i / n * Math.PI * 2; const r = n <= 3 ? 0.2 : 0.26; return [Math.cos(a) * r, Math.sin(a) * r]; };
  const scaleFor = (k) => (k <= 1 ? 0.62 : k <= 3 ? 0.5 : k <= 6 ? 0.42 : 0.34);
  const marker = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.18, 24), new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.35, roughness: 0.3 }));
  marker.rotation.x = Math.PI; marker.visible = false; scene.add(marker);
  function addPawn(p, at) {
    const t = makeToken(p.token || 'peon', p.tokenSVG || '', p.color);
    const g = new THREE.Group(); g.add(t.group); scene.add(g);
    pawns[p.id] = { g, fig: t.fig, flat: t.flat, top: t.top, pos: at || 'h', s: 1, p };
    relayout(at || 'h', 0); stage.invalidate();
  }
  function idsAt(node, add) { return Object.values(pawns).filter((pw) => pw.pos === node || pw.p.id === add).map((pw) => pw.p.id); }
  function layoutOf(node, ids) {
    const v = toWorld(NODES[node]), sc = scaleFor(ids.length), out = {};
    ids.forEach((id, j) => { const o = slot(ids.length, j); out[id] = { v: new THREE.Vector3(v.x + o[0], TOP, v.z + o[1]), s: sc }; });
    return out;
  }
  function relayout(node, ms, add) {
    const ids = idsAt(node, add), L = layoutOf(node, ids);
    ids.forEach((id) => {
      if (id === add || pawns[id].moving) return;
      const pw = pawns[id], a = pw.g.position.clone(), b = L[id].v, s0 = pw.s, s1 = L[id].s;
      if (!ms) { pw.g.position.copy(b); pw.s = s1; pw.g.scale.setScalar(s1); return; }
      tween(stage, ms, (k) => { const e = easeInOut(k); pw.g.position.lerpVectors(a, b, e); pw.s = s0 + (s1 - s0) * e; pw.g.scale.setScalar(pw.s); });
    });
    return L;
  }
  async function hop(id, node, ms) {
    const pw = pawns[id], from = pw.pos, a = pw.g.position.clone();
    const L = relayout(node, ms || 220, id);
    pw.pos = node; if (from !== node) relayout(from, ms || 220);
    const b = L[id].v, s0 = pw.s, s1 = L[id].s;
    if (follow === id) focusPoint(b, 0.42, 5);
    pw.moving = true;
    await tween(stage, ms || 220, (k) => {
      const e = easeInOut(k);
      pw.g.position.lerpVectors(a, b, e); pw.g.position.y = TOP + Math.sin(Math.PI * k) * 0.45;
      pw.s = s0 + (s1 - s0) * e; pw.g.scale.setScalar(pw.s);
    });
    pw.moving = false;
  }
  function place(id, node) { const pw = pawns[id], from = pw.pos; pw.pos = node; relayout(node, 0); if (from !== node) relayout(from, 0); stage.invalidate(); }

  // cámara
  const dir = new THREE.Vector3(0, 1.45, 1).normalize();
  let farD = 20, follow = null;
  stage.onResize(() => { farD = fitDistance(camera, R + 0.25, (R + 0.25) * 0.72) + 0.6; if (!follow) overview(true); });
  function focusPoint(v, zoom, speed) { const t = new THREE.Vector3(v.x * 0.95, TOP, v.z * 0.95); rig.to(t.clone().add(dir.clone().multiplyScalar(farD * zoom)), t, false, speed); }
  function overview(instant) { follow = null; rig.to(dir.clone().multiplyScalar(farD).add(new THREE.Vector3(0, 0, 0.45)), new THREE.Vector3(0, 0, 0.45), instant, 2.2); }
  function focus(id) { follow = id; if (pawns[id]) focusPoint(pawns[id].g.position, 0.5, 2.6); }
  stage.onFrame((dt, t) => {
    const moving = rig.update(dt);
    let idle = false;
    Object.values(pawns).forEach((pw) => {
      if (pw.flat) pw.fig.rotation.y = Math.atan2(camera.position.x - pw.g.position.x, camera.position.z - pw.g.position.z);
      if (pw.cur) { marker.visible = true; marker.position.set(pw.g.position.x, pw.g.position.y + pw.top * pw.s + 0.22 + Math.sin(t * 3) * 0.05, pw.g.position.z); marker.rotation.y = t * 1.6; idle = true; }
    });
    if (targets.children.length) { const s = 1 + Math.sin(t * 5) * 0.12; targets.children.forEach((m, i) => { if (i % 2 === 0) { m.scale.set(s, s, 1); m.material.opacity = 0.6 + Math.sin(t * 5) * 0.35; } }); idle = true; }
    return moving ? true : (idle ? 'idle' : false);
  });

  // dado físico
  const die = makeDie(w, { size: 0.55, onHit: opt.onHit, color: '#ffffff' });
  scene.add(die.mesh); die.mesh.visible = false;
  physicsLoop(stage, w, [die]);
  async function roll(id) {
    const pw = pawns[id], at = pw ? pw.g.position.clone() : new THREE.Vector3();
    die.mesh.visible = true; die.mesh.scale.setScalar(1);
    focusPoint(at, 0.55, 2.6);
    const toward = new THREE.Vector3(at.x * 0.6, 0, at.z * 0.6);
    const from = new THREE.Vector3(Math.max(-3.5, Math.min(3.5, toward.x)), TOP + 2.2, Math.min(3.6, toward.z + 3));
    throwDice([die], from, toward, { speed: 7, spread: 1.2, spin: 24 });
    const [r] = await settle(stage, w, [die]);
    await new Promise((res) => setTimeout(res, 420));
    tween(stage, 300, (k) => die.mesh.scale.setScalar(1 - k * 0.999)).then(() => { die.mesh.visible = false; die.body.position.set(0, -5, 0); die.body.sleep(); });
    return r.label;
  }
  function setCurrent(id) {
    Object.values(pawns).forEach((pw) => { pw.cur = pw.p.id === id; });
    const pw = pawns[id];
    if (pw) { marker.material.color.set(pw.p.color); marker.material.emissive.set(pw.p.color); }
    marker.visible = !!pw; stage.invalidate();
  }
  return { stage, setSVG, addPawn, hop, place, focus, overview, roll, setCurrent, setTargets, dispose() { stage.dispose(); } };
}
