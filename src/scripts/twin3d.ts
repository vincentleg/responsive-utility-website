/**
 * Signature 3D scene: an illustrative local energy system built procedurally with Three.js
 * (architectural-model look, orthographic isometric camera). Loaded lazily by EnergyTwin3D.astro.
 *
 * Rules: renders only while visible, no wheel or vertical-drag capture (page scroll stays free),
 * pixel ratio capped, single static frame when the visitor prefers reduced motion, resources disposed on pagehide.
 * States are qualitative: colours and flow speeds, never figures.
 */
import {
  ACESFilmicToneMapping, AmbientLight, BoxGeometry, BufferGeometry, CatmullRomCurve3, Color, CylinderGeometry,
  DirectionalLight, DoubleSide, EdgesGeometry, ExtrudeGeometry, Float32BufferAttribute, Group, HemisphereLight,
  InstancedMesh, LineBasicMaterial, LineSegments, Material, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  Object3D, OrthographicCamera, PCFSoftShadowMap, PlaneGeometry, RingGeometry, Scene, Shape, SphereGeometry,
  TubeGeometry, Vector3, WebGLRenderer,
} from 'three';

export type Mode = 'normal' | 'heat' | 'grid';
export interface TwinApi { setMode(m: Mode): void; dispose(): void; anchors(): Record<string, [number, number]> }

const NAVY = 0x061824;
const MODEL = new Color(0xe9efed);
const EDGE = 0x0e3a4a;
const MINT = new Color(0x6bddce);
const AMBER = new Color(0xffb347);
const RED = new Color(0xff5a4e);
const BLUE = new Color(0x7cc4ff);
/** Thermal ramp, cool to hot (same family as the site's thermal visuals). */
const RAMP = [0x2f6f9f, 0x37b3a4, 0xf2d15b, 0xf08a3e, 0xd9443b].map((c) => new Color(c));
const thermal = (t: number) => {
  const x = Math.min(0.999, Math.max(0, t)) * (RAMP.length - 1);
  const i = Math.floor(x);
  return RAMP[i].clone().lerp(RAMP[i + 1], x - i);
};

type Tinted = { mat: MeshStandardMaterial; heat: number; grid: number };
type Flow = { curve: CatmullRomCurve3; mesh: InstancedMesh; n: number; len: number; offs: number[]; kind: 'supply' | 'gen' | 'storage' | 'peak'; color: Color; target: Color; speed: number };

export function createTwin(canvas: HTMLCanvasElement, opts: { reduced: boolean; onFrame?: () => void }): TwinApi {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;

  const scene = new Scene();
  scene.background = new Color(NAVY);

  /* ---------------- camera: orthographic isometric, gentle azimuth control ---------------- */
  const cam = new OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
  const target = new Vector3(0, 2.2, 0.8);
  const baseAz = 0.38;
  let az = baseAz, azGoal = baseAz;
  const placeCam = () => {
    const r = 40;
    cam.position.set(target.x + r * Math.sin(az), target.y + r * 0.82, target.z + r * Math.cos(az));
    cam.lookAt(target);
  };
  const frame = () => {
    const w = canvas.clientWidth || 800, h = canvas.clientHeight || 600;
    renderer.setSize(w, h, false);
    const aspect = w / h;
    const half = aspect >= 1.25 ? 11.6 : 11.6 * (1.25 / aspect) * 0.92;
    cam.left = -half * aspect; cam.right = half * aspect; cam.top = half; cam.bottom = -half;
    cam.updateProjectionMatrix();
  };

  /* ---------------- light ---------------- */
  scene.add(new HemisphereLight(0xdff3ff, 0x0b2230, 1.25));
  scene.add(new AmbientLight(0xffffff, 0.18));
  const sun = new DirectionalLight(0xffffff, 2.1);
  sun.position.set(-10, 22, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  Object.assign(sun.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 70 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  scene.add(sun);

  const disposables: { dispose(): void }[] = [];
  const keep = <T extends { dispose(): void }>(x: T) => { disposables.push(x); return x; };
  const edgeMat = keep(new LineBasicMaterial({ color: EDGE, transparent: true, opacity: 0.45 }));
  const tinted: Tinted[] = [];
  let treeMat: MeshStandardMaterial | null = null;
  const TREE = new Color(0x6f9c8a);

  /** A building material that can be tinted per scenario. heat/grid: 0..1 exposure level. */
  function modelMat(heat = 0, grid = 0) {
    const mat = keep(new MeshStandardMaterial({ color: MODEL.clone(), roughness: 0.82, metalness: 0.02 }));
    tinted.push({ mat, heat, grid });
    return mat;
  }
  function addMesh(geo: BufferGeometry, mat: Material, x: number, y: number, z: number, parent: Object3D = scene, edges = true) {
    keep(geo);
    const m = new Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true; m.receiveShadow = true;
    parent.add(m);
    if (edges) { const e = new LineSegments(keep(new EdgesGeometry(geo, 20)), edgeMat); m.add(e); }
    return m;
  }
  const box = (w: number, h: number, d: number, mat: Material, x: number, z: number, y0 = 0, parent?: Object3D) => addMesh(new BoxGeometry(w, h, d), mat, x, y0 + h / 2, z, parent);
  /** Gabled roof: triangular prism along x. */
  function gable(w: number, h: number, d: number, mat: Material, x: number, z: number, y0: number) {
    const s = new Shape(); s.moveTo(-d / 2, 0); s.lineTo(d / 2, 0); s.lineTo(0, h); s.closePath();
    const g = new ExtrudeGeometry(s, { depth: w, bevelEnabled: false });
    g.rotateY(Math.PI / 2); g.translate(-w / 2, 0, 0);
    return addMesh(g, mat, x, y0, z);
  }
  /** Sawtooth industrial roof: n right-triangle prisms along z. */
  function sawtooth(w: number, d: number, n: number, h: number, mat: Material, x: number, z: number, y0: number) {
    const step = d / n;
    for (let i = 0; i < n; i++) {
      const s = new Shape(); s.moveTo(0, 0); s.lineTo(step, 0); s.lineTo(step, h); s.closePath();
      const g = new ExtrudeGeometry(s, { depth: w, bevelEnabled: false });
      g.rotateY(-Math.PI / 2); g.translate(w / 2, 0, -d / 2 + i * step);
      addMesh(g, mat, x, y0, z);
    }
  }

  /* ---------------- base: model plinth and drawing grid ---------------- */
  const GW = 30, GD = 22;
  addMesh(new BoxGeometry(GW + 0.6, 0.5, GD + 0.6), keep(new MeshStandardMaterial({ color: 0x0a2433, roughness: 1 })), 0, -0.25, 0, scene, false);
  const ground = addMesh(new PlaneGeometry(GW, GD), keep(new MeshStandardMaterial({ color: 0x113246, roughness: 0.95 })), 0, 0.002, 0, scene, false);
  ground.rotation.x = -Math.PI / 2; ground.castShadow = false;
  {
    const pts: number[] = [];
    for (let x = -GW / 2; x <= GW / 2 + 0.01; x += 1) pts.push(x, 0.01, -GD / 2, x, 0.01, GD / 2);
    for (let z = -GD / 2; z <= GD / 2 + 0.01; z += 1) pts.push(-GW / 2, 0.01, z, GW / 2, 0.01, z);
    const g = keep(new BufferGeometry()); g.setAttribute('position', new Float32BufferAttribute(pts, 3));
    scene.add(new LineSegments(g, keep(new LineBasicMaterial({ color: 0x6bddce, transparent: true, opacity: 0.07 }))));
  }

  /* ---------------- hospital ---------------- */
  const hPod = modelMat(0.5, 0.2), hTow = modelMat(0.94, 0.2), hRoof = modelMat(0.7, 0.2);
  box(7.4, 1.5, 5, hPod, -2, 0);
  box(3.6, 4.2, 2.8, hTow, -3.1, -0.4, 1.5);
  box(2.2, 0.5, 1.6, hRoof, -3.1, -0.4, 5.7);
  // horizontal window bands on the tower
  const band = keep(new MeshStandardMaterial({ color: 0x24505f, roughness: 0.4, metalness: 0.2 }));
  for (let f = 0; f < 4; f++) box(3.64, 0.32, 2.84, band, -3.1, -0.4, 1.5 + 0.55 + f * 1, scene);
  for (let f = 0; f < 1; f++) box(7.44, 0.34, 5.04, band, -2, 0, 0.55);
  // rooftop chillers with fans
  const fans: Mesh[] = [];
  const chillerMat = modelMat(0.82, 0.2);
  const fanMat = keep(new MeshStandardMaterial({ color: 0x1b3d4b, roughness: 0.5 }));
  const glowMat = keep(new MeshBasicMaterial({ color: MINT.clone(), transparent: true, opacity: 0 }));
  [-0.9, 0.3, 1.5].forEach((z) => {
    box(1.4, 0.5, 0.9, chillerMat, 0.6, z, 1.5);
    const fan = addMesh(new BoxGeometry(0.9, 0.04, 0.12), fanMat, 0.6, 2.04, z, scene, false);
    fans.push(fan);
    const glow = addMesh(new RingGeometry(0.36, 0.5, 24), glowMat, 0.6, 2.03, z, scene, false);
    glow.rotation.x = -Math.PI / 2; glow.castShadow = false;
  });

  /* ---------------- public buildings: school, town hall, EV chargers ---------------- */
  const school = modelMat(0.42, 0.1), schoolRoof = modelMat(0.7, 0.1);
  box(6.2, 1.2, 2.2, school, 7.2, -5.2);
  gable(6.2, 0.8, 2.3, schoolRoof, 7.2, -5.2, 1.2);
  const hall = modelMat(0.22, 0.1);
  box(3, 1.9, 2.6, hall, 9.8, 0.2);
  box(0.9, 1.2, 0.9, hall, 9.8, 0.2, 1.9);
  gable(1, 0.5, 1, hall, 9.8, 0.2, 3.1);
  const evMarks: Mesh[] = [];
  const carMats = [0x9bb3c0, 0x5f7f8f, 0xc9d6dc].map((c) => keep(new MeshStandardMaterial({ color: c, roughness: 0.5, metalness: 0.3 })));
  const postMat = keep(new MeshStandardMaterial({ color: 0x1d4a5a, roughness: 0.4 }));
  const evMat = keep(new MeshBasicMaterial({ color: BLUE.clone(), transparent: true, opacity: 0 }));
  [5.6, 6.8, 8].forEach((x, i) => {
    box(0.7, 0.36, 1.25, carMats[i], x, 3.2, 0.02);
    box(0.5, 0.26, 0.7, carMats[i], x, 3.25, 0.38);
    box(0.14, 0.7, 0.14, postMat, x, 4.15);
    const ring = addMesh(new RingGeometry(0.42, 0.56, 24), evMat, x, 0.03, 3.4, scene, false);
    ring.rotation.x = -Math.PI / 2; ring.castShadow = false; evMarks.push(ring);
  });

  /* ---------------- industry: sawtooth sheds, tanks ---------------- */
  const ind = modelMat(0.36, 0.85), indRoof = modelMat(0.55, 0.85);
  box(7, 1.5, 4.2, ind, 8, 7);
  sawtooth(7, 4.2, 4, 0.75, indRoof, 8, 7, 1.5);
  box(3.2, 1, 2, ind, 3.4, 8);
  [[12.6, 5.6], [12.6, 8.2]].forEach(([x, z]) => addMesh(new CylinderGeometry(0.75, 0.75, 2.2, 28), ind, x, 1.1, z));

  box(6.24, 0.3, 2.24, band, 7.2, -5.2, 0.5);
  [0.55, 1.25].forEach((y) => box(3.04, 0.28, 2.64, band, 9.8, 0.2, y));
  box(7.04, 0.26, 4.24, band, 8, 7, 0.95);
  box(3.24, 0.22, 2.04, band, 3.4, 8, 0.55);

  /* ---------------- housing with rooftop PV ---------------- */
  const houseMat = modelMat(0.6, 0.6), houseRoof = modelMat(0.86, 0.6);
  const pvMat = keep(new MeshStandardMaterial({ color: 0x1b4a72, roughness: 0.3, metalness: 0.4, emissive: 0x0a2540, emissiveIntensity: 0.4 }));
  const houses: [number, number][] = [[-13.2, -6.6], [-11, -6.6], [-8.8, -6.6], [-13.2, -3.6], [-11, -3.6], [-8.8, -3.6]];
  houses.forEach(([x, z], i) => {
    box(1.8, 1, 1.9, houseMat, x, z);
    gable(1.8, 0.7, 2, houseRoof, x, z, 1);
    if (i % 2 === 0) { const p = addMesh(new BoxGeometry(1.2, 0.04, 0.7), pvMat, x, 1.42, z + 0.42, scene, false); p.rotation.x = 0.6; }
  });

  /* ---------------- context: streets, parking, trees, glazing bands ---------------- */
  {
    const asphalt = keep(new MeshStandardMaterial({ color: 0x0b2130, roughness: 0.92 }));
    const paint = keep(new MeshBasicMaterial({ color: 0xcfe3e6, transparent: true, opacity: 0.55 }));
    const flat = (w: number, d: number, mat: Material, x: number, z: number, y = 0.012) => {
      const m = addMesh(new PlaneGeometry(w, d), mat, x, y, z, scene, false);
      m.rotation.x = -Math.PI / 2; m.castShadow = false;
      return m;
    };
    flat(22.4, 0.95, asphalt, 3.8, -3.3);          // east-west street
    flat(0.95, 7.5, asphalt, 2.4, 0.45);           // north-south street to the car park
    flat(4.4, 1.9, asphalt, 6.8, 3.2);             // car park with EV bays
    // lane markings and parking bays (instanced)
    const dash = keep(new PlaneGeometry(0.42, 0.05));
    const marks: [number, number, number][] = [];
    for (let x = -7; x < 14.8; x += 0.9) marks.push([x, -3.3, 0]);
    for (let z = -2.6; z < 4; z += 0.9) marks.push([2.4, z, Math.PI / 2]);
    for (const x of [5, 6.2, 7.4, 8.6]) marks.push([x, 3.2, Math.PI / 2]);
    const mk = new InstancedMesh(dash, paint, marks.length);
    const q = new Object3D();
    marks.forEach(([x, z, r], i) => { q.position.set(x, 0.016, z); q.rotation.set(-Math.PI / 2, 0, r); q.scale.set(r ? 3.6 : 1, 1, 1); q.updateMatrix(); mk.setMatrixAt(i, q.matrix); });
    scene.add(mk);
    // trees: trunk + crown, instanced
    const trees: [number, number, number][] = [
      [3.2, -2.55, 1], [4.4, -2.55, 0.9], [5.6, -2.55, 1.05], [6.8, -2.55, 0.95], [12, -2.55, 1], [13.3, -2.55, 0.9],
      [-4.6, 3.2, 1], [-3.3, 3.25, 0.9], [-2, 3.2, 1.05], [-0.7, 3.25, 0.95], [0.6, 3.2, 1],
      [13.8, 1.4, 1], [13.8, 2.7, 0.9], [13.8, 3.9, 1], [-5.6, -4.3, 0.9], [-4.4, -4.3, 1],
    ];
    const crownMat = keep(new MeshStandardMaterial({ color: 0x6f9c8a, roughness: 0.9 }));
    const trunkMat = keep(new MeshStandardMaterial({ color: 0x4a5d5c, roughness: 0.9 }));
    const crowns = new InstancedMesh(keep(new SphereGeometry(0.42, 12, 10)), crownMat, trees.length);
    const trunks = new InstancedMesh(keep(new CylinderGeometry(0.05, 0.07, 0.5, 6)), trunkMat, trees.length);
    trees.forEach(([x, z, s], i) => {
      q.rotation.set(0, 0, 0);
      q.position.set(x, 0.25 * s, z); q.scale.set(s, s, s); q.updateMatrix(); trunks.setMatrixAt(i, q.matrix);
      q.position.set(x, 0.78 * s, z); q.scale.set(s, s * 1.12, s); q.updateMatrix(); crowns.setMatrixAt(i, q.matrix);
    });
    crowns.castShadow = true; trunks.castShadow = true;
    scene.add(crowns, trunks);
    treeMat = crownMat;
  }

  /* ---------------- solar farm (instanced) and wind ---------------- */
  {
    const g = keep(new BoxGeometry(1.5, 0.06, 0.85));
    const cols = 5, rows = 4;
    const inst = new InstancedMesh(g, pvMat, cols * rows);
    const m = new Matrix4(), q = new Object3D();
    let k = 0;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      q.position.set(-1.5 + c * 1.7, 0.55, -8.6 + r * 1.25); q.rotation.set(-0.55, 0, 0); q.updateMatrix();
      m.copy(q.matrix); inst.setMatrixAt(k++, m);
    }
    inst.castShadow = true; inst.receiveShadow = true;
    scene.add(inst);
  }
  const rotors: Group[] = [];
  const towerMat = keep(new MeshStandardMaterial({ color: 0xf1f5f4, roughness: 0.6 }));
  [[-12.6, 1.6], [-12.4, -10 + 1.2]].forEach(([x, z]) => {
    addMesh(new CylinderGeometry(0.07, 0.14, 5.2, 12), towerMat, x, 2.6, z, scene, false);
    const head = new Group(); head.position.set(x, 5.25, z + 0.15); head.rotation.y = 0.5; scene.add(head);
    addMesh(new BoxGeometry(0.28, 0.24, 0.55), towerMat, 0, 0, -0.1, head, false);
    const rotor = new Group(); rotor.position.z = 0.22; head.add(rotor); rotors.push(rotor);
    for (let b = 0; b < 3; b++) {
      const blade = addMesh(new BoxGeometry(0.12, 2.3, 0.03), towerMat, 0, 1.15, 0, undefined as unknown as Object3D, false);
      const arm = new Group(); arm.rotation.z = (b * Math.PI * 2) / 3; arm.add(blade); rotor.add(arm);
    }
  });

  /* ---------------- storage and substation ---------------- */
  const battMat = modelMat(0.15, 0.3);
  const battGlow = keep(new MeshBasicMaterial({ color: MINT.clone(), transparent: true, opacity: 0.0 }));
  [3.2, 4.4, 5.6].forEach((z) => {
    box(2.2, 1, 0.9, battMat, -8, z);
    box(2.22, 0.08, 0.92, battGlow, -8, z, 0.8);
  });
  const subMat = keep(new MeshStandardMaterial({ color: 0xa9bcc6, roughness: 0.55, metalness: 0.35 }));
  [[-12, 6], [-12, 7.6], [-10.6, 6.8]].forEach(([x, z]) => box(1, 1.1, 1, subMat, x, z));
  {
    const pts: number[] = [];
    const fx0 = -13, fx1 = -9.8, fz0 = 5.1, fz1 = 8.6, h = 0.6;
    for (const [a, b] of [[[fx0, fz0], [fx1, fz0]], [[fx1, fz0], [fx1, fz1]], [[fx1, fz1], [fx0, fz1]], [[fx0, fz1], [fx0, fz0]]] as number[][][]) {
      pts.push(a[0], h, a[1], b[0], h, b[1]);
    }
    // pylon and incoming line
    pts.push(-14.4, 0, 10.4, -14, 4, 10.4, -13.6, 0, 10.4, -14, 4, 10.4, -14.8, 3.4, 10.4, -13.2, 3.4, 10.4);
    pts.push(-13.2, 3.4, 10.4, -12, 1.2, 7.6);
    const g = keep(new BufferGeometry()); g.setAttribute('position', new Float32BufferAttribute(pts, 3));
    scene.add(new LineSegments(g, keep(new LineBasicMaterial({ color: 0x8fb3c2, transparent: true, opacity: 0.8 }))));
  }
  const capRing = addMesh(new RingGeometry(2.2, 2.45, 48), keep(new MeshBasicMaterial({ color: RED.clone(), transparent: true, opacity: 0, side: DoubleSide })), -11.4, 0.04, 6.8, scene, false);
  capRing.rotation.x = -Math.PI / 2; capRing.castShadow = false;

  /* ---------------- network and energy flows ---------------- */
  const pipeMat = keep(new MeshStandardMaterial({ color: 0x1f5b6a, roughness: 0.6, emissive: 0x0a3340, emissiveIntensity: 0.5 }));
  const dotGeo = keep(new SphereGeometry(0.12, 10, 8));
  const flows: Flow[] = [];
  const Y = 0.08;
  function flow(points: [number, number][], kind: Flow['kind']) {
    const curve = new CatmullRomCurve3(points.map(([x, z]) => new Vector3(x, Y, z)), false, 'catmullrom', 0.05);
    const tube = new Mesh(keep(new TubeGeometry(curve, Math.max(24, points.length * 16), 0.05, 6, false)), pipeMat);
    tube.receiveShadow = true; scene.add(tube);
    const len = curve.getLength();
    const n = Math.max(4, Math.round(len / 1.1));
    const mat = keep(new MeshBasicMaterial({ color: 0xffffff }));
    const mesh = new InstancedMesh(dotGeo, mat, n);
    scene.add(mesh);
    flows.push({ curve, mesh, n, len, offs: Array.from({ length: n }, (_, i) => i / n), kind, color: MINT.clone(), target: MINT.clone(), speed: 0.9 });
  }
  const S: [number, number] = [-10.6, 5.6];
  flow([S, [-7, 5.6], [-7, 3.4], [-5.8, 3.4], [-5.8, 2.6]], 'supply');           // substation → hospital
  flow([[-6.9, 4.4], [-6.2, 4.4], [-6.2, 3.8]], 'storage');                      // battery → hospital feeder
  flow([S, [-10.6, 1.2], [-6.6, -2.2], [-6.6, -3.6], [-7.8, -3.6]], 'peak');    // substation → housing
  flow([[-12.4, 1.2], [-11.2, 1.2], [-10.6, 2]], 'gen');                         // wind → network
  flow([[-0.2, -6.4], [-0.2, -3.2], [-1, -3.2], [-1, -2.6]], 'gen');             // solar farm → hospital
  flow([[3.4, -6.4], [3.4, -5.2], [4.1, -5.2]], 'gen');                          // solar farm → school
  flow([[-5.8, 4.6], [1.4, 4.6], [1.4, 3.9], [5.6, 3.9]], 'supply');             // feeder → EV chargers
  flow([[1.4, 4.6], [1.4, 6.2], [4.5, 6.2], [4.5, 7]], 'peak');                  // feeder → industry
  flow([[5.6, 3.9], [8.2, 3.9], [8.2, 1.6]], 'supply');                          // → town hall

  /* ---------------- scenario state ---------------- */
  let mode: Mode = 'normal';
  const colorGoal = new Map<MeshStandardMaterial, Color>();
  const glowGoal = { chill: 0, batt: 0, ev: 0, cap: 0 };
  const glowNow = { chill: 0, batt: 0, ev: 0, cap: 0 };
  let fanSpeed = 2, fanGoal = 2;
  function applyMode(m: Mode) {
    mode = m;
    for (const t of tinted) {
      const c = m === 'heat' ? thermal(t.heat) : m === 'grid' ? (t.grid > 0.5 ? MODEL.clone().lerp(AMBER, 0.62 * t.grid) : MODEL.clone().multiplyScalar(0.66)) : MODEL.clone();
      colorGoal.set(t.mat, c);
    }
    for (const f of flows) {
      if (m === 'normal') { f.target.copy(f.kind === 'gen' ? MINT : f.kind === 'storage' ? MINT : MINT); f.speed = f.kind === 'storage' ? 0.5 : 0.9; }
      if (m === 'heat') { f.target.copy(f.kind === 'gen' ? MINT : AMBER); f.speed = f.kind === 'supply' ? 1.6 : 1.1; }
      if (m === 'grid') { f.target.copy(f.kind === 'peak' ? RED : f.kind === 'gen' ? MINT.clone().multiplyScalar(0.55) : f.kind === 'storage' ? MINT : AMBER); f.speed = f.kind === 'peak' ? 2 : f.kind === 'gen' ? 0.35 : 1.3; }
    }
    if (treeMat) colorGoal.set(treeMat, m === 'heat' ? thermal(0.08) : m === 'grid' ? TREE.clone().multiplyScalar(0.6) : TREE.clone());
    glowGoal.chill = m === 'heat' ? 0.9 : 0;
    glowGoal.batt = m === 'grid' ? 0.95 : m === 'normal' ? 0.35 : 0.2;
    glowGoal.ev = m === 'grid' ? 0.85 : 0;
    glowGoal.cap = m === 'grid' ? 0.8 : 0;
    fanGoal = m === 'heat' ? 9 : 2;
    (glowMat.color as Color).copy(m === 'heat' ? AMBER : MINT);
    if (opts.reduced) { snap(); placeDots(0); render(); }
    else wake();
  }
  function snap() {
    for (const [mat, c] of colorGoal) mat.color.copy(c);
    for (const f of flows) f.color.copy(f.target);
    Object.assign(glowNow, glowGoal); fanSpeed = fanGoal;
  }

  /* ---------------- per-frame updates ---------------- */
  const tmp = new Matrix4(), v = new Vector3();
  function placeDots(dt: number) {
    for (const f of flows) {
      const step = (f.speed * dt) / f.len;
      for (let i = 0; i < f.n; i++) {
        f.offs[i] = (((f.offs[i] + step) % 1) + 1) % 1;
        const t = f.kind === 'storage' && mode === 'normal' ? 1 - f.offs[i] : f.offs[i]; // batteries charge in normal mode
        f.curve.getPointAt(t, v);
        tmp.makeTranslation(v.x, v.y + 0.04, v.z);
        f.mesh.setMatrixAt(i, tmp);
      }
      f.mesh.instanceMatrix.needsUpdate = true;
      (f.mesh.material as MeshBasicMaterial).color.copy(f.color);
    }
  }
  let t0 = performance.now(), clock = 0, raf = 0, visible = false, settleUntil = 0;
  function tick(now: number) {
    raf = 0;
    const dt = Math.min(0.05, Math.max(0, (now - t0) / 1000)); t0 = now; // rAF time can precede performance.now() taken at wake clock += dt;
    const k = 1 - Math.exp(-dt * 4);
    for (const [mat, c] of colorGoal) mat.color.lerp(c, k);
    for (const f of flows) f.color.lerp(f.target, k);
    (Object.keys(glowNow) as (keyof typeof glowNow)[]).forEach((key) => { glowNow[key] += (glowGoal[key] - glowNow[key]) * k; });
    fanSpeed += (fanGoal - fanSpeed) * k;
    az += (azGoal - az) * (1 - Math.exp(-dt * 8));
    placeCam();
    fans.forEach((f) => { f.rotation.y += dt * fanSpeed; });
    rotors.forEach((r) => { r.rotation.z -= dt * (mode === 'grid' ? 0.5 : 1.1); });
    const pulse = 0.55 + 0.45 * Math.sin(clock * 4);
    glowMat.opacity = glowNow.chill * pulse;
    battGlow.opacity = glowNow.batt * (mode === 'grid' ? pulse : 1);
    evMat.opacity = glowNow.ev * pulse;
    (capRing.material as MeshBasicMaterial).opacity = glowNow.cap * pulse;
    capRing.scale.setScalar(1 + 0.06 * Math.sin(clock * 4));
    placeDots(dt);
    render();
    if (visible && !document.hidden && (!opts.reduced || now < settleUntil)) raf = requestAnimationFrame(tick);
  }
  function wake() { if (!raf && visible && !document.hidden) { t0 = performance.now(); raf = requestAnimationFrame(tick); } }
  function render() { renderer.render(scene, cam); opts.onFrame?.(); }

  /* ---------------- anchors for HTML hotspots ---------------- */
  const ANCH: Record<string, Vector3> = {
    hospital: new Vector3(-3.1, 6.6, -0.4), public: new Vector3(8.6, 3.6, -2.4), industry: new Vector3(8, 3, 7),
    housing: new Vector3(-11, 2.4, -5.1), renewables: new Vector3(4.2, 1.6, -7.6), storage: new Vector3(-9.8, 2.2, 5.4),
  };
  function anchors() {
    const out: Record<string, [number, number]> = {};
    for (const [id, p] of Object.entries(ANCH)) { v.copy(p).project(cam); out[id] = [((v.x + 1) / 2) * 100, ((1 - v.y) / 2) * 100]; }
    return out;
  }

  /* ---------------- input: horizontal drag only (vertical scroll stays with the page) ---------------- */
  let drag: { x: number; y: number; az: number; active: boolean } | null = null;
  const onDown = (e: PointerEvent) => { if (e.button !== 0) return; drag = { x: e.clientX, y: e.clientY, az: azGoal, active: false }; };
  const onMove = (e: PointerEvent) => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.active) { if (Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) { drag.active = true; canvas.setPointerCapture?.(e.pointerId); } else if (Math.abs(dy) > 6) { drag = null; return; } else return; }
    azGoal = Math.max(baseAz - 0.7, Math.min(baseAz + 0.7, drag.az - dx * 0.006));
    if (opts.reduced) { az = azGoal; placeCam(); render(); } else wake();
  };
  const onUp = () => { drag = null; };
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  canvas.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      azGoal = Math.max(baseAz - 0.7, Math.min(baseAz + 0.7, azGoal + (e.key === 'ArrowLeft' ? 0.15 : -0.15)));
      if (opts.reduced) { az = azGoal; placeCam(); render(); } else wake();
    }
  });

  /* ---------------- visibility, resize, cleanup ---------------- */
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) wake(); }, { rootMargin: '80px' });
  io.observe(canvas);
  const ro = new ResizeObserver(() => { frame(); render(); });
  ro.observe(canvas);
  const onVis = () => { if (!document.hidden) wake(); };
  document.addEventListener('visibilitychange', onVis);

  frame(); placeCam(); applyMode('normal'); snap(); placeDots(0); render();
  if (opts.reduced) settleUntil = 0;

  function dispose() {
    cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
    document.removeEventListener('visibilitychange', onVis);
    window.removeEventListener('pointerup', onUp);
    flows.forEach((f) => f.mesh.dispose());
    disposables.forEach((d) => d.dispose());
    renderer.dispose();
  }
  return { setMode: applyMode, dispose, anchors };
}
