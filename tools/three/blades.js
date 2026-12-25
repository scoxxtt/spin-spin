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
export function blades(id, r0 = 1.2, r1 = 1.42, r2 = 2.62, tone) {
  const [col0, set] = SETS[id] || SETS.vibrosword, col = tone || col0, C = new THREE.Color(col), DK = new THREE.Color('#2b3650'), GM = new THREE.Color('#46556f'), ST = new THREE.Color('#e8f1fa'), SD = new THREE.Color('#93a5bb'), UN = new THREE.Color('#141a26'), P = [], K = [], E = [];
  const tri = (a, b, c, k, L = P) => { L.push(...a, ...b, ...c); if (k) for (let i = 0; i < 3; i++) K.push(k.r, k.g, k.b); }, quad = (a, b, c, d, k, L) => { tri(a, b, c, k, L); tri(a, c, d, k, L); };
  set.forEach(([name, a0, len, size]) => { const o = OUT[name], secs = o.map(([t, r]) => { const R = r1 + (r2 - r1) * r * size, th = q => -(a0 + t * len) * TAU - 0.42 * Math.max(0, q - r1) / (r2 - r1), y = 1.0 + 0.1 * r * size; // tips lag behind the root: a swept blade
      const p = (q, h) => { const a = th(q); return [Math.cos(a) * q, h, Math.sin(a) * q]; }, m = r0 + (R - r0) * 0.5, b = r0 + (R - r0) * 0.8; return [p(r0, y + 0.16), p(m, y + 0.2 + 0.12 * r), p(b, y + 0.13), p(R, y - 0.03), p(b, y - 0.15), p(r0, y - 0.2)]; });
    for (let i = 0; i + 1 < secs.length; i++) { const A = secs[i], B = secs[i + 1], last = i === secs.length - 2; quad(A[0], A[1], B[1], B[0], last ? DK : C); quad(A[1], A[2], B[2], B[1], last ? DK : i % 2 ? GM : DK); quad(A[2], A[3], B[3], B[2], last ? SD : ST); quad(A[3], A[4], B[4], B[3], UN); quad(A[4], A[5], B[5], B[4], UN); quad(A[5], A[0], B[0], B[5], UN);
      const up = (q, w) => [q[0], q[1] + w, q[2]]; if (!last) quad(up(A[1], 0.012), up(A[1].map((v, k) => v + (A[2][k] - v) * 0.16), 0.014), up(B[1].map((v, k) => v + (B[2][k] - v) * 0.16), 0.014), up(B[1], 0.012), null, E); }
    const F = secs[0], L = secs[secs.length - 1]; for (let k = 1; k < 5; k++) { tri(F[0], F[k + 1], F[k], SD); tri(L[0], L[k], L[k + 1], SD); } });
  const geo = (p, k) => { let v = 0; for (let i = 0; i < p.length; i += 9) v += p[i] * (p[i + 4] * p[i + 8] - p[i + 5] * p[i + 7]) - p[i + 1] * (p[i + 3] * p[i + 8] - p[i + 5] * p[i + 6]) + p[i + 2] * (p[i + 3] * p[i + 7] - p[i + 4] * p[i + 6]); if (k && v < 0) for (let i = 0; i < p.length; i += 9) for (let j = 0; j < 3; j++) { [p[i + 3 + j], p[i + 6 + j]] = [p[i + 6 + j], p[i + 3 + j]]; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); if (k) g.setAttribute('color', new THREE.Float32BufferAttribute(k, 3)); g.computeVertexNormals(); return g; };
  return { body: geo(P, K), edge: geo(E), col };
}
