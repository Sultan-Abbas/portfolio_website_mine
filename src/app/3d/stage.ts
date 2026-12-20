import * as THREE from 'three';

export type DemoId = 'turntable' | 'exploded' | 'light' | 'modeling' | 'cloth';

export interface Stage {
  show: (id: DemoId) => void;
  /** Turntable: 1 spins. Exploded and light: 0 to 1. Modeling: 1 is wireframe. Cloth: any change drops it again. */
  set: (value: number) => void;
  turn: (radians: number) => void;
  dispose: () => void;
}

interface Demo {
  group: THREE.Group;
  set?: (value: number) => void;
  tick?: (dt: number) => void;
}

const LIGHT = 0xe4e4e0;
const MID = 0x8d8d8d;
const DARK = 0x3b3b3b;
const RED = 0xff1f24;

export function createStage(host: HTMLElement, reducedMotion: boolean): Stage {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  const key = new THREE.DirectionalLight(0xffffff, 2.6);
  key.position.set(3, 4, 5);
  const rim = new THREE.DirectionalLight(0xffffff, 1.1);
  rim.position.set(-4, 2, -4);
  scene.add(key, rim, new THREE.HemisphereLight(0xffffff, 0x777777, 1.5));

  const pivot = new THREE.Group();
  scene.add(pivot);

  // Outlines follow the theme's ink colour so they read on a black or a light band.
  const ink = new THREE.LineBasicMaterial();
  const syncInk = () => ink.color.set(getComputedStyle(host).color);
  syncInk();
  const themeWatcher = new MutationObserver(syncInk);
  themeWatcher.observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });

  const part = (
    parent: THREE.Object3D,
    geometry: THREE.BufferGeometry,
    color: number,
    position: [number, number, number] = [0, 0, 0],
    rotation: [number, number, number] = [0, 0, 0],
    look: THREE.MeshStandardMaterialParameters = {}
  ) => {
    const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color, roughness: 0.6, ...look }));
    mesh.position.set(...position);
    mesh.rotation.set(...rotation);
    mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geometry, 28), ink));
    parent.add(mesh);
    return mesh;
  };

  const builders: Record<DemoId, () => Demo> = {
    turntable: () => buildCar(part),
    exploded: () => buildHeadphones(part),
    light: () => buildBottle(part, key),
    modeling: () => buildDrone(part, reducedMotion),
    cloth: () => buildCloth(part, reducedMotion)
  };

  let demo: Demo = { group: new THREE.Group() };
  let id: DemoId = 'turntable';
  let spinning = false;

  const clear = () => {
    demo.group.traverse((o) => {
      if (o instanceof THREE.Mesh || o instanceof THREE.LineSegments) {
        o.geometry.dispose();
        if (o.material !== ink) (o.material as THREE.Material).dispose();
      }
    });
    pivot.remove(demo.group);
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    const distance = 7.4 * Math.max(1, 1.25 / camera.aspect);
    camera.position.set(0, distance * 0.3, distance);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  };
  const sizeWatcher = new ResizeObserver(resize);
  sizeWatcher.observe(host);
  resize();

  // Horizontal drags orbit; vertical touch drags still scroll the page (touch-action: pan-y).
  let last: { x: number; y: number } | null = null;
  const down = (e: PointerEvent) => {
    last = { x: e.clientX, y: e.clientY };
    host.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (!last) return;
    pivot.rotation.y += (e.clientX - last.x) * 0.01;
    pivot.rotation.x = THREE.MathUtils.clamp(pivot.rotation.x + (e.clientY - last.y) * 0.008, -0.5, 1);
    last = { x: e.clientX, y: e.clientY };
  };
  const up = () => {
    last = null;
  };
  host.addEventListener('pointerdown', down);
  host.addEventListener('pointermove', move);
  host.addEventListener('pointerup', up);
  host.addEventListener('pointercancel', up);

  let before = 0;
  const frame = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.05);
    before = now;
    if (spinning && !last) pivot.rotation.y += dt * 0.6;
    demo.tick?.(dt);
    renderer.render(scene, camera);
  };
  // Only render while the stage is on screen.
  const viewWatcher = new IntersectionObserver(([entry]) => renderer.setAnimationLoop(entry.isIntersecting ? frame : null));
  viewWatcher.observe(host);

  return {
    show(next) {
      clear();
      id = next;
      spinning = false;
      key.position.set(3, 4, 5);
      pivot.rotation.set(0.05, next === 'exploded' ? -0.55 : 0.6, 0);
      demo = builders[next]();
      pivot.add(demo.group);
    },
    set(value) {
      if (id === 'turntable') spinning = value === 1;
      demo.set?.(value);
    },
    turn(radians) {
      pivot.rotation.y += radians;
    },
    dispose() {
      clear();
      renderer.setAnimationLoop(null);
      themeWatcher.disconnect();
      sizeWatcher.disconnect();
      viewWatcher.disconnect();
      host.removeEventListener('pointerdown', down);
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerup', up);
      host.removeEventListener('pointercancel', up);
      ink.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    }
  };
}

type Part = (
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  color: number,
  position?: [number, number, number],
  rotation?: [number, number, number],
  look?: THREE.MeshStandardMaterialParameters
) => THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;

/** Extrudes a side profile and centres it on its depth. */
function profile(points: [number, number][], depth: number, bevel: number) {
  const shape = new THREE.Shape();
  shape.moveTo(...points[0]);
  points.slice(1).forEach((p) => shape.lineTo(...p));
  shape.closePath();
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 1 });
  g.translate(0, 0, -depth / 2);
  return g;
}

function buildCar(part: Part): Demo {
  const group = new THREE.Group();
  const body: [number, number][] = [
    [-2.1, -0.35], [2.05, -0.35], [2.15, -0.1], [2.0, 0.1], [0.95, 0.27], [-1.65, 0.36], [-2.15, 0.28]
  ];
  const cabin: [number, number][] = [[0.95, 0.27], [0.2, 0.78], [-0.75, 0.82], [-1.7, 0.36]];
  part(group, profile(body, 1.5, 0.08), RED, [0, 0, 0], [0, 0, 0], { roughness: 0.35 });
  part(group, profile(cabin, 1.15, 0.05), DARK, [0, 0.04, 0], [0, 0, 0], { roughness: 0.2 });
  for (const x of [-1.3, 1.3]) {
    for (const z of [-0.8, 0.8]) {
      part(group, new THREE.CylinderGeometry(0.43, 0.43, 0.28, 28), DARK, [x, -0.38, z], [Math.PI / 2, 0, 0]);
      part(group, new THREE.CylinderGeometry(0.25, 0.25, 0.31, 6), LIGHT, [x, -0.38, z], [Math.PI / 2, 0, 0]);
    }
  }
  for (const z of [-0.55, 0.55]) part(group, new THREE.BoxGeometry(0.1, 0.09, 0.34), LIGHT, [2.15, 0.02, z]);
  part(group, new THREE.BoxGeometry(0.4, 0.05, 1.6), DARK, [-2.0, 0.55, 0]);
  for (const z of [-0.6, 0.6]) part(group, new THREE.BoxGeometry(0.08, 0.2, 0.06), DARK, [-2.0, 0.43, z]);
  return { group };
}

function buildHeadphones(part: Part): Demo {
  const group = new THREE.Group();
  const moves: { mesh: THREE.Object3D; from: THREE.Vector3; by: THREE.Vector3 }[] = [];
  const add = (mesh: THREE.Object3D, by: [number, number, number]) =>
    moves.push({ mesh, from: mesh.position.clone(), by: new THREE.Vector3(...by) });

  add(part(group, new THREE.TorusGeometry(1.12, 0.1, 10, 40, Math.PI), DARK, [0, 0.1, 0]), [0, 0.55, 0]);
  add(part(group, new THREE.TorusGeometry(0.98, 0.09, 10, 32, Math.PI * 0.6), RED, [0, 0.1, 0], [0, 0, Math.PI * 0.2]), [0, 0.12, 0]);
  const side: [number, number, number] = [0, 0, Math.PI / 2];
  for (const s of [-1, 1]) {
    add(part(group, new THREE.BoxGeometry(0.12, 0.75, 0.22), LIGHT, [s * 1.14, -0.15, 0]), [s * 0.2, 0.2, 0]);
    add(part(group, new THREE.CylinderGeometry(0.6, 0.6, 0.12, 32), RED, [s * 1.26, -0.55, 0], side), [s * 1.0, 0, 0]);
    add(part(group, new THREE.CylinderGeometry(0.64, 0.64, 0.24, 32), LIGHT, [s * 1.08, -0.55, 0], side), [s * 0.5, 0, 0]);
    add(part(group, new THREE.CylinderGeometry(0.4, 0.4, 0.08, 24), MID, [s * 0.92, -0.55, 0], side), [s * 0.08, 0, 0]);
    add(part(group, new THREE.TorusGeometry(0.47, 0.15, 12, 32), DARK, [s * 0.85, -0.55, 0], [0, Math.PI / 2, 0]), [s * -0.3, 0, 0]);
  }
  return {
    group,
    set: (v) => moves.forEach(({ mesh, from, by }) => mesh.position.copy(from).addScaledVector(by, v))
  };
}

function buildBottle(part: Part, key: THREE.DirectionalLight): Demo {
  const group = new THREE.Group();
  const slab = (w: number, h: number, d: number) =>
    profile([[-w, -h], [w, -h], [w, h], [-w, h]], d, 0.08);
  part(group, slab(0.72, 0.72, 0.5), RED, [0, -0.5, 0], [0, 0, 0], { roughness: 0.3 });
  part(group, slab(0.9, 0.98, 0.72), 0xffffff, [0, -0.4, 0], [0, 0, 0], {
    transparent: true, opacity: 0.28, roughness: 0.05, metalness: 0.1, depthWrite: false
  });
  part(group, new THREE.CylinderGeometry(0.26, 0.26, 0.2, 28), LIGHT, [0, 0.74, 0], [0, 0, 0], { metalness: 0.5, roughness: 0.3 });
  part(group, new THREE.CylinderGeometry(0.42, 0.42, 0.72, 40), DARK, [0, 1.18, 0], [0, 0, 0], { metalness: 0.4, roughness: 0.28 });
  part(group, new THREE.BoxGeometry(0.8, 0.42, 0.02), LIGHT, [0, -0.5, 0.46]);
  return {
    group,
    set: (v) => {
      const a = (v - 0.5) * Math.PI * 1.5;
      key.position.set(Math.sin(a) * 6, 3.2, Math.cos(a) * 6);
    }
  };
}

function buildDrone(part: Part, reducedMotion: boolean): Demo {
  const group = new THREE.Group();
  const rotors: THREE.Object3D[] = [];
  part(group, new THREE.BoxGeometry(1.25, 0.28, 0.72, 4, 1, 3), LIGHT);
  part(group, new THREE.BoxGeometry(0.8, 0.16, 0.5, 3, 1, 2), RED, [-0.05, 0.22, 0]);
  part(group, new THREE.SphereGeometry(0.2, 16, 12), DARK, [0.62, -0.2, 0]);
  for (const x of [-1, 1]) {
    for (const z of [-1, 1]) {
      const a = Math.atan2(z * 0.85, x);
      part(group, new THREE.BoxGeometry(1.5, 0.12, 0.16, 6, 1, 1), MID, [x * 0.72, 0.02, z * 0.62], [0, -a, 0]);
      part(group, new THREE.CylinderGeometry(0.15, 0.18, 0.28, 16), DARK, [x * 1.28, 0.12, z * 1.09]);
      const rotor = new THREE.Group();
      rotor.position.set(x * 1.28, 0.3, z * 1.09);
      rotor.rotation.y = x * z * 0.7;
      part(rotor, new THREE.BoxGeometry(1.25, 0.02, 0.11, 8, 1, 1), RED);
      group.add(rotor);
      rotors.push(rotor);
    }
    part(group, new THREE.CylinderGeometry(0.03, 0.03, 0.5, 8), MID, [0, -0.36, x * 0.38], [x * 0.35, 0, 0]);
    part(group, new THREE.CylinderGeometry(0.035, 0.035, 1.3, 8), MID, [0, -0.6, x * 0.47], [0, 0, Math.PI / 2]);
  }
  return {
    group,
    set: (v) =>
      group.traverse((o) => {
        if (o instanceof THREE.Mesh) o.material.wireframe = v === 1;
        if (o instanceof THREE.LineSegments) o.visible = v !== 1;
      }),
    tick: reducedMotion ? undefined : (dt) => rotors.forEach((r, i) => (r.rotation.y += dt * (i % 2 ? 3 : -3)))
  };
}

/** A small Verlet cloth that falls over a ball. */
function buildCloth(part: Part, reducedMotion: boolean): Demo {
  const group = new THREE.Group();
  const N = 30;
  const SIZE = 3;
  const BALL = new THREE.Vector3(0, -0.2, 0);
  const R = 0.82;
  const FLOOR = -1.2;
  part(group, new THREE.SphereGeometry(R, 32, 20), LIGHT, BALL.toArray());

  const geometry = new THREE.PlaneGeometry(SIZE, SIZE, N, N);
  const cloth = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: RED, roughness: 0.75, side: THREE.DoubleSide }));
  group.add(cloth);

  const count = (N + 1) * (N + 1);
  const pos = geometry.attributes.position.array as Float32Array;
  const prev = new Float32Array(pos.length);
  const links: [number, number, number][] = [];
  const rest = SIZE / N;
  for (let y = 0; y <= N; y++) {
    for (let x = 0; x <= N; x++) {
      const i = y * (N + 1) + x;
      if (x < N) links.push([i, i + 1, rest]);
      if (y < N) links.push([i, i + N + 1, rest]);
      if (x < N && y < N) links.push([i, i + N + 2, rest * Math.SQRT2], [i + 1, i + N + 1, rest * Math.SQRT2]);
    }
  }

  const step = () => {
    for (let k = 0; k < pos.length; k++) {
      const v = (pos[k] - prev[k]) * 0.985;
      prev[k] = pos[k];
      pos[k] += v - (k % 3 === 1 ? 0.0016 : 0);
    }
    for (let pass = 0; pass < 10; pass++) {
      for (const [a, b, length] of links) {
        const i = a * 3;
        const j = b * 3;
        const dx = pos[j] - pos[i];
        const dy = pos[j + 1] - pos[i + 1];
        const dz = pos[j + 2] - pos[i + 2];
        const d = Math.hypot(dx, dy, dz) || 1e-6;
        const s = ((d - length) / d) * 0.5;
        pos[i] += dx * s;
        pos[i + 1] += dy * s;
        pos[i + 2] += dz * s;
        pos[j] -= dx * s;
        pos[j + 1] -= dy * s;
        pos[j + 2] -= dz * s;
      }
    }
    for (let i = 0; i < count * 3; i += 3) {
      const dx = pos[i] - BALL.x;
      const dy = pos[i + 1] - BALL.y;
      const dz = pos[i + 2] - BALL.z;
      const d = Math.hypot(dx, dy, dz) || 1e-6;
      let touching = false;
      if (d < R + 0.035) {
        const s = (R + 0.035) / d;
        pos[i] = BALL.x + dx * s;
        pos[i + 1] = BALL.y + dy * s;
        pos[i + 2] = BALL.z + dz * s;
        touching = true;
      }
      if (pos[i + 1] < FLOOR) {
        pos[i + 1] = FLOOR;
        touching = true;
      }
      if (touching) {
        // Friction: lose most of the velocity on contact.
        for (let k = i; k < i + 3; k++) prev[k] += (pos[k] - prev[k]) * 0.6;
      }
    }
  };

  const publish = () => {
    geometry.attributes.position.needsUpdate = true;
    geometry.computeVertexNormals();
  };

  let steps = 0;
  let carry = 0;
  const drop = () => {
    for (let i = 0; i < count; i++) {
      const x = ((i % (N + 1)) / N - 0.5) * SIZE;
      const z = (Math.floor(i / (N + 1)) / N - 0.5) * SIZE;
      // A slight turn and tilt keeps the folds from being perfectly symmetrical.
      pos.set([x * 0.96 - z * 0.28, 1.25 + x * 0.06, x * 0.28 + z * 0.96], i * 3);
    }
    prev.set(pos);
    steps = 0;
    if (reducedMotion) for (; steps < 420; steps++) step();
    publish();
    geometry.computeBoundingSphere();
  };
  drop();
  cloth.frustumCulled = false;

  return {
    group,
    set: drop,
    tick: (dt) => {
      if (steps >= 420) return;
      carry = Math.min(carry + dt * 60, 3);
      for (; carry >= 1; carry--, steps++) step();
      publish();
    }
  };
}
