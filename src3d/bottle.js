// La botella: mesa redonda de madera, botella de cristal que gira y jugadores alrededor.
import * as THREE from 'three';
import { createStage, createRig, fitDistance, tween } from './stage.js';
import { wood, felt, badge, toTexture, canvas } from './textures.js';

export function createBottle(host, opt = {}) {
  const stage = createStage(host, { fov: 34, shadowSize: 8, fog: '#0b0a0f', fogNear: 30, fogFar: 70, envIntensity: 0.6, exposure: 1.05, sun: 1.5 });
  const { scene, camera } = stage;
  const rig = createRig(camera, 2.4);
  const R = 4.6;

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshStandardMaterial({ map: wood({ base: '#2d1b10', seed: 17, repeat: [10, 10] }), roughness: 0.8 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -1.6; floor.receiveShadow = true; scene.add(floor);

  const top = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.55, R + 0.45, 0.5, 96), [
    new THREE.MeshStandardMaterial({ map: wood({ base: '#7a4524', seed: 9 }), roughness: 0.5 }),
    new THREE.MeshStandardMaterial({ map: wood({ base: '#80492a', seed: 4, rings: true }), roughness: 0.42, metalness: 0.02 }),
    new THREE.MeshStandardMaterial({ color: '#3a2112' })
  ]);
  top.position.y = -0.25; top.receiveShadow = true; top.castShadow = true; scene.add(top);
  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 1.2, 1.2, 32), new THREE.MeshStandardMaterial({ color: '#4a2a16', roughness: 0.6 }));
  leg.position.y = -1.0; scene.add(leg);
  const cloth = new THREE.Mesh(new THREE.CircleGeometry(R - 0.2, 96), new THREE.MeshStandardMaterial({ map: felt(opt.felt || '#1d6b43', { repeat: [3, 3] }), roughness: 0.95 }));
  cloth.rotation.x = -Math.PI / 2; cloth.position.y = 0.004; cloth.receiveShadow = true; scene.add(cloth);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(R - 0.2, 0.05, 12, 120), new THREE.MeshStandardMaterial({ color: '#e7b85c', metalness: 0.9, roughness: 0.25 }));
  ring.rotation.x = Math.PI / 2; ring.position.y = 0.02; scene.add(ring);

  // botella de cristal tumbada
  const pts = [[0, -1.55], [0.42, -1.55], [0.5, -1.47], [0.52, -1.3], [0.52, 0.35], [0.5, 0.55], [0.38, 0.85], [0.22, 1.05], [0.18, 1.2], [0.18, 1.6], [0.21, 1.64], [0.21, 1.72], [0, 1.72]].map((p) => new THREE.Vector2(p[0], p[1]));
  const glass = new THREE.MeshPhysicalMaterial({ color: '#1e9a57', roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.04, transparent: true, opacity: 0.86, envMapIntensity: 1.5, side: THREE.DoubleSide });
  const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 48), glass);
  // etiqueta: el texto corre a lo largo de la botella (de la base al cuello) y queda centrado arriba
  const lc = canvas(1024, 440), g = lc.getContext('2d');
  const ltex = toTexture(lc);
  function drawLabel() {
    g.fillStyle = '#fbf3e4'; g.fillRect(0, 0, 1024, 440);
    g.fillStyle = '#ff2e63'; g.fillRect(0, 20, 1024, 14); g.fillRect(0, 406, 1024, 14);
    g.fillStyle = '#8b5cf6'; g.fillRect(0, 44, 1024, 6); g.fillRect(0, 390, 1024, 6);
    let size = 92;
    g.font = '800 ' + size + 'px Unbounded, Figtree, sans-serif';
    const w = g.measureText('G-SHOT').width;
    if (w > 318) size = Math.floor(size * 318 / w);
    g.font = '800 ' + size + 'px Unbounded, Figtree, sans-serif';
    g.fillStyle = '#16121b'; g.textAlign = 'center'; g.textBaseline = 'middle';
    [256, 768].forEach((x) => { g.save(); g.translate(x, 220); g.rotate(-Math.PI / 2); g.fillText('G-SHOT', 0, 0); g.restore(); });
    ltex.needsUpdate = true;
  }
  drawLabel();
  if (document.fonts && document.fonts.load) document.fonts.load('800 64px Unbounded').then(() => { drawLabel(); stage.invalidate(); }).catch(() => {});
  const label = new THREE.Mesh(new THREE.CylinderGeometry(0.53, 0.53, 1.5, 48, 1, true), new THREE.MeshStandardMaterial({ map: ltex, roughness: 0.6 }));
  label.position.y = -0.48;
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.225, 0.2, 32), new THREE.MeshStandardMaterial({ color: '#f2c14e', metalness: 0.85, roughness: 0.28 }));
  cap.position.y = 1.66;
  const inner = new THREE.Group(); inner.add(body, label, cap);
  inner.rotation.z = -Math.PI / 2; // cuello hacia +x
  inner.traverse((o) => { if (o.isMesh) { o.castShadow = true; } });
  const bottle = new THREE.Group(); bottle.add(inner); bottle.position.y = 0.7; bottle.scale.setScalar(1.32); scene.add(bottle);
  // foco cálido sobre la mesa
  const spot = new THREE.SpotLight(0xfff1dc, 42, 0, Math.PI / 5.2, 0.75, 1);
  spot.position.set(0, 14, 2); spot.target.position.set(0, 0, 0); spot.castShadow = true;
  spot.shadow.mapSize.set(1024, 1024); spot.shadow.bias = -0.0004;
  scene.add(spot, spot.target);

  // jugadores alrededor
  const n = opt.players.length, seats = [];
  const angle = (k) => Math.PI / 2 - (k * Math.PI * 2) / n;
  opt.players.forEach(async (p, k) => {
    const a = angle(k);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: await badge(p, { name: true }), transparent: true, depthWrite: false }));
    const sc = n > 10 ? 1.45 : n > 6 ? 1.7 : 1.95;
    sp.scale.set(sc, sc * 340 / 256, 1);
    sp.position.set(Math.cos(a) * (R + 1.35), 1.2, -Math.sin(a) * (R + 1.35));
    sp.userData.base = sc;
    scene.add(sp); seats[k] = { sp, p };
    stage.invalidate();
  });
  const glow = new THREE.Mesh(new THREE.RingGeometry(0.7, 0.95, 48), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, side: THREE.DoubleSide }));
  glow.rotation.x = -Math.PI / 2; glow.position.y = 0.03; scene.add(glow);

  const dir = new THREE.Vector3(0, 2.1, 1).normalize();
  stage.onResize(() => {
    const d = fitDistance(camera, R + 2.25, (R + 2.4) * 0.9) + 0.5;
    rig.to(dir.clone().multiplyScalar(d).add(new THREE.Vector3(0, 0, 0.3)), new THREE.Vector3(0, 0, 0.3), true);
  });
  stage.onFrame((dt) => rig.update(dt));
  let rot = 0, spinning = false, wob = 0;
  bottle.rotation.y = 0;


  async function spin() {
    if (spinning) return null;
    spinning = true;
    seats.forEach((s) => { if (s) s.sp.scale.set(s.sp.userData.base, s.sp.userData.base * 340 / 256, 1); });
    glow.material.opacity = 0;
    const k = Math.floor(Math.random() * n);
    const target = angle(k) + (Math.random() - 0.5) * (Math.PI / n) * 0.5;
    const cur = ((rot % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const delta = ((target - cur) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
    const from = rot, to = rot + Math.PI * 2 * (4 + Math.floor(Math.random() * 3)) + delta;
    if (opt.onSpin) opt.onSpin();
    let lastTick = 0;
    await tween(stage, 4300, (x) => {
      const e = 1 - Math.pow(1 - x, 3.4);
      rot = from + (to - from) * e;
      bottle.rotation.y = rot;
      bottle.rotation.x = Math.sin(x * 40) * 0.03 * (1 - x);
      bottle.position.y = 0.7 + Math.abs(Math.sin(x * 30)) * 0.04 * (1 - x);
      const seg = Math.floor(rot / (Math.PI * 2 / n));
      if (seg !== lastTick && opt.onTick) { lastTick = seg; opt.onTick(); }
    });
    rot = to;
    const s = seats[k];
    if (s) {
      const a = angle(k);
      glow.position.set(Math.cos(a) * (R - 0.6), 0.03, -Math.sin(a) * (R - 0.6));
      glow.material.color.set(s.p.color);
      await tween(stage, 420, (x) => {
        const b = s.sp.userData.base * (1 + 0.32 * Math.sin(x * Math.PI / 2));
        s.sp.scale.set(b, b * 340 / 256, 1);
        glow.material.opacity = 0.85 * x;
      });
    }
    spinning = false;
    return k;
  }
  return { stage, spin, dispose() { stage.dispose(); } };
}
