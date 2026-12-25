// Turns the 2D crown / ring drawings (tools/art/crowns.js, rings.js) into solid parts: a stand-in canvas context records every
// filled shape, each becomes a bevelled plate stacked on whatever lies under it, and the painted art is laid back on the top faces.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { TessellateModifier } from 'three/examples/jsm/modifiers/TessellateModifier.js';
import { drawRing, drawCrown } from './art.gen.js';
const TAU = Math.PI * 2, SPAN = 272, GN = 80;
const COL = c => { if (c && c.stops) return COL(c.stops[c.stops.length >> 1]); return typeof c === 'string' && c[0] === '#' ? c : null; };
function recorder() {
  const out = [], st = []; let S = { M: [1, 0, 0, 1, 0, 0], fillStyle: '#000', strokeStyle: '#000', lineWidth: 1, shadowBlur: 0, globalAlpha: 1, clip: false, erase: false }, path = [];
  const at = (x, y) => { const M = S.M; return [M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]]; }, k = () => Math.sqrt(Math.abs(S.M[0] * S.M[3] - S.M[1] * S.M[2]));
  const cur = () => path[path.length - 1], mul = (a, b, c, d, e, f) => { const [A, B, C, D, E, F] = S.M; S.M = [A * a + C * b, B * a + D * b, A * c + C * d, B * c + D * d, A * e + C * f + E, B * e + D * f + F]; };
  const curve = (n, f) => { for (let i = 1; i <= n; i++) cur().p.push(at(...f(i / n))); };
  const grad = () => { const g = { stops: [], addColorStop(_, c) { g.stops.push(c); } }; return g; };
  const g = {
    save() { st.push({ ...S }); }, restore() { S = st.pop() || S; }, translate(x, y) { mul(1, 0, 0, 1, x, y); }, scale(x, y) { mul(x, 0, 0, y, 0, 0); }, rotate(r) { mul(Math.cos(r), Math.sin(r), -Math.sin(r), Math.cos(r), 0, 0); },
    beginPath() { path = []; }, closePath() { if (cur()) cur().closed = true; }, moveTo(x, y) { path.push({ p: [at(x, y)], l: [x, y] }); }, lineTo(x, y) { if (!cur()) return g.moveTo(x, y); cur().p.push(at(x, y)); cur().l = [x, y]; },
    quadraticCurveTo(a, b, x, y) { const [u, v] = cur().l; curve(6, t => { const q = 1 - t; return [q * q * u + 2 * q * t * a + t * t * x, q * q * v + 2 * q * t * b + t * t * y]; }); cur().l = [x, y]; },
    bezierCurveTo(a, b, c, d, x, y) { const [u, v] = cur().l; curve(8, t => { const q = 1 - t; return [q * q * q * u + 3 * q * q * t * a + 3 * q * t * t * c + t * t * t * x, q * q * q * v + 3 * q * q * t * b + 3 * q * t * t * d + t * t * t * y]; }); cur().l = [x, y]; },
    arc(x, y, r, a0, a1, ccw) { let s = a1 - a0; if (ccw && s > 0) s -= TAU; if (!ccw && s < 0) s += TAU; const full = Math.abs(s) > TAU - 0.01, n = Math.max(4, Math.min(64, Math.ceil(Math.abs(s) * Math.sqrt(r * k()) * 1.15)));
      if (full) { path.push({ p: Array.from({ length: n }, (_, i) => at(x + Math.cos(i / n * TAU) * r, y + Math.sin(i / n * TAU) * r)), closed: true, r: r * k(), c: at(x, y), l: [x + r, y] }); return; }
      if (!cur() || cur().r) path.push({ p: [] }); for (let i = 0; i <= n; i++) { const a = a0 + s * i / n; cur().p.push(at(x + Math.cos(a) * r, y + Math.sin(a) * r)); } cur().l = [x + Math.cos(a1) * r, y + Math.sin(a1) * r]; },
    rect(x, y, w, h) { g.moveTo(x, y); g.lineTo(x + w, y); g.lineTo(x + w, y + h); g.lineTo(x, y + h); g.closePath(); },
    clip() { S.clip = true; }, createLinearGradient: grad, createRadialGradient: grad, fillRect() {}, strokeRect() {}, fillText() {}, strokeText() {}, setLineDash() {}, drawImage() {}, measureText: () => ({ width: 10 }),
    fill() { const c = COL(S.fillStyle), big = path.length && path[0].r > 78; if (!c || S.erase || S.globalAlpha < 0.6 || (S.clip && !big)) return; if (c === '#05060a' || !path.length || path[0].p.length < 3) return;
      const o = path[0], holes = path.slice(1).filter(q => q.r && o.r && q.r < o.r); if (o.r && o.r < 66 && Math.hypot(...o.c) < 2) return; // the collar round the portrait is its own part
      out.push({ p: o.p, holes: holes.map(h => h.p), c, neon: S.shadowBlur > 0 }); },
    stroke() { const c = COL(S.strokeStyle), w = S.lineWidth * k(); if (!c || S.erase || S.globalAlpha < 0.6 || S.clip || c === '#05060a' || w < (S.shadowBlur > 0 ? 2.5 : 4)) return;
      for (const q of path) { if (q.r) { if (q.r < 62) continue; const n = q.p.length, ring = r => Array.from({ length: n }, (_, i) => [q.c[0] + Math.cos(i / n * TAU) * r, q.c[1] + Math.sin(i / n * TAU) * r]); out.push({ p: ring(q.r + w / 2), holes: [ring(q.r - w / 2)], c, neon: S.shadowBlur > 0 }); }
        else if (q.p.length > 1) { const P = q.closed ? [...q.p, q.p[0]] : q.p, L = [], Rr = []; P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l * w / 2, ny = (b[0] - a[0]) / l * w / 2; L.push([p[0] + nx, p[1] + ny]); Rr.unshift([p[0] - nx, p[1] - ny]); }); out.push({ p: [...L, ...Rr], holes: [], c, neon: S.shadowBlur > 0 }); } } },
  };
  for (const key of ['fillStyle', 'strokeStyle', 'lineWidth', 'shadowBlur', 'globalAlpha']) Object.defineProperty(g, key, { get: () => S[key], set: v => { S[key] = v; } });
  Object.defineProperty(g, 'globalCompositeOperation', { set: v => { S.erase = v === 'destination-out'; }, get: () => 'source-over' });
  return { g, out };
}
// raise a piece by the swelling under it; a cap gets the true normals of its curved surface
function lift(g, s, k, normals) { if (!s) return; const P = g.attributes.position, N = g.attributes.normal, h = (x, y) => puffOf(s, x, y); for (let i = 0; i < P.count; i++) { const x = P.getX(i) / k, y = P.getZ(i) / k; P.setY(i, P.getY(i) + h(x, y)); if (normals) { const e = 1.2, dx = (h(x + e, y) - h(x - e, y)) / (2 * e * k), dy = (h(x, y + e) - h(x, y - e)) / (2 * e * k), l = Math.hypot(dx, 1, dy); N.setXYZ(i, -dx / l, 1 / l, -dy / l); } } }
const area = p => { let a = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) a += p[j][0] * p[i][1] - p[i][0] * p[j][1]; return Math.abs(a / 2); };
const inside = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
// drop triangles that face the floor and lie at the very bottom: nobody sees them
function noBottom(geo, y0) { const p = geo.attributes.position, keep = []; for (let i = 0; i < p.count; i += 3) if (p.getY(i) > y0 || p.getY(i + 1) > y0 || p.getY(i + 2) > y0) keep.push(i, i + 1, i + 2);
  const o = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'uv', 'color']) { const a = geo.attributes[k]; if (!a) continue; const v = new Float32Array(keep.length * a.itemSize); keep.forEach((s, i) => { for (let j = 0; j < a.itemSize; j++) v[i * a.itemSize + j] = a.array[s * a.itemSize + j]; }); o.setAttribute(k, new THREE.BufferAttribute(v, a.itemSize)); } return o; }
// v0.75.2: every plate swells like cast metal: full in the middle, rolling off to its rim; what sits on it follows that curve
const rimDist = (s, x, y) => { let d = 1e9; for (const p of [s.p, ...s.holes]) for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [ax, ay] = p[j], bx = p[i][0] - ax, by = p[i][1] - ay, t = Math.max(0, Math.min(1, ((x - ax) * bx + (y - ay) * by) / (bx * bx + by * by || 1))), u = x - ax - bx * t, v = y - ay - by * t; d = Math.min(d, u * u + v * v); } return Math.sqrt(d); };
const puffOne = (s, x, y) => { if (!s.amp || !inside(s.p, x, y)) return 0; const t = Math.min(1, rimDist(s, x, y) / s.deep), c = Math.max(0, Math.min(1, (Math.hypot(x, y) - 60) / 22)); return s.amp * Math.sqrt(1 - (1 - t) ** 2) * (s.free ? 1 : c); }; // the middle stays low: the portrait sits there
const puffOf = (s, x, y) => { let h = 0; for (; s; s = s.on) h += puffOne(s, x, y); return Math.min(0.2, h); };
// kind 'crown' | 'ring' -> { cap, side, neon, ink } geometries, in units where 128 art units = R
export function solid(kind, id, R, base, thick, dome) {
  const own = new Array(GN * GN).fill(null), tess = new TessellateModifier(0.13, 5), { g, out } = recorder(); (kind === 'crown' ? drawCrown : drawRing)(g, id);
  const k = R / 128, H = new Float32Array(GN * GN), cell = SPAN / GN, cap = [], side = [], glow = []; let n = 0, discs = 0;
  if (kind === 'crown') { let sd = 7; for (const c of id) sd = (sd * 31 + c.charCodeAt(0)) % 9973; const n = 5 + sd % 3; // a round base plate becomes an uneven saw: every notch has its own depth
    for (const s of out) { const q = Math.max(...s.p.map(([x, y]) => Math.hypot(x, y))), mn = Math.min(...s.p.map(([x, y]) => Math.hypot(x, y))); if (q > 78 && mn > q * 0.97) s.p = s.p.map(([x, y]) => { const a = ((Math.atan2(y, x) / TAU + 1) % 1) * n, i = Math.floor(a), f = a - i, k = 1 - (0.1 + 0.14 * ((sd * (i + 3) * 7) % 10) / 10) * (f < 0.82 ? 1 - f / 0.82 : (f - 0.82) / 0.18); return [x * k, y * k]; }); } }
  for (const s of out) { const A = area(s.p); if (A < 55) continue; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of s.p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const cells = [], ix = v => Math.max(0, Math.min(GN - 1, Math.floor((v + SPAN / 2) / cell))); for (let j = ix(y0); j <= ix(y1); j++) for (let i = ix(x0); i <= ix(x1); i++) { const x = (i + 0.5) * cell - SPAN / 2, y = (j + 0.5) * cell - SPAN / 2; if (inside(s.p, x, y) && !s.holes.some(h => inside(h, x, y))) cells.push(j * GN + i); }
    const hs = cells.length ? cells.map(c => H[c]).sort((a, b) => a - b) : [H[ix((y0 + y1) / 2) * GN + ix((x0 + x1) / 2)]], disc = kind === 'crown' && s.holes.length && A > 9000, z0 = disc ? 0.03 * discs++ : Math.min(thick * 1.7, hs[Math.floor(hs.length * 0.62)]), h = thick * (A > 9000 ? 0.8 : A > 1300 ? 1 : A > 350 ? 0.62 : 0.4), top = Math.min(z0 + h, kind === 'crown' ? thick * 2.1 : 9); { const vote = new Map(); for (const c of cells) if (own[c]) vote.set(own[c], (vote.get(own[c]) || 0) + 1); { const q = [...vote].sort((a, b) => b[1] - a[1])[0]; s.on = !disc && q && q[1] > cells.length * 0.97 ? q[0] : null; } let dm = 0; for (const c of cells) dm = Math.max(dm, rimDist(s, (c % GN + 0.5) * cell - SPAN / 2, (Math.floor(c / GN) + 0.5) * cell - SPAN / 2)); s.deep = Math.max(3, dm); s.amp = s.neon || A < 120 ? 0 : Math.min(kind === 'crown' ? 0.12 : 0.1, s.deep * k * (disc ? 0.3 : 0.6)); }
    for (const c of cells) { if (top >= H[c]) own[c] = s; H[c] = Math.max(H[c], top); }
    const mk = p => p.map(q => new THREE.Vector2(q[0] * k, q[1] * k)), sh = new THREE.Shape(mk(s.p)); for (const hole of s.holes) sh.holes.push(new THREE.Path(mk(hole)));
    const bv = Math.min(0.045, Math.sqrt(A) * k * 0.09), e = 0.0008 * (n++ % 40); let geo; try { geo = new THREE.ExtrudeGeometry(sh, { depth: Math.max(0.02, top - bv), bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelOffset: -bv * 0.5, bevelSegments: 2, curveSegments: 1 }); } catch (_) { continue; }
    geo = geo.index ? geo.toNonIndexed() : geo; geo.rotateX(Math.PI / 2).translate(0, base + top - bv * 1 + e, 0); const c = new THREE.Color(s.c), P = geo.attributes.position, U = geo.attributes.uv, C = new Float32Array(P.count * 3);
    for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i); U.setXY(i, 0.5 + x / k / SPAN, 0.5 - z / k / SPAN); if (dome) P.setY(i, P.getY(i) + dome * Math.max(0, 1 - Math.hypot(x, z) / R)); C.set([c.r, c.g, c.b], i * 3); } geo.setAttribute('color', new THREE.BufferAttribute(C, 3));
    const capN = geo.groups[0].count; const cut = (a, b) => { const o = new THREE.BufferGeometry(); for (const key of ['position', 'normal', 'uv', 'color']) { const t = geo.attributes[key]; o.setAttribute(key, new THREE.BufferAttribute(t.array.slice(a * t.itemSize, b * t.itemSize), t.itemSize)); } return o; };
    if (s.neon) { const q = noBottom(cut(0, P.count), base + 0.03); lift(q, s.on, k, false); glow.push(q); } else { let q = noBottom(cut(0, capN), base + 0.03); if (s.amp && q.attributes.position.count) { q = tess.modify(q); q = q.index ? q.toNonIndexed() : q; } lift(q, s, k, true); cap.push(q); q = noBottom(cut(capN, P.count), base + 0.03); lift(q, s.on, k, false); side.push(q); } }
  const J = L => (L = L.filter(q => q.attributes.position.count)).length ? mergeGeometries(L) : null, o = { cap: J(cap), side: J(side), neon: J(glow) };
  const all = J([...cap, ...side, ...glow]); for (const a of ['normal', 'uv', 'color']) all.deleteAttribute(a); const q = mergeVertices(all, 2e-3); q.computeVertexNormals(); o.ink = q;
  const cv = document.createElement('canvas'); cv.width = cv.height = 512; const c2 = cv.getContext('2d'); c2.scale(512 / SPAN, 512 / SPAN); c2.translate(SPAN / 2, SPAN / 2); (kind === 'crown' ? drawCrown : drawRing)(c2, id);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; o.map = t; return o;
}
