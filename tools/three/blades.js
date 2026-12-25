// The irregular blade layer under every weapon ring (v0.71): forged wedges with a raised ridge and a sharp outer edge, never the same size twice round.
// A blade is an outline [t 0..1 along the blade, reach 0..1]; a set is a list of [start angle in turns, length in turns, size]. All shapes are our own.
import * as THREE from 'three';
const TAU = Math.PI * 2;
const OUT = {
  sweep: [[0, 0], [0.25, 0.3], [0.55, 0.62], [0.86, 1], [0.9, 0.62], [1, 0]],                            // long sabre: grows, then a hard hook
  axe: [[0, 0.05], [0.12, 0.78], [0.24, 0.66], [0.36, 0.96], [0.48, 0.82], [0.62, 1], [0.74, 0.8], [0.88, 0.86], [1, 0.02]], // chipped axe head
  moon: [[0, 0], [0.18, 0.55], [0.4, 0.82], [0.66, 0.8], [0.94, 1], [1, 0.3]],                           // crescent
  ram: [[0, 0.1], [0.1, 0.84], [0.45, 1], [0.7, 0.88], [0.8, 0.45], [1, 0.12]],                          // blunt wedge with a step
  claw: [[0, 0], [0.4, 0.34], [0.8, 1], [1, 0.05]],                                                      // short hooked claw
  step: [[0, 0.08], [0.2, 0.46], [0.34, 0.4], [0.52, 0.76], [0.64, 0.66], [0.84, 1], [1, 0.08]],         // three rising steps
  flame: [[0, 0], [0.16, 0.5], [0.26, 0.26], [0.48, 0.8], [0.58, 0.5], [0.84, 1], [1, 0]],               // licking tongues
  bolt: [[0, 0], [0.3, 0.8], [0.44, 0.42], [0.72, 1], [1, 0]],                                           // lightning tooth
};
const SETS = {
  vibrosword: ['#ff2a55', [['sweep', 0, 0.43, 1], ['sweep', 0.47, 0.34, 0.8], ['claw', 0.85, 0.12, 0.5]]],
  chainaxe: ['#ff2a55', [['axe', 0, 0.27, 1], ['axe', 0.34, 0.22, 0.82], ['axe', 0.64, 0.25, 0.93], ['claw', 0.91, 0.08, 0.45]]],
  plasmascythe: ['#b44dff', [['moon', 0, 0.4, 1], ['moon', 0.46, 0.3, 0.86], ['claw', 0.8, 0.16, 0.7]]],
  hydrohammer: ['#ff2a55', [['ram', 0, 0.26, 1], ['ram', 0.3, 0.16, 0.72], ['ram', 0.5, 0.24, 0.94], ['ram', 0.79, 0.16, 0.66]]],
  gatling: ['#14c4f5', [['step', 0, 0.27, 1], ['claw', 0.3, 0.12, 0.7], ['step', 0.45, 0.22, 0.86], ['claw', 0.7, 0.1, 0.62], ['claw', 0.83, 0.13, 0.8]]],
  shotgun: ['#ff7a1a', [['ram', 0, 0.2, 1], ['claw', 0.22, 0.1, 0.6], ['ram', 0.35, 0.18, 0.84], ['claw', 0.56, 0.1, 0.7], ['ram', 0.69, 0.19, 0.93], ['claw', 0.9, 0.08, 0.5]]],
  railgun: ['#14c4f5', [['sweep', 0.02, 0.5, 1], ['step', 0.56, 0.24, 0.78], ['claw', 0.84, 0.13, 0.6]]],
  smartpistol: ['#2fe39a', [['step', 0, 0.3, 1], ['claw', 0.34, 0.12, 0.62], ['step', 0.5, 0.27, 0.88], ['claw', 0.82, 0.14, 0.7]]],
  missilepod: ['#ffb400', [['step', 0, 0.2, 0.92], ['sweep', 0.24, 0.24, 1], ['step', 0.52, 0.18, 0.76], ['sweep', 0.73, 0.23, 0.9]]],
  grenade: ['#8bd943', [['claw', 0, 0.18, 1], ['claw', 0.2, 0.13, 0.72], ['claw', 0.36, 0.17, 0.92], ['claw', 0.55, 0.12, 0.66], ['claw', 0.69, 0.16, 0.97], ['claw', 0.87, 0.11, 0.6]]],
  flamer: ['#ff5a1f', [['flame', 0, 0.36, 1], ['flame', 0.39, 0.26, 0.8], ['flame', 0.68, 0.29, 0.92]]],
  emp: ['#3d7bff', [['bolt', 0, 0.21, 1], ['bolt', 0.23, 0.14, 0.7], ['bolt', 0.39, 0.19, 0.9], ['bolt', 0.6, 0.13, 0.64], ['bolt', 0.75, 0.2, 0.96]]],
};
// -> { body (vertex colours), edge (glowing line), ink source }
// plain sets, one per faction, for pages that show a character without a weapon
Object.assign(SETS, { _iron: ['#ff2a55', [['ram', 0, 0.22, 0.9], ['ram', 0.26, 0.15, 0.7], ['ram', 0.45, 0.22, 0.84], ['ram', 0.72, 0.2, 0.76]]], _wild: ['#59f2a1', [['claw', 0, 0.24, 0.95], ['claw', 0.27, 0.18, 0.74], ['claw', 0.48, 0.23, 0.9], ['claw', 0.75, 0.2, 0.8]]], _hack: ['#00f0ff', [['step', 0, 0.3, 0.92], ['bolt', 0.34, 0.14, 0.7], ['step', 0.51, 0.28, 0.84], ['bolt', 0.83, 0.13, 0.66]]], _philo: ['#b066ff', [['moon', 0, 0.42, 0.95], ['moon', 0.5, 0.42, 0.82]]] });
// v0.75.2: each blade is a real curved surface: the outline is a smooth curve, the section swells from the root, dips into a fuller and is hollow-ground to the edge
const smooth = o => { const n = 5, S = [], at = (i, k) => o[Math.max(0, Math.min(o.length - 1, i))][k]; for (let i = 0; i + 1 < o.length; i++) for (let j = 0; j < n; j++) { const u = j / n, last = i === o.length - 2 || i === 0, f = k => { const a = at(i - 1, k), b = at(i, k), c = at(i + 1, k), d = at(i + 2, k), m0 = (c - a) * 0.42, m1 = (d - b) * 0.42, u2 = u * u, u3 = u2 * u; return last ? b + (c - b) * u : (2 * u3 - 3 * u2 + 1) * b + (u3 - 2 * u2 + u) * m0 + (3 * u2 - 2 * u3) * c + (u3 - u2) * m1; }; S.push([f(0), Math.max(0, f(1))]); } S.push(o[o.length - 1]); return S; };
const SEC = [[0, 0.13], [0.1, 0.2], [0.22, 0.27], [0.34, 0.3], [0.45, 0.28], [0.5, 0.235], [0.57, 0.225], [0.62, 0.25], [0.7, 0.215], [0.8, 0.135], [0.9, 0.05], [1, -0.03]]; // [way from root to edge, height]
export function blades(id, r0 = 1.2, r1 = 1.42, r2 = 2.62, tone) {
  const [col0, set] = SETS[id] || SETS.vibrosword, col = tone || col0, c = v => new THREE.Color(v), C = c(col), CD = c(col).multiplyScalar(0.62), DK = c('#1f2940'), ST = c('#c9d6e6'), ED = c('#ffffff'), UN = c('#141a26'), P = [], K = [], I = [], E = [], EI = [];
  const grid = (rows, cols) => { const b = P.length / 3, n = rows[0].length; rows.forEach(R => R.forEach((v, j) => { P.push(...v); const k = cols(j / (n - 1), j); K.push(k.r, k.g, k.b); })); for (let i = 0; i + 1 < rows.length; i++) for (let j = 0; j + 1 < n; j++) { const a = b + i * n + j; I.push(a, a + 1, a + n + 1, a, a + n + 1, a + n); } };
  set.forEach(([name, a0, len, size]) => { const o = smooth(OUT[name]), top = [], bot = [], groove = []; for (const [t, r] of o) { const R = r1 + (r2 - r1) * r * size, th = q => -(a0 + t * len) * TAU - 0.42 * Math.max(0, q - r1) / (r2 - r1), y = 1.0 + 0.1 * r * size, k = 0.35 + 0.65 * Math.min(1, r * 1.6), e = Math.min(1, t * 7, (1 - t) * 9), p = (s, h) => { const q = r0 + (R - r0) * s, a = th(q); return [Math.cos(a) * q, y + h, Math.sin(a) * q]; }; // e: the surface rolls down at the front and the back of a blade
      const hh = h => -0.06 + (h + 0.06) * (0.35 + 0.65 * e) * (0.6 + 0.5 * k); top.push(SEC.map(([s, h]) => p(s, h <= -0.03 ? h : hh(h)))); bot.push([1, 0.8, 0.45, 0].map((s, j) => p(s, [-0.03, -0.12, -0.19, -0.2][j]))); groove.push([p(0.515, hh(0.232) + 0.012), p(0.555, hh(0.226) + 0.012)]); }
    const band = (a, b, f) => grid(top.map(R => R.slice(a, b + 1)), f); band(0, 5, q => q < 0.5 ? CD.clone().lerp(C, q * 2) : C); band(5, 7, () => DK); band(7, 11, q => ST.clone().lerp(ED, q)); grid(bot, () => UN);
    const g0 = E.length / 3; groove.forEach(([a, b]) => E.push(...a, ...b)); for (let i = 1; i + 2 < groove.length; i++) { const a = g0 + i * 2; EI.push(a, a + 1, a + 3, a, a + 3, a + 2); }
    for (const w of [0, o.length - 1]) { const T = top[w], B = bot[w], b = P.length / 3; T.forEach(v => { P.push(...v); K.push(DK.r, DK.g, DK.b); }); B.forEach(v => { P.push(...v); K.push(DK.r, DK.g, DK.b); }); const n = T.length + B.length, m = [0, 1, 2].map(k => [...T, ...B].reduce((t, v) => t + v[k], 0) / n); P.push(...m); K.push(DK.r, DK.g, DK.b); for (let i = 0; i < n; i++) { const x = b + i, z = b + (i + 1) % n; w ? I.push(b + n, x, z) : I.push(b + n, z, x); } } });
  const geo = (p, i, k) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); if (k) g.setAttribute('color', new THREE.Float32BufferAttribute(k, 3)); let v = 0; for (let q = 0; q < i.length; q += 3) { const [a, b, d] = [i[q] * 3, i[q + 1] * 3, i[q + 2] * 3]; v += p[a] * (p[b + 1] * p[d + 2] - p[b + 2] * p[d + 1]) - p[a + 1] * (p[b] * p[d + 2] - p[b + 2] * p[d]) + p[a + 2] * (p[b] * p[d + 1] - p[b + 1] * p[d]); } g.setIndex(k && v < 0 ? i.map((_, q) => i[q % 3 === 1 ? q + 1 : q % 3 === 2 ? q - 1 : q]) : i); g.computeVertexNormals(); return g; };
  return { body: geo(P, I, K), edge: geo(E, EI), col };
}
