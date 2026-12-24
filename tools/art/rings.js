// v0.56 program-drawn weapon rings (武裝環). Runs in a page: drawRing(ctx, id) paints a 256x256-unit ring centred on 0,0.
const INK = '#05060a', T = Math.PI * 2;
const FAM = { melee: { c: '#ff2a55', d: '#8c1030', l: '#ff8fa6' }, gun: { c: '#14c4f5', d: '#0a5b86', l: '#a6f1ff' }, blast: { c: '#ffb400', d: '#a35400', l: '#ffe98a' } };
function P(g, pts, fill, lw = 5, close = true) { g.beginPath(); pts.forEach((p, i) => p.length === 2 ? g[i ? 'lineTo' : 'moveTo'](p[0], p[1]) : g.quadraticCurveTo(...p)); if (close) g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(); } }
function lg(g, x0, y0, x1, y1, ...s) { const q = g.createLinearGradient(x0, y0, x1, y1); s.forEach((c, i) => q.addColorStop(i / (s.length - 1), c)); return q; }
function hard(g, x0, y0, x1, y1, a, b, c, k = 0.38, k2 = 0.72) { const q = g.createLinearGradient(x0, y0, x1, y1); q.addColorStop(0, a); q.addColorStop(k, a); q.addColorStop(k + 0.01, b); q.addColorStop(k2, b); q.addColorStop(k2 + 0.01, c); q.addColorStop(1, c); return q; } // cel shading: three flat tones
function each(g, n, f, off = 0) { for (let i = 0; i < n; i++) { g.save(); g.rotate(i / n * T + off); if (push[0] || push[1] !== 1) { g.translate(push[0], 0); g.scale(1 - push[0] * 0.006, push[1]); } f(i); g.restore(); } }
function arc(g, r, a0, a1, w, col, ink = 5) { g.lineCap = 'butt'; if (ink) { g.beginPath(); g.arc(0, 0, r, a0, a1); g.lineWidth = w + ink * 2; g.strokeStyle = INK; g.stroke(); } g.beginPath(); g.arc(0, 0, r, a0, a1); g.lineWidth = w; g.strokeStyle = col; g.stroke(); }
function glow(g, col, b, f) { g.save(); g.shadowColor = col; g.shadowBlur = b; f(); g.restore(); }
function body(g, F, n) { // machined ring: bevels, armour plates with panel cuts, halftone, vents, bolts
  arc(g, 76, 0, T, 25, '#2c3440', 5.5);
  arc(g, 85.5, 0, T, 6, '#a9b7c6', 0); arc(g, 81.5, 0, T, 2.5, '#5c697a', 0); arc(g, 66, 0, T, 5, '#141922', 0);
  each(g, n * 6, () => { g.beginPath(); g.moveTo(68, 0); g.lineTo(80, 0); g.lineWidth = 2; g.strokeStyle = 'rgba(5,6,10,.7)'; g.stroke(); });
  each(g, n, () => { const h = T / n * 0.33, r0 = 65, r1 = 88; g.beginPath(); g.arc(0, 0, r1, -h, h); g.lineTo(Math.cos(h * 0.8) * r0, Math.sin(h * 0.8) * r0); g.arc(0, 0, r0, h * 0.8, -h * 0.8, true); g.closePath(); g.fillStyle = F.c; g.fill();
    g.save(); g.clip(); g.beginPath(); g.arc(0, 0, 66, -h, h); g.lineWidth = 11; g.strokeStyle = F.d; g.stroke();
    g.fillStyle = F.d; for (let r = 72; r < 80; r += 3.6) for (let a = -h; a < h; a += 0.052) { const q = (80 - r) / 9 * 1.5; g.beginPath(); g.arc(Math.cos(a + (r % 2) * 0.02) * r, Math.sin(a + (r % 2) * 0.02) * r, q, 0, T); g.fill(); } // halftone falloff
    g.beginPath(); g.arc(0, 0, 87, -h, h); g.lineWidth = 5; g.strokeStyle = F.l; g.stroke();
    g.beginPath(); g.moveTo(64, -7); g.lineTo(76, -7); g.lineTo(80, 0); g.lineTo(76, 7); g.lineTo(64, 7); g.lineWidth = 2.6; g.strokeStyle = INK; g.stroke(); g.restore();
    g.beginPath(); g.arc(0, 0, r1, -h, h); g.lineTo(Math.cos(h * 0.8) * r0, Math.sin(h * 0.8) * r0); g.arc(0, 0, r0, h * 0.8, -h * 0.8, true); g.closePath(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); });
  each(g, n, () => { g.beginPath(); g.arc(77, 0, 4.6, 0, T); g.fillStyle = '#d5dfea'; g.fill(); g.lineWidth = 2.6; g.strokeStyle = INK; g.stroke(); }, T / n / 2);
}
const W = {
  vibrosword(g) { const F = FAM.melee; each(g, 2, () => { // two broad curved greatsword blades sweeping round the ring
      const pts = [[60, -62], [104, -70, 118, -22], [127, 12, 104, 58], [112, 16, 94, -14], [84, -34, 60, -34]];
      glow(g, F.c, 14, () => P(g, pts, '#e9f2fb', 6)); g.save(); P(g, pts, null, 0); g.clip(); P(g, [[60, -62], [100, -64, 110, -20], [117, 10, 104, 58], [104, 14, 92, -10], [82, -30, 60, -34]], '#9fb0c4', 0); g.restore();
      P(g, pts, null, 6); g.beginPath(); g.moveTo(72, -58); g.quadraticCurveTo(108, -60, 116, -20); g.quadraticCurveTo(122, 8, 108, 44); g.lineWidth = 4; g.strokeStyle = F.c; g.stroke(); }); },
  chainaxe(g) { const F = FAM.melee; each(g, 3, () => { // three saw-toothed axe heads
      const tip = []; for (let i = 0; i <= 9; i++) { const a = -0.46 + 0.92 * i / 9; tip.push([Math.cos(a) * 118, Math.sin(a) * 118]); if (i < 9) { const b = a + 0.055; tip.push([Math.cos(b) * 127, Math.sin(b) * 127]); } }
      P(g, [[72, -16], [92, -44], ...tip, [92, 44], [72, 16]], '#d5dee8', 5.5);
      P(g, [[74, -12], [92, -34], [108, -36], [112, 0], [108, 36], [92, 34], [74, 12]], F.c, 4.5); P(g, [[78, 4], [110, 6], [106, 32], [93, 30]], F.d, 0); P(g, [[90, -28], [105, -30], [107, -22], [88, -20]], F.l, 0); }); },
  plasmascythe(g) { const F = { c: '#b44dff', d: '#5a1a99', l: '#e6c2ff' }; each(g, 2, () => { // energy crescents
      const pts = [[58, 60], [122, 40, 118, -26], [112, -60, 78, -92], [96, -50, 92, -18], [88, 22, 58, 38]]; glow(g, '#c86bff', 24, () => P(g, pts, F.c, 5.5)); g.save(); P(g, pts, null, 0); g.clip(); P(g, [[64, 62], [132, 40, 126, -30], [118, -64, 78, -92], [106, -52, 104, -20], [100, 26, 60, 50]], '#fbe9ff', 0); g.restore(); P(g, pts, null, 5.5); }); },
  hydrohammer(g) { const F = FAM.melee; each(g, 4, () => { // piston hammers
      P(g, [[84, -11], [104, -11], [104, 11], [84, 11]], hard(g, 0, -11, 0, 11, '#f3f8ff', '#a9b7c6', '#5f6c7c'), 5);
      P(g, [[101, -29], [120, -29], [126, -22], [126, 22], [120, 29], [101, 29]], hard(g, 0, -29, 0, 29, F.l, F.c, F.d, 0.2, 0.68), 5.5); P(g, [[107, -29], [112, -29], [112, 29], [107, 29]], '#fcee0a', 3); }); },
  gatling(g) { const F = FAM.gun; each(g, 6, () => { // six triple-barrel blocks
      for (const y of [-9, 0, 9]) P(g, [[88, y - 4.5], [122, y - 4.5], [122, y + 4.5], [88, y + 4.5]], hard(g, 0, y - 4.5, 0, y + 4.5, '#eef5fb', '#93a2b3', '#525f6e'), 3.5);
      P(g, [[108, -16], [114, -16], [114, 16], [108, 16]], F.c, 4); g.fillStyle = '#ffd23d'; for (const y of [-9, 0, 9]) { g.beginPath(); g.arc(123, y, 2.6, 0, T); g.fill(); } }); },
  shotgun(g) { const F = { c: '#ff7a1a', d: '#9c3600', l: '#ffc78f' }; each(g, 6, () => { // fat shell cylinders
      P(g, [[88, -14], [112, -14], [112, 14], [88, 14]], hard(g, 0, -14, 0, 14, F.l, F.c, F.d, 0.25, 0.7), 5); P(g, [[110, -16], [123, -16], [123, 16], [110, 16]], hard(g, 0, -16, 0, 16, '#fff3a8', '#f0c02a', '#9a6a08'), 5); }); },
  railgun(g) { const F = FAM.gun; g.save(); // one long twin-rail cannon with a counterweight fin
      P(g, [[-126, -20], [-104, -42], [-78, -36], [-78, 36], [-104, 42], [-126, 20]], F.d, 5.5); P(g, [[-118, -14], [-102, -30], [-92, -28], [-92, 28], [-102, 30], [-118, 14]], F.c, 4);
      glow(g, '#6ff', 22, () => P(g, [[84, -7], [126, -7], [126, 7], [84, 7]], '#eaffff', 0));
      for (const s of [-1, 1]) { g.save(); g.scale(1, s); P(g, [[76, 8], [126, 8], [126, 20], [112, 27], [76, 34]], s < 0 ? '#c4d0dd' : '#7d8b9b', 5.5); for (const x of [90, 102, 114]) P(g, [[x, 9], [x + 5, 9], [x + 5, 19], [x, 19]], F.c, 2.5); g.restore(); } g.restore(); },
  smartpistol(g) { const F = { c: '#2fe39a', d: '#0c7a55', l: '#b5ffdc' }; each(g, 2, () => { // paired smart pistols, muzzle tangential
      P(g, [[84, 30], [100, 34], [110, 16], [126, 10], [124, -52], [104, -56], [98, -18], [84, -10]], hard(g, 84, 0, 126, 0, '#5d6b7b', '#aebccb', '#eef4fa', 0.35, 0.75), 5.5); P(g, [[108, -52], [120, -50], [121, -4], [109, 0]], F.c, 4); glow(g, F.c, 14, () => { g.fillStyle = '#eafff6'; g.beginPath(); g.arc(114, -58, 5, 0, T); g.fill(); }); }); },
  missilepod(g) { const F = FAM.blast; each(g, 4, () => { // missile racks: three red noses out of a yellow box
      for (const y of [-17, 0, 17]) P(g, [[104, y - 7], [114, y - 7], [128, y - 5, 128, y], [128, y + 5, 114, y + 7], [104, y + 7]], '#ff2a55', 4);
      P(g, [[84, -30], [110, -30], [110, 30], [84, 30]], hard(g, 0, -30, 0, 30, F.l, F.c, F.d, 0.2, 0.7), 5.5); g.fillStyle = INK; for (const y of [-20, 0, 20]) P(g, [[90, y - 5], [104, y - 9], [104, y + 1], [90, y + 5]], INK, 0); }); },
  grenade(g) { const F = { c: '#8bd943', d: '#3e7413', l: '#dcff9f' }; each(g, 6, () => { // six round grenades
      g.beginPath(); g.arc(106, 0, 20, 0, T); g.fillStyle = F.c; g.fill(); g.save(); g.clip(); g.beginPath(); g.arc(98, 6, 20, 0, T); g.fillStyle = F.d; g.globalAlpha = 0.55; g.fill(); g.globalAlpha = 1; g.beginPath(); g.arc(112, -8, 6, 0, T); g.fillStyle = F.l; g.fill(); g.restore();
      g.lineWidth = 5.5; g.strokeStyle = INK; g.beginPath(); g.arc(106, 0, 20, 0, T); g.stroke(); P(g, [[103, -20], [108, -20], [108, 20], [103, 20]], '#fcee0a', 3); }); },
  flamer(g) { const F = { c: '#ff5a1f', d: '#94220a', l: '#ffc06b' }; each(g, 3, () => { // nozzles with a swept flame tongue
      const fl = [[98, -18], [122, -10, 126, 26], [128, 54, 104, 78], [112, 44, 96, 30], [92, 10, 98, -18]]; glow(g, '#ff7a1a', 20, () => P(g, fl, '#ff4a1a', 5.5)); P(g, [[102, -8], [116, 2, 118, 26], [118, 42, 108, 58], [112, 34, 101, 24], [99, 10, 102, -8]], '#ffd23d', 0);
      P(g, [[80, -34], [104, -38], [116, -18], [110, 2], [80, 6]], hard(g, 0, -38, 0, 6, '#dfe8f1', '#8e9cad', '#4d5967', 0.3, 0.7), 5.5); }); },
  emp(g) { const F = { c: '#3d7bff', d: '#152f93', l: '#b8d2ff' }; arc(g, 112, 0, T, 9, '#1b2b66', 5); // a coil ring joined by arcing lightning
      glow(g, '#6fb0ff', 20, () => { g.beginPath(); for (let i = 0; i <= 48; i++) { const a = i / 48 * T, r = 112 + (i % 2 ? 7 : -7); g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.lineWidth = 4; g.strokeStyle = '#dff0ff'; g.lineJoin = 'miter'; g.stroke(); });
      each(g, 6, () => { P(g, [[92, -13], [122, -15], [127, 0], [122, 15], [92, 13]], hard(g, 0, -15, 0, 15, F.l, F.c, F.d, 0.25, 0.7), 5.5); P(g, [[104, -9], [115, -9], [115, 9], [104, 9]], '#eaf6ff', 3); }); },
};
const B = {
  vibrosword: [FAM.melee, 4],
  chainaxe: [FAM.melee, 3],
  plasmascythe: [{ c: '#b44dff', d: '#5a1a99', l: '#e6c2ff' }, 4],
  hydrohammer: [FAM.melee, 4],
  gatling: [FAM.gun, 6],
  shotgun: [{ c: '#ff7a1a', d: '#9c3600', l: '#ffc78f' }, 6],
  railgun: [FAM.gun, 5],
  smartpistol: [{ c: '#2fe39a', d: '#0c7a55', l: '#b5ffdc' }, 4],
  missilepod: [FAM.blast, 4],
  grenade: [{ c: '#8bd943', d: '#3e7413', l: '#dcff9f' }, 6],
  flamer: [{ c: '#ff5a1f', d: '#94220a', l: '#ffc06b' }, 3],
  emp: [{ c: '#3d7bff', d: '#152f93', l: '#b8d2ff' }, 6],
};
// how far each weapon is pushed in and widened over the ring
const K = { vibrosword: [-9, 1.12], chainaxe: [-10, 1.2], plasmascythe: [-6, 1.1], hydrohammer: [-10, 1.25], gatling: [-13, 1.35], shotgun: [-12, 1.15], railgun: [0, 1.15], smartpistol: [-8, 1.15], missilepod: [-10, 1.25], grenade: [-7, 1.25], flamer: [-6, 1.12], emp: [-4, 1.2] };
let push = [0, 1];
function drawRing(g, id) { push = [0, 1]; body(g, ...B[id]); push = K[id]; W[id](g); push = [0, 1]; }
if (typeof window !== 'undefined') Object.assign(window, { drawRing, RING_IDS: Object.keys(W) });
