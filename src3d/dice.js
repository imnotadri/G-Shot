// Dados físicos: se lanzan, chocan, ruedan y se paran de verdad (cannon-es).
import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { dieFace } from './textures.js';

// caras de la caja: +x, -x, +y, -y, +z, -z (opuestas suman 7)
export const PIP_VALUES = [3, 4, 1, 6, 2, 5];
const NORMALS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map((n) => new CANNON.Vec3(n[0], n[1], n[2]));

export function createWorld() {
  const world = new CANNON.World({ gravity: new CANNON.Vec3(0, -36, 0) });
  world.allowSleep = true;
  world.broadphase = new CANNON.NaiveBroadphase();
  world.solver.iterations = 14;
  const mats = { dice: new CANNON.Material('dice'), floor: new CANNON.Material('floor'), wall: new CANNON.Material('wall') };
  world.addContactMaterial(new CANNON.ContactMaterial(mats.dice, mats.floor, { friction: 0.32, restitution: 0.34 }));
  world.addContactMaterial(new CANNON.ContactMaterial(mats.dice, mats.wall, { friction: 0.04, restitution: 0.58 }));
  world.addContactMaterial(new CANNON.ContactMaterial(mats.dice, mats.dice, { friction: 0.18, restitution: 0.42 }));
  return { world, mats, CANNON };
}

export function addFloor(w, y = 0) {
  const b = new CANNON.Body({ mass: 0, material: w.mats.floor, shape: new CANNON.Plane() });
  b.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
  b.position.set(0, y, 0);
  w.world.addBody(b);
  return b;
}
export function addBox(w, pos, half, mat) {
  const b = new CANNON.Body({ mass: 0, material: mat || w.mats.wall, shape: new CANNON.Box(new CANNON.Vec3(half[0], half[1], half[2])) });
  b.position.set(pos[0], pos[1], pos[2]);
  w.world.addBody(b);
  return b;
}

export function makeDie(w, opt = {}) {
  const size = opt.size || 1;
  const geo = new RoundedBoxGeometry(size, size, size, 4, size * 0.15);
  const labels = opt.faces || PIP_VALUES;
  const mats = labels.map((l) => new THREE.MeshPhysicalMaterial({
    map: dieFace(l, { color: opt.color, ink: opt.ink, heart: opt.heart }),
    roughness: 0.28, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.25
  }));
  const mesh = new THREE.Mesh(geo, mats);
  mesh.castShadow = true; mesh.receiveShadow = true;
  const h = size / 2 * 0.97;
  const body = new CANNON.Body({
    mass: 1, material: w.mats.dice, shape: new CANNON.Box(new CANNON.Vec3(h, h, h)),
    linearDamping: 0.06, angularDamping: 0.08, allowSleep: true, sleepSpeedLimit: 0.16, sleepTimeLimit: 0.3
  });
  w.world.addBody(body);
  const die = {
    mesh, body, size, labels,
    sync() { mesh.position.copy(body.position); mesh.quaternion.copy(body.quaternion); },
    top() {
      let best = -2, bi = 0;
      NORMALS.forEach((n, i) => { const v = body.quaternion.vmult(n); if (v.y > best) { best = v.y; bi = i; } });
      return { index: bi, label: labels[bi], tilt: best };
    },
    place(x, y, z, faceUp) {
      body.position.set(x, y, z);
      body.velocity.setZero(); body.angularVelocity.setZero();
      const q = new CANNON.Quaternion();
      const up = faceUp == null ? 2 : faceUp;
      // gira para que la cara pedida quede arriba
      const turns = { 0: [0, 0, Math.PI / 2], 1: [0, 0, -Math.PI / 2], 2: [0, 0, 0], 3: [Math.PI, 0, 0], 4: [-Math.PI / 2, 0, 0], 5: [Math.PI / 2, 0, 0] }[up];
      q.setFromEuler(turns[0], Math.random() * Math.PI * 2 * 0 + turns[1], turns[2]);
      const yaw = new CANNON.Quaternion(); yaw.setFromEuler(0, (Math.random() - 0.5) * 0.6, 0);
      body.quaternion.copy(yaw.mult(q));
      body.sleep();
      die.sync();
    }
  };
  if (opt.onHit) {
    let lastHit = 0;
    body.addEventListener('collide', (e) => {
      const v = Math.abs(e.contact.getImpactVelocityAlongNormal());
      const now = performance.now();
      if (v > 1.2 && now - lastHit > 55) { lastHit = now; opt.onHit(Math.min(1, v / 14)); }
    });
  }
  return die;
}

/* lanza los dados desde "from" hacia "to" */
export function throwDice(dice, from, to, opt = {}) {
  const n = dice.length;
  dice.forEach((d, i) => {
    const b = d.body;
    const off = (i - (n - 1) / 2) * d.size * 1.5;
    const px = from.x + off + (Math.random() - 0.5) * 0.4, py = from.y + Math.random() * 0.8, pz = from.z + (Math.random() - 0.5) * 0.6;
    b.wakeUp();
    b.position.set(px, py, pz);
    const q = new CANNON.Quaternion(); q.setFromEuler(Math.random() * 6.28, Math.random() * 6.28, Math.random() * 6.28);
    b.quaternion.copy(q);
    const dx = to.x - px + (Math.random() - 0.5) * (opt.spread || 1.6), dz = to.z - pz + (Math.random() - 0.5) * (opt.spread || 1.6);
    const len = Math.hypot(dx, dz) || 1, sp = (opt.speed || 9) * (0.85 + Math.random() * 0.35);
    b.velocity.set(dx / len * sp, -(2 + Math.random() * 3), dz / len * sp);
    const s = opt.spin || 26;
    b.angularVelocity.set((Math.random() - 0.5) * s, (Math.random() - 0.5) * s, (Math.random() - 0.5) * s);
  });
}

/* espera a que se paren; si alguno queda de canto, le da un toquecito */
export function settle(stage, w, dice, opt = {}) {
  return new Promise((res) => {
    let still = 0, t = 0, nudges = 0;
    const off = stage.onFrame((dt) => {
      t += dt;
      const moving = dice.some((d) => d.body.velocity.length() > 0.08 || d.body.angularVelocity.length() > 0.12);
      stage.invalidate();
      still = moving ? 0 : still + dt;
      if (still > 0.3 || t > (opt.timeout || 5)) {
        const bad = dice.filter((d) => d.top().tilt < 0.94);
        if (bad.length && nudges < 3 && t < 7) {
          nudges++; still = 0;
          bad.forEach((d) => { d.body.wakeUp(); d.body.velocity.set((Math.random() - 0.5) * 2, 5, (Math.random() - 0.5) * 2); d.body.angularVelocity.set((Math.random() - 0.5) * 9, 0, (Math.random() - 0.5) * 9); });
          return;
        }
        off();
        res(dice.map((d) => d.top()));
      }
    });
  });
}

/* paso de física + copia a las mallas */
export function physicsLoop(stage, w, dice) {
  return stage.onFrame((dt) => {
    const awake = dice.some((d) => d.body.sleepState !== 2 && d.mesh.visible);
    if (!awake) return false;
    w.world.step(1 / 60, dt, 5);
    dice.forEach((d) => d.sync());
    return true;
  });
}
