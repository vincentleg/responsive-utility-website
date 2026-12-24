/**
 * Build-time contour-line ("isoline") generator.
 * Produces lightweight SVG path data from a seeded noise field using marching squares.
 * Runs only during the build: zero JavaScript is shipped for this motif.
 */

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeNoise(seed: number) {
  const rand = mulberry32(seed);
  const size = 256;
  const perm = new Uint8Array(size * 2);
  const vals = new Float32Array(size);
  for (let i = 0; i < size; i++) { perm[i] = i; vals[i] = rand(); }
  for (let i = size - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [perm[i], perm[j]] = [perm[j], perm[i]];
  }
  for (let i = 0; i < size; i++) perm[i + size] = perm[i];
  const lattice = (x: number, y: number) => vals[perm[(perm[x & 255] + y) & 511]];
  const smooth = (t: number) => t * t * (3 - 2 * t);
  const noise = (x: number, y: number) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const u = smooth(xf), v = smooth(yf);
    const a = lattice(xi, yi), b = lattice(xi + 1, yi);
    const c = lattice(xi, yi + 1), d = lattice(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  return (x: number, y: number) => noise(x, y) * 0.62 + noise(x * 2.1, y * 2.1) * 0.28 + noise(x * 4.3, y * 4.3) * 0.1;
}

export interface IsolineOptions {
  seed?: number;
  width?: number;
  height?: number;
  cell?: number;
  levels?: number;
  scale?: number;
}

export function isolines({ seed = 1, width = 1200, height = 700, cell = 22, levels = 10, scale = 0.0032 }: IsolineOptions = {}): string[] {
  const field = makeNoise(seed);
  const cols = Math.ceil(width / cell) + 1;
  const rows = Math.ceil(height / cell) + 1;
  const v: number[][] = [];
  let min = Infinity, max = -Infinity;
  for (let j = 0; j < rows; j++) {
    v[j] = [];
    for (let i = 0; i < cols; i++) {
      const val = field(i * cell * scale + seed * 3.1, j * cell * scale + seed * 1.7);
      v[j][i] = val;
      if (val < min) min = val;
      if (val > max) max = val;
    }
  }
  const paths: string[] = [];
  for (let l = 1; l <= levels; l++) {
    const iso = min + ((max - min) * l) / (levels + 1);
    const segs: [number, number, number, number][] = [];
    for (let j = 0; j < rows - 1; j++) {
      for (let i = 0; i < cols - 1; i++) {
        const a = v[j][i], b = v[j][i + 1], c = v[j + 1][i + 1], d = v[j + 1][i];
        const idx = (a > iso ? 8 : 0) | (b > iso ? 4 : 0) | (c > iso ? 2 : 0) | (d > iso ? 1 : 0);
        if (idx === 0 || idx === 15) continue;
        const x = i * cell, y = j * cell;
        const lerp = (p: number, q: number) => (iso - p) / (q - p);
        const top: [number, number] = [x + cell * lerp(a, b), y];
        const right: [number, number] = [x + cell, y + cell * lerp(b, c)];
        const bottom: [number, number] = [x + cell * lerp(d, c), y + cell];
        const left: [number, number] = [x, y + cell * lerp(a, d)];
        const add = (p: [number, number], q: [number, number]) => segs.push([p[0], p[1], q[0], q[1]]);
        switch (idx) {
          case 1: case 14: add(left, bottom); break;
          case 2: case 13: add(bottom, right); break;
          case 3: case 12: add(left, right); break;
          case 4: case 11: add(top, right); break;
          case 5: add(left, top); add(bottom, right); break;
          case 6: case 9: add(top, bottom); break;
          case 7: case 8: add(left, top); break;
          case 10: add(left, bottom); add(top, right); break;
        }
      }
    }
    paths.push(joinSegments(segs));
  }
  return paths;
}

function joinSegments(segs: [number, number, number, number][]): string {
  const key = (x: number, y: number) => `${Math.round(x * 10)},${Math.round(y * 10)}`;
  const byPoint = new Map<string, number[]>();
  segs.forEach((s, i) => {
    for (const k of [key(s[0], s[1]), key(s[2], s[3])]) {
      const arr = byPoint.get(k);
      if (arr) arr.push(i); else byPoint.set(k, [i]);
    }
  });
  const used = new Uint8Array(segs.length);
  const out: string[] = [];
  const fmt = (n: number) => (Math.round(n * 10) / 10).toString();
  for (let i = 0; i < segs.length; i++) {
    if (used[i]) continue;
    used[i] = 1;
    const pts: [number, number][] = [[segs[i][0], segs[i][1]], [segs[i][2], segs[i][3]]];
    // extend forward then backward
    for (const dir of [1, -1]) {
      for (;;) {
        const end = dir === 1 ? pts[pts.length - 1] : pts[0];
        const cand = (byPoint.get(key(end[0], end[1])) || []).find((n) => !used[n]);
        if (cand === undefined) break;
        used[cand] = 1;
        const s = segs[cand];
        const startMatches = key(s[0], s[1]) === key(end[0], end[1]);
        const next: [number, number] = startMatches ? [s[2], s[3]] : [s[0], s[1]];
        if (dir === 1) pts.push(next); else pts.unshift(next);
      }
    }
    if (pts.length < 4) continue;
    // smooth with quadratic curves through segment midpoints
    let d = `M${fmt(pts[0][0])} ${fmt(pts[0][1])}`;
    for (let n = 1; n < pts.length - 1; n++) {
      const mx = (pts[n][0] + pts[n + 1][0]) / 2, my = (pts[n][1] + pts[n + 1][1]) / 2;
      d += `Q${fmt(pts[n][0])} ${fmt(pts[n][1])} ${fmt(mx)} ${fmt(my)}`;
    }
    const last = pts[pts.length - 1];
    d += `L${fmt(last[0])} ${fmt(last[1])}`;
    out.push(d);
  }
  return out.join('');
}
