// Escenario 3D común: renderer, luces, entorno, cámara y bucle.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export function createStage(host, opt = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'g3d';
  host.appendChild(wrap);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = opt.exposure || 1.05;
  wrap.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  if (opt.fog) scene.fog = new THREE.Fog(opt.fog, opt.fogNear || 20, opt.fogFar || 60);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;
  if ('environmentIntensity' in scene) scene.environmentIntensity = opt.envIntensity == null ? 0.55 : opt.envIntensity;

  const camera = new THREE.PerspectiveCamera(opt.fov || 38, 1, 0.1, 300);
  scene.add(new THREE.HemisphereLight(0xfff6ee, 0x2b1d14, 0.55));
  const sun = new THREE.DirectionalLight(0xfff0dd, opt.sun == null ? 2.3 : opt.sun);
  sun.position.set(6, 14, 8);
  sun.castShadow = true;
  const sm = dpr > 1.5 ? 2048 : 1024;
  sun.shadow.mapSize.set(sm, sm);
  const S = opt.shadowSize || 9;
  Object.assign(sun.shadow.camera, { left: -S, right: S, top: S, bottom: -S, near: 1, far: 60 });
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);
  const fill = new THREE.DirectionalLight(0xc9d8ff, 0.5);
  fill.position.set(-8, 6, -4);
  scene.add(fill);

  /* bucle con render bajo demanda: solo pinta cuando algo se mueve (ahorra batería) */
  const frames = new Set();
  const resizers = [];
  let w = 1, h = 1, raf = 0, last = performance.now(), alive = true, dirty = 2, lastDraw = 0;
  function resize() {
    const r = wrap.getBoundingClientRect();
    w = Math.max(1, Math.round(r.width)); h = Math.max(1, Math.round(r.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    resizers.forEach((f) => f(w, h));
    dirty = 2;
  }
  const ro = new ResizeObserver(resize);
  ro.observe(wrap);
  resize();
  function loop(now) {
    if (!alive) return;
    raf = requestAnimationFrame(loop);
    if (document.hidden) { last = now; return; }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    let busy = false, idle = false;
    frames.forEach((f) => { const r = f(dt, now / 1000); if (r === true) busy = true; else if (r === 'idle') idle = true; });
    if (busy || dirty > 0 || (idle && now - lastDraw > 33)) {
      renderer.render(scene, camera);
      lastDraw = now;
      if (dirty > 0) dirty--;
    }
  }
  raf = requestAnimationFrame(loop);

  return {
    THREE, renderer, scene, camera, sun, el: wrap,
    get width() { return w; }, get height() { return h; },
    onFrame(f) { frames.add(f); dirty = 2; return () => frames.delete(f); },
    invalidate() { dirty = 2; },
    onResize(f) { resizers.push(f); f(w, h); },
    dispose() {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) [].concat(o.material).forEach((m) => {
          Object.keys(m).forEach((k) => { if (m[k] && m[k].isTexture) m[k].dispose(); });
          m.dispose();
        });
      });
      env.dispose(); pmrem.dispose(); renderer.dispose();
      if (renderer.forceContextLoss) renderer.forceContextLoss();
      wrap.remove();
    }
  };
}

/* cámara que se desliza suave hacia donde le pidas */
export function createRig(camera, speed = 3.2) {
  const pos = camera.position.clone(), tgt = new THREE.Vector3();
  const dPos = pos.clone(), dTgt = tgt.clone();
  let k = speed;
  return {
    to(p, t, instant, s) {
      dPos.copy(p); dTgt.copy(t); k = s || speed;
      if (instant) { pos.copy(p); tgt.copy(t); camera.position.copy(pos); camera.lookAt(tgt); }
    },
    update(dt) {
      const a = 1 - Math.exp(-dt * k);
      pos.lerp(dPos, a); tgt.lerp(dTgt, a);
      camera.position.copy(pos); camera.lookAt(tgt);
      return pos.distanceToSquared(dPos) > 1e-5 || tgt.distanceToSquared(dTgt) > 1e-5;
    },
    get target() { return tgt; },
    get pos() { return pos; }
  };
}

/* distancia para que un ancho y un alto quepan en pantalla */
export function fitDistance(camera, halfW, halfH) {
  const v = THREE.MathUtils.degToRad(camera.fov) / 2;
  const hz = Math.atan(Math.tan(v) * camera.aspect);
  return Math.max(halfW / Math.tan(hz), halfH / Math.tan(v));
}

export function ease(t) { return 1 - Math.pow(1 - t, 3); }
export function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
export function tween(stage, ms, fn) {
  return new Promise((res) => {
    let t = 0;
    const off = stage.onFrame((dt) => {
      t += dt * 1000;
      const k = Math.min(1, t / ms);
      fn(k);
      if (k >= 1) { off(); res(); stage.invalidate(); }
      return true;
    });
  });
}
