// Bandeja de dados: tapete con marco de madera que ocupa la pantalla y dados que se lanzan de verdad.
import * as THREE from 'three';
import { createStage, createRig } from './stage.js';
import { createWorld, addFloor, addBox, makeDie, throwDice, settle, physicsLoop } from './dice.js';
import { wood, felt } from './textures.js';

export function createTray(host, opt = {}) {
  const stage = createStage(host, { fov: 34, shadowSize: 10, fog: opt.fog || '#0b0a0f', fogNear: 26, fogFar: 60, envIntensity: 0.6 });
  const { scene, camera } = stage;
  const w = createWorld();
  addFloor(w, 0);
  const rig = createRig(camera, 2.6);
  const dir = new THREE.Vector3(0, 1, 0.42).normalize();

  // suelo de madera oscura bajo la bandeja
  const table = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshStandardMaterial({ map: wood({ base: '#3b2414', seed: 11, repeat: [8, 8] }), roughness: 0.7 }));
  table.rotation.x = -Math.PI / 2; table.position.y = -0.62; table.receiveShadow = true;
  scene.add(table);

  const feltMat = new THREE.MeshStandardMaterial({ map: felt(opt.felt || '#1f6b45', { repeat: [3, 3] }), roughness: 0.95 });
  const woodMat = new THREE.MeshStandardMaterial({ map: wood({ base: opt.rim || '#7a4524', seed: 5 }), roughness: 0.45, metalness: 0.05 });
  const tray = new THREE.Group(); scene.add(tray);
  let walls = [], hw = 4, hd = 5;

  function build() {
    tray.clear(); walls.forEach((b) => w.world.removeBody(b)); walls = [];
    const aspect = stage.width / stage.height;
    // tamaño de la bandeja según la forma de la pantalla
    hd = 5.2; hw = Math.max(2.6, Math.min(7.5, hd * aspect * 1.02));
    const T = 0.55, H = 0.75;
    const base = new THREE.Mesh(new THREE.BoxGeometry(hw * 2 + T * 2, 0.6, hd * 2 + T * 2), woodMat);
    base.position.y = -0.31; base.receiveShadow = true; tray.add(base);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2, hd * 2), feltMat);
    f.rotation.x = -Math.PI / 2; f.position.y = 0.002; f.receiveShadow = true; tray.add(f);
    [[0, -hd - T / 2, hw + T, T / 2], [0, hd + T / 2, hw + T, T / 2], [-hw - T / 2, 0, T / 2, hd], [hw + T / 2, 0, T / 2, hd]].forEach(([x, z, sx, sz]) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(sx * 2, H, sz * 2), woodMat);
      m.position.set(x, H / 2, z); m.castShadow = true; m.receiveShadow = true; tray.add(m);
      walls.push(addBox(w, [x, 2, z], [sx, 4, sz]));
    });
    const d = Math.max(hw / Math.tan(Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * aspect)), hd / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) * 1.08 + 1.5;
    home.copy(dir).multiplyScalar(d); home.z += 0.2;
    rig.to(home, new THREE.Vector3(0, 0, 0.25), !built);
    built = true;
  }
  const home = new THREE.Vector3();
  let built = false;
  stage.onResize(() => build());

  const dice = (opt.dice || [{}]).map((spec, i, all) => {
    const d = makeDie(w, Object.assign({ size: opt.size || 1.25, onHit: opt.onHit }, spec));
    scene.add(d.mesh);
    d.place((i - (all.length - 1) / 2) * 1.9, d.size / 2 + 0.01, 0.6, 2);
    return d;
  });
  physicsLoop(stage, w, dice);
  stage.onFrame((dt) => rig.update(dt));


  // encuadra los dados en la zona que queda libre (arriba de la tarjeta de resultado)
  function frameDice() {
    const H = Math.max(1, stage.height), W = Math.max(1, stage.width);
    const fr = opt.frame ? opt.frame() : { top: 0, bottom: H };
    const top = Math.max(0, fr.top || 0), bot = Math.min(H, fr.bottom || H);
    const r = Math.max(0.24, (bot - top) / H);
    const o = (H / 2 - (top + bot) / 2) / (H / 2);
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    dice.forEach((d) => {
      const p = d.mesh.position, s = d.size * 0.8;
      x0 = Math.min(x0, p.x - s); x1 = Math.max(x1, p.x + s); z0 = Math.min(z0, p.z - s); z1 = Math.max(z1, p.z + s);
    });
    const dir2 = new THREE.Vector3(0, 1.4, 0.42).normalize(), sinP = dir2.y;
    const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), aspect = W / H;
    const D = Math.max(6.5, ((x1 - x0) / 2) / (t * aspect * 0.9), ((z1 - z0) * sinP / 2) / (t * r * 0.9));
    const target = new THREE.Vector3((x0 + x1) / 2, 0, (z0 + z1) / 2 + (o * t * D) / sinP);
    rig.to(target.clone().add(dir2.multiplyScalar(D)), target, false, 2.4);
  }

  let busy = false;
  async function roll() {
    if (busy) return null;
    busy = true;
    rig.to(home, new THREE.Vector3(0, 0, 0.25), false, 3);
    throwDice(dice, new THREE.Vector3(0, 2.6, hd - 0.9), new THREE.Vector3((Math.random() - 0.5) * hw, 0, -hd * 0.35), { speed: 11 + hd * 0.6, spread: hw * 0.8 });
    const res = await settle(stage, w, dice);
    frameDice();
    busy = false;
    return res;
  }
  return { stage, roll, dice, get busy() { return busy; }, dispose() { stage.dispose(); } };
}
