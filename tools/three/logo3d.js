// The SPIN! SPIN! logo as a solid object (v0.74): the approved lettering and slanted black plates, cut from thick blocks.
// Each line is sliced across the middle like the flat logo; letters take turns to whirl once round, the dot of the ! never stops.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const TAU = Math.PI * 2, CUT = 5.05, SL = 0.25; // slice height, slant
const oct = (x, y, r) => Array.from({ length: 8 }, (_, i) => [x + Math.cos((i + 0.5) / 8 * TAU) * r, y + Math.sin((i + 0.5) / 8 * TAU) * r]);
const GL = {
  S: [6.4, [[1.1, 10], [5.4, 10], [6.4, 9], [6.4, 6.7], [4.1, 6.7], [4.1, 7.9], [2.4, 7.9], [2.4, 7.1], [6.4, 4], [6.4, 1.1], [5.3, 0], [1, 0], [0, 1], [0, 3.3], [2.3, 3.3], [2.3, 2.1], [4.1, 2.1], [4.1, 2.95], [0, 6.1], [0, 8.9]]],
  P: [6.4, [[0, 0], [0, 10], [5.4, 10], [6.4, 9], [6.4, 4.4], [5.4, 3.3], [2.3, 3.3], [2.3, 0]], [[2.3, 5.4], [4.1, 5.4], [4.1, 7.9], [2.3, 7.9]]],
  I: [2.4, [[0, 0], [0, 10], [2.4, 10], [2.4, 0]]],
  N: [6.8, [[0, 0], [0, 10], [2.5, 10], [4.5, 4.8], [4.5, 10], [6.8, 10], [6.8, 0], [4.3, 0], [2.3, 5.2], [2.3, 0]]],
  '!': [2.8, [[0.45, 3.4], [0.1, 10], [2.8, 10], [2.35, 3.4]]],
};
const solid = (P, hole, depth, bev) => { const s = new THREE.Shape(P.map(p => new THREE.Vector2(...p))); if (hole) s.holes.push(new THREE.Path(hole.map(p => new THREE.Vector2(...p)))); return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: bev, bevelThickness: bev, bevelOffset: -bev, bevelSegments: 1 }).translate(0, 0, -depth / 2); };
function half(g, up) { // keep the triangles on one side of the slice
  const p = g.attributes.position, out = [], gap = 0.07, lim = up ? CUT + gap : CUT - gap, d = v => up ? v[1] - lim : lim - v[1];
  for (let i = 0; i < p.count; i += 3) { let T = [0, 1, 2].map(k => [p.getX(i + k), p.getY(i + k), p.getZ(i + k)]), R = []; for (let k = 0; k < 3; k++) { const a = T[k], b = T[(k + 1) % 3], da = d(a), db = d(b); if (da >= 0) R.push(a); if (da * db < 0) { const t = da / (da - db); R.push(a.map((v, j) => v + (b[j] - v) * t)); } } for (let k = 1; k + 1 < R.length; k++) out.push(...R[0], ...R[k], ...R[k + 1]); }
  const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(out, 3)); q.computeVertexNormals(); return q; }
function tint(g, x0) { // face yellow, bevels lit from above, side walls hot pink running into dark; then the slant
  const p = g.attributes.position, n = g.attributes.normal, C = [], c = new THREE.Color(), A = new THREE.Color('#fff52a'), B = new THREE.Color('#ffe600'), S0 = new THREE.Color('#ff3d78'), S1 = new THREE.Color('#5a0a4a');
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 10, nz = n.getZ(i); if (nz > 0.95) c.lerpColors(B, A, y); else if (nz > 0.3) c.set(n.getY(i) + n.getX(i) * -0.5 > 0 ? '#fffbd0' : '#d98a00'); else c.lerpColors(S1, S0, THREE.MathUtils.clamp(p.getZ(i) / 2.6 + 0.5, 0, 1)); C.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) + x0 + (p.getY(i) - 5) * SL); g.computeVertexNormals(); return g; }
export function makeLogo({ cel, inkOf, inkMat, neon, glowTex, add }) {
  const root = new THREE.Group(), M = cel(new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, metalness: 0, roughness: 0.4, envMapIntensity: 0.7, emissive: 0x5a4a00, emissiveIntensity: 1 })), plateM = cel(new THREE.MeshStandardMaterial({ color: 0x0b0a16, metalness: 0.6, roughness: 0.35, flatShading: true })), lines = [], cy = neon(0x35d8ff, 1.5), pk = neon(0xff5cc8, 1.5);
  const ink = g => { const m = new THREE.Mesh(inkOf(g), inkMat); m.scale.setScalar(1); return m; };
  for (const row of [0, 1]) { const L = new THREE.Group(), letters = []; root.add(L); let x = 0; const W = 6.4 + 6.4 + 2.4 + 6.8 + 2.8 + 4 * 0.95;
    for (const ch of 'SPIN!') { const [w, P, H] = GL[ch], G = new THREE.Group(), base = solid(P.map(([a, b]) => [a - w / 2, b]), H && H.map(([a, b]) => [a - w / 2, b]), 2.2, 0.26), hs = [true, false].map(up => { const g = tint(half(base, up), 0), h = new THREE.Group(); h.add(new THREE.Mesh(g, M), ink(g)); G.add(h); return h; }); let dot = null;
      if (ch === '!') { const g = tint(solid(oct(0, 0, 1.4), null, 2.2, 0.26), 0); dot = new THREE.Group(); const q = new THREE.Group(); g.translate(1.25, 0, 0); q.add(new THREE.Mesh(g, M), ink(g)); q.position.x = 0; dot.add(q); dot.position.set(-0.2 - 5 * SL + 0.35, 1.3, 0); G.add(dot); }
      G.position.set(x + w / 2 - W / 2, -5, 0); G.userData = { hs, dot, x: G.position.x }; x += w + 0.95; L.add(G); letters.push(G); }
    const pw = W / 2 + 2, sk = y => (y) * SL, slab = (y0, y1, dx, cut) => { const P = cut ? [[-pw + sk(y0), y0], [pw - 2 + sk(y0), y0], [pw + sk(y0 + 2), y0 + 2], [pw + sk(y1), y1], [-pw + sk(y1), y1]] : [[-pw + sk(y0), y0], [pw + sk(y0), y0], [pw + sk(y1), y1], [-pw + 2 + sk(y1), y1], [-pw + sk(y1 - 2), y1 - 2]]; const g = solid(P.map(([a, b]) => [a + dx, b]), null, 0.9, 0.2).translate(0, 0, -2.2), h = new THREE.Group(); h.add(new THREE.Mesh(g, plateM), ink(g)); return [h, P.map(([a, b]) => new THREE.Vector3(a + dx, b, -1.68))]; };
    const [u, U] = slab(0.12, 6.7, 0.5, false), [d, D] = slab(-6.7, -0.12, -0.5, true), wire = (V, m) => new THREE.Mesh(mergeGeometries(V.slice(1).map((v, i) => new THREE.TubeGeometry(new THREE.LineCurve3(V[i], v), 1, 0.17, 6))), m); u.add(wire(U.slice(1), cy)); d.add(wire([D[4], D[0], D[1], D[2]], pk)); L.add(u, d); L.position.set(row ? 3.9 : -3.9, row ? -7.1 : 7.1, row ? 1.2 : -0.6); lines.push({ L, letters, u, d }); }
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(78, 56), add(glowTex(), 0x6a3cff, 0.5)); halo.position.z = -7; root.add(halo);
  const eio = x => x * x * (3 - 2 * x);
  return { root, step(t, calm, px, py) { if (calm) t = 0.01; const beat = Math.pow(Math.max(0, Math.sin(t * Math.PI * 2.2)), 3);
    root.rotation.set(0.04 + 0.05 * Math.sin(t * 0.83) + py * 0.12, -0.05 + 0.2 * Math.sin(t * 0.62) + px * 0.28, 0.012 * Math.sin(t * 0.9)); root.scale.setScalar(1 + 0.014 * beat);
    const gl = t % 5.3, sl = gl < 0.32 ? (Math.floor(gl * 25) % 2 ? 1 : -0.6) * (1 - gl / 0.32) : 0; // now and then the slice slips
    lines.forEach((o, r) => { o.L.rotation.y = 0.05 * Math.sin(t * 0.8 + r * 1.7); o.L.position.z = (r ? 1.2 : -0.6) + 0.5 * Math.sin(t * 1.05 + r * 2.2); o.u.position.x = sl * 0.8; o.d.position.x = -sl * 0.8;
      o.letters.forEach((G, i) => { const u = ((t + 1.2) % 7.5) - (r * 5 + i) * 0.16, k = u > 0 && u < 0.95 ? u / 0.95 : 0, w = Math.max(0, Math.sin(t * 2.6 - i * 0.55 - r * 0.9)); // a wave runs along, and every few seconds each letter whirls once
        G.rotation.y = eio(k) * TAU; G.position.z = Math.sin(k * Math.PI) * 4.2 + 0.35 * w; G.position.y = -5 + 0.22 * w; const [a, b] = G.userData.hs; a.position.x = 0.22 + sl; b.position.x = -0.22 - sl; if (G.userData.dot) G.userData.dot.rotation.y = calm ? 0 : t * 4.5; }); }); } };
}
