// Fichas de la Oca: la ficha que eligió cada jugador (corona, corazón, chupito…) en 3D, con su color, sobre una peana.
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const FIG_H = 0.7;      // alto de la figura (sin la peana)
const BASE_H = 0.08;    // alto de la peana
const DETAIL = { calavera: 'dark', oca: 'dark', dado: 'white', cohete: 'white' };

function tone(hex, dl, ds) {
  const c = new THREE.Color(hex), hsl = {};
  c.getHSL(hsl);
  c.setHSL(hsl.h, Math.min(1, Math.max(0, hsl.s + (ds || 0))), Math.min(1, Math.max(0, hsl.l + dl)));
  return c;
}
function materials(color) {
  return {
    body: new THREE.MeshPhysicalMaterial({ color, roughness: 0.24, metalness: 0.04, clearcoat: 1, clearcoatRoughness: 0.12 }),
    base: new THREE.MeshPhysicalMaterial({ color: tone(color, -0.16, -0.05), roughness: 0.32, metalness: 0.15, clearcoat: 0.7 }),
    white: new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.3 }),
    dark: new THREE.MeshStandardMaterial({ color: '#1b1622', roughness: 0.45 }),
    gold: new THREE.MeshStandardMaterial({ color: '#e7b85c', metalness: 0.9, roughness: 0.25 }),
    leaf: new THREE.MeshStandardMaterial({ color: '#3f9d3a', roughness: 0.5 })
  };
}

/* silueta de la ficha (el mismo dibujo que en los avatares) */
const svgCache = {};
function svgParts(id, inner) {
  if (svgCache[id]) return svgCache[id];
  const txt = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#ffffff">' + inner.replace(/var\(--pc\)/g, '#000000') + '</svg>';
  const data = new SVGLoader().parse(txt);
  const out = { main: [], detail: [], accent: [], strokes: [] };
  data.paths.forEach((path) => {
    const st = path.userData.style || {};
    if (st.fill && st.fill !== 'none') {
      const hex = path.color.getHex();
      const shapes = path.toShapes();
      if (hex === 0xffffff) out.main.push(...shapes);
      else if (hex === 0x000000) { if (!(st.fillOpacity < 1) && !(st.opacity < 1)) out.detail.push(...shapes); }
      else out.accent.push({ shapes, color: path.color.clone() });
    }
    if (st.stroke && st.stroke !== 'none') {
      const hex = new THREE.Color(st.stroke).getHex();
      path.subPaths.forEach((sp) => out.strokes.push({ pts: sp.getPoints(16), w: st.strokeWidth || 1, detail: hex === 0x000000 }));
    }
  });
  svgCache[id] = out;
  return out;
}
const DEPTH = 3.4, BEVEL = 0.6;
function extruded(id, inner, m) {
  const parts = svgParts(id, inner);
  const g = new THREE.Group();
  const opts = { depth: DEPTH, bevelEnabled: true, bevelThickness: BEVEL, bevelSize: 0.45, bevelSegments: 3, curveSegments: 14 };
  if (parts.main.length) g.add(new THREE.Mesh(new THREE.ExtrudeGeometry(parts.main, opts), m.body));
  const front = DEPTH + BEVEL;
  const dmat = DETAIL[id] === 'dark' ? m.dark : m.white;
  if (parts.detail.length) {
    const d = new THREE.Mesh(new THREE.ExtrudeGeometry(parts.detail, { depth: 0.5, bevelEnabled: true, bevelThickness: 0.15, bevelSize: 0.12, bevelSegments: 2, curveSegments: 12 }), dmat);
    d.position.z = front - 0.25; g.add(d);
  }
  parts.accent.forEach((a) => {
    const d = new THREE.Mesh(new THREE.ExtrudeGeometry(a.shapes, { depth: DEPTH * 0.7, bevelEnabled: true, bevelThickness: 0.4, bevelSize: 0.3, bevelSegments: 2 }), new THREE.MeshStandardMaterial({ color: a.color, roughness: 0.4 }));
    d.position.z = DEPTH * 0.15; g.add(d);
  });
  parts.strokes.forEach((s) => {
    if (s.pts.length < 2) return;
    const pts = s.pts.map((p) => new THREE.Vector3(p.x, p.y, s.detail ? front + 0.1 : DEPTH / 2));
    const curve = new THREE.CatmullRomCurve3(pts);
    const mat = s.detail ? dmat : id === 'cereza' ? m.leaf : m.body;
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, s.w * (s.detail ? 0.32 : 0.62), 8, false), mat));
  });
  // centrar: la base del dibujo sobre la peana, mirando hacia +z
  const box = new THREE.Box3().setFromObject(g);
  const size = box.getSize(new THREE.Vector3());
  const k = FIG_H / Math.max(size.y, size.x * 0.92);
  const wrap = new THREE.Group();
  g.position.set(-(box.min.x + box.max.x) / 2, -box.max.y, -(box.min.z + box.max.z) / 2);
  wrap.add(g);
  wrap.scale.set(k, -k, k); // el SVG tiene la y hacia abajo
  wrap.userData.flat = true;
  return wrap;
}

/* figuras que quedan mejor hechas en 3D de verdad */
function pawn(m) {
  const pts = [[0, 0], [0.2, 0], [0.205, 0.035], [0.18, 0.07], [0.125, 0.1], [0.085, 0.215], [0.073, 0.31], [0.12, 0.335], [0.12, 0.36], [0.066, 0.38], [0, 0.38]].map((p) => new THREE.Vector2(p[0], p[1]));
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 40), m.body));
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.105, 32, 20), m.body); head.position.y = 0.47; g.add(head);
  g.scale.setScalar(FIG_H / 0.575);
  return g;
}
function shotGlass(m, color) {
  const g = new THREE.Group();
  const glass = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.05, metalness: 0, clearcoat: 1, transparent: true, opacity: 0.38, side: THREE.DoubleSide, depthWrite: false });
  const prof = [[0, 0], [0.17, 0], [0.19, 0.03], [0.225, 0.52], [0.205, 0.52], [0.172, 0.075], [0, 0.075]].map((p) => new THREE.Vector2(p[0], p[1]));
  const cup = new THREE.Mesh(new THREE.LatheGeometry(prof, 40), glass); cup.renderOrder = 2; g.add(cup);
  const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.172, 0.3, 32), new THREE.MeshPhysicalMaterial({ color, roughness: 0.15, clearcoat: 1, transmission: 0, emissive: tone(color, -0.25), emissiveIntensity: 0.25 }));
  liquid.position.y = 0.075 + 0.15; g.add(liquid);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.215, 0.012, 8, 40), m.white); rim.rotation.x = Math.PI / 2; rim.position.y = 0.52; g.add(rim);
  g.scale.setScalar(FIG_H / 0.56);
  return g;
}
function die(m) {
  const g = new THREE.Group();
  const s = 0.4;
  const cube = new THREE.Mesh(new RoundedBoxGeometry(s, s, s, 4, 0.07), m.body); cube.position.y = s / 2; g.add(cube);
  const pip = new THREE.SphereGeometry(0.036, 16, 10);
  const put = (x, y, z, sx, sy, sz) => { const p = new THREE.Mesh(pip, m.white); p.position.set(x, y, z); p.scale.set(sx, sy, sz); g.add(p); };
  const h = s / 2 + 0.002, o = 0.1;
  [[-o, o], [0, 0], [o, -o]].forEach(([a, b]) => put(a, s / 2 + b, h, 1, 1, 0.35));            // delante: 3
  [[-o, -o], [o, o]].forEach(([a, b]) => put(a, s + 0.002, b, 1, 0.35, 1));                     // arriba: 2
  [[-o, -o], [-o, o], [o, -o], [o, o]].forEach(([a, b]) => put(h, s / 2 + a, b, 0.35, 1, 1));   // derecha: 4
  [[-o, -o], [-o, o], [o, -o], [o, o], [0, 0]].forEach(([a, b]) => put(-h, s / 2 + a, b, 0.35, 1, 1)); // izquierda: 5
  g.rotation.y = 0.5;
  g.scale.setScalar(FIG_H / 0.46);
  return g;
}
function gem(m, color) {
  const prof = [[0, 0], [0.24, 0.3], [0.2, 0.4], [0, 0.42]].map((p) => new THREE.Vector2(p[0], p[1]));
  const mat = new THREE.MeshPhysicalMaterial({ color, roughness: 0.08, metalness: 0.25, clearcoat: 1, flatShading: true });
  const g = new THREE.Group();
  const stone = new THREE.Mesh(new THREE.LatheGeometry(prof, 8), mat); stone.position.y = 0.06; g.add(stone);
  const peg = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.05, 0.08, 16), m.gold); peg.position.y = 0.04; g.add(peg);
  g.scale.setScalar(FIG_H / 0.48);
  return g;
}

/* ficha completa: peana + figura. Devuelve { group, fig, top, flat } */
export function makeToken(id, inner, color) {
  const m = materials(color);
  const group = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.28, BASE_H, 40), m.base);
  base.position.y = BASE_H / 2; base.castShadow = true; base.receiveShadow = true; group.add(base);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.012, 8, 48), m.gold);
  ring.rotation.x = Math.PI / 2; ring.position.y = BASE_H; group.add(ring);
  let fig;
  if (id === 'peon') fig = pawn(m);
  else if (id === 'chupito') fig = shotGlass(m, color);
  else if (id === 'dado') fig = die(m);
  else if (id === 'diamante') fig = gem(m, color);
  else fig = extruded(id, inner, m);
  const holder = new THREE.Group(); holder.position.y = BASE_H; holder.add(fig); group.add(holder);
  group.traverse((o) => { if (o.isMesh && o !== base) { o.castShadow = true; } });
  return { group, fig: holder, top: BASE_H + FIG_H, flat: !!fig.userData.flat };
}
