// v0.56 program-drawn menu art: night city backdrop, page header, lobby frame, VS emblem. Needs rings.js loaded first (P, lg, hard, INK, T).
function rng(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function dots(g, x0, y0, x1, y1, st, f, col) { g.fillStyle = col; for (let y = y0, r = 0; y < y1; y += st, r++) for (let x = x0 + (r & 1) * st / 2; x < x1; x += st) { const q = f(x, y); if (q > 0.25) { g.beginPath(); g.arc(x, y, q, 0, T); g.fill(); } } }
function menuBg(g, W, H) {
  const r = rng(77); g.fillStyle = lg(g, 0, 0, 0, H * 0.62, '#0b1030', '#1d1f58', '#5a3a86', '#c867b4', '#ff9fd8'); g.fillRect(0, 0, W, H);
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.6})`; const s = r() * 1.8 + 0.6; g.fillRect(r() * W, r() * H * 0.3, s, s); }
  // giant pastel sun with cut bands
  const sx = W * 0.64, sy = H * 0.35, sr = W * 0.34; g.save(); g.beginPath(); g.arc(sx, sy, sr, 0, T); g.clip(); g.fillStyle = lg(g, 0, sy - sr, 0, sy + sr, '#dff6ff', '#9fe8ff', '#ffb0e4', '#ff7fd0'); g.fillRect(0, sy - sr, W, sr * 2); g.fillStyle = '#7a4a98'; for (let k = 0; k < 7; k++) g.fillRect(0, sy + sr * (0.12 + k * 0.13), W, 3 + k * 2.6); g.restore();
  g.lineWidth = 5; g.strokeStyle = INK; g.beginPath(); g.arc(sx, sy, sr, 0, T); g.stroke();
  dots(g, 0, 0, W, H * 0.5, 9, (x, y) => (1 - Math.abs(y / (H * 0.5) - 0.62) * 2) * 2.1, 'rgba(255,255,255,.10)');
  // comic clouds
  for (const [cx, cy, s, a] of [[W * 0.16, H * 0.27, 1.1, 0.9], [W * 0.93, H * 0.23, 0.8, 0.8], [W * 0.4, H * 0.42, 1.3, 0.55]]) { g.globalAlpha = a; g.beginPath(); g.moveTo(cx - 130 * s, cy); for (const [dx, dy, q] of [[-90, -18, 26], [-40, -36, 36], [20, -26, 30], [70, -12, 22]]) g.arc(cx + dx * s, cy + dy * s * 0.5, q * s * 0.8, Math.PI, 0); g.lineTo(cx + 140 * s, cy); g.closePath(); g.fillStyle = '#ffd3ef'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#3a2360'; g.stroke(); g.globalAlpha = 1; }
  // three layers of towers, far to near
  const layer = (base, hMax, wMin, wVar, face, side, win, wa, ink, seed) => { const q = rng(seed); for (let x = -30; x < W + 20;) { const w = wMin + q() * wVar, h = hMax * (0.35 + q() * 0.65), y = base - h, sd = w * 0.24;
      g.fillStyle = face; g.fillRect(x, y, w, H - y); g.fillStyle = side; g.fillRect(x + w - sd, y, sd, H - y);
      const top = q(); if (top < 0.3) { P(g, [[x, y + 2], [x, y - w * 0.5], [x + w * 0.42, y - w * 0.5], [x + w, y - w * 0.12], [x + w, y + 2]], face, ink); g.fillStyle = side; g.fillRect(x + ink, y - 3, w - ink * 2, 8); } else if (top < 0.6) { g.fillStyle = face; g.fillRect(x + w * 0.22, y - 22, w * 0.5, 24); g.lineWidth = ink; g.strokeStyle = INK; g.strokeRect(x + w * 0.22, y - 22, w * 0.5, 24); }
      if (q() < 0.5) { g.lineWidth = ink * 0.8; g.strokeStyle = INK; g.beginPath(); const ah = w * 0.5 + 26 + 34 * q(); g.moveTo(x + w * 0.3, y); g.lineTo(x + w * 0.3, y - ah); g.stroke(); g.fillStyle = '#ff2a55'; g.beginPath(); g.arc(x + w * 0.3, y - ah, 4.5, 0, T); g.fill(); }
      const pitch = 9 + wMin * 0.07; for (let wy = y + 14; wy < base + 260; wy += pitch * 1.45) for (let wx = x + 8; wx < x + w - sd - 5; wx += pitch) if (q() < 0.42) { const c = q(); g.globalAlpha = wa * (0.4 + q() * 0.6); g.fillStyle = c < 0.5 ? '#9fe8ff' : c < 0.85 ? '#ff9fd8' : '#fcee0a'; g.fillRect(wx, wy, pitch * 0.55, pitch * 0.7); } g.globalAlpha = 1;
      g.lineWidth = ink; g.strokeStyle = INK; g.strokeRect(x, y, w, H - y); x += w + q() * 6 - 2; } };
  layer(H * 0.50, H * 0.20, 46, 50, '#5a4a94', '#463a7c', 1, 0.55, 3, 5);
  g.fillStyle = lg(g, 0, H * 0.36, 0, H * 0.56, 'rgba(255,143,220,0)', 'rgba(255,143,220,.38)'); g.fillRect(0, H * 0.36, W, H * 0.2);
  layer(H * 0.60, H * 0.22, 74, 70, '#2c2a62', '#1f1e4b', 1, 0.8, 4, 19);
  g.fillStyle = lg(g, 0, H * 0.46, 0, H * 0.68, 'rgba(159,232,255,0)', 'rgba(90,140,220,.30)'); g.fillRect(0, H * 0.46, W, H * 0.22);
  layer(H * 0.80, H * 0.26, 120, 110, '#141735', '#0d0f26', 1, 0.95, 5, 41);
  // neon signs (abstract marks, no words)
  for (const [x, y, w, h, c] of [[W * 0.07, H * 0.62, 34, 128, '#ff4fd8'], [W * 0.82, H * 0.6, 40, 150, '#00f0ff'], [W * 0.46, H * 0.66, 96, 40, '#fcee0a']]) { g.fillStyle = '#070a18'; g.fillRect(x, y, w, h); g.save(); g.shadowColor = c; g.shadowBlur = 26; g.lineWidth = 4; g.strokeStyle = c; g.strokeRect(x + 5, y + 5, w - 10, h - 10); g.fillStyle = c; const v = h > w, n = 3; for (let k = 0; k < n; k++) { const px = v ? x + w / 2 : x + w * (k + 0.8) / (n + 0.6), py = v ? y + h * (k + 0.8) / (n + 0.6) : y + h / 2; g.beginPath(); k % 3 === 0 ? g.arc(px, py, 8, 0, T) : k % 3 === 1 ? g.rect(px - 7, py - 7, 14, 14) : (g.moveTo(px, py - 9), g.lineTo(px + 9, py + 8), g.lineTo(px - 9, py + 8)); g.fill(); } g.restore(); g.lineWidth = 4; g.strokeStyle = INK; g.strokeRect(x, y, w, h); }
  // elevated road with light trails
  const road = (y0, y1, th) => { P(g, [[-10, y0], [W + 10, y1], [W + 10, y1 + th], [-10, y0 + th]], '#23284e', 5); P(g, [[-10, y0 + th], [W + 10, y1 + th], [W + 10, y1 + th + 12], [-10, y0 + th + 12]], '#0c0e22', 4);
    for (const [o, c, l] of [[0.3, '#ff9fd8', 5], [0.52, '#fcee0a', 3], [0.72, '#9fe8ff', 5]]) { g.save(); g.shadowColor = c; g.shadowBlur = 14; g.lineWidth = l; g.strokeStyle = c; g.setLineDash([150, 40, 60, 30]); g.beginPath(); g.moveTo(-10, y0 + th * o); g.lineTo(W + 10, y1 + th * o); g.stroke(); g.restore(); }
    for (let k = 0; k < 4; k++) { const x = W * (0.1 + k * 0.28), y = y0 + (y1 - y0) * x / W + th + 12; g.fillStyle = '#171a38'; g.fillRect(x, y, 34, H); g.lineWidth = 4; g.strokeStyle = INK; g.strokeRect(x, y, 34, H); } };
  road(H * 0.83, H * 0.77, 40);
  g.fillStyle = lg(g, 0, H * 0.7, 0, H, 'rgba(6,8,20,0)', 'rgba(6,8,20,.92)'); g.fillRect(0, H * 0.7, W, H * 0.3);
  dots(g, 0, H * 0.55, W, H, 10, (x, y) => (y / H - 0.55) * 6.4, 'rgba(5,6,12,.55)');
}
function header(g, W, H) { // page title plate 560x120
  const m = 8, c = 26, b = (i) => [[m + c + i, m + i], [W - m - i, m + i], [W - m - i, H - m - c - i * 0.4], [W - m - c - i, H - m - i], [m + i, H - m - i], [m + i, m + c + i * 0.4]];
  P(g, b(0), INK, 8); P(g, b(3), '#5d6b7c', 0); P(g, b(7), INK, 0); P(g, b(10), lg(g, 0, 0, 0, H, '#242c56', '#10142c'), 0);
  g.save(); P(g, b(10), null, 0); g.clip(); dots(g, 0, 0, W, H, 8, (x, y) => (x / W) * 2.4 - 0.6, 'rgba(159,232,255,.16)'); g.fillStyle = lg(g, 0, 0, W, 0, '#9fe8ff', '#ff8fdc'); g.fillRect(0, 18, W, 7); g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(0, 18, W, 2);
  for (const s of [0, 1]) for (let k = 0; k < 4; k++) { const x = s ? W - 92 + k * 20 : 12 + k * 20; P(g, [[x, H], [x + 10, H], [x + 24, H - 26], [x + 14, H - 26]], '#fcee0a', 0); } g.restore();
  for (const [x, y, sx, sy] of [[W - m, m, -1, 1], [m, H - m, 1, -1]]) { g.save(); g.translate(x, y); g.scale(sx, sy); P(g, [[-2, -2], [54, -2], [44, 12], [12, 12], [12, 40], [-2, 50]], '#fcee0a', 5); g.restore(); }
}
function heroFrame(g, W, H) { // lobby showcase frame, hollow centre, used as a 9-slice (slice 86)
  const path = (i, c) => [[i + c, i], [W - i - c, i], [W - i, i + c], [W - i, H - i - c], [W - i - c, H - i], [i + c, H - i], [i, H - i - c], [i, i + c]];
  const ring = (i, c, i2, c2, col) => { g.beginPath(); for (const [q, z] of [[path(i, c), 0], [path(i2, c2).reverse(), 1]]) { q.forEach((p, k) => k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); } g.fillStyle = col; g.fill(); };
  ring(2, 34, 34, 22, INK); ring(8, 32, 30, 23, lg(g, 0, 0, W, H, '#7f8da0', '#3a4452', '#5f6d7e', '#2a323d')); ring(8, 32, 13, 30, '#c3cfdc'); ring(22, 25, 30, 23, '#1a2029');
  g.save(); g.shadowColor = '#00f0ff'; g.shadowBlur = 10; ring(25, 24, 28, 23, '#00f0ff'); g.restore();
  for (const [x, y, sx, sy] of [[0, 0, 1, 1], [W, 0, -1, 1], [0, H, 1, -1], [W, H, -1, -1]]) { g.save(); g.translate(x, y); g.scale(sx, sy); P(g, [[4, 84], [4, 36], [36, 4], [84, 4], [70, 24], [46, 24], [24, 46], [24, 70]], '#fcee0a', 5.5); P(g, [[8, 78], [8, 38], [38, 8], [76, 8], [73, 12], [40, 12], [12, 40], [12, 74]], '#fffbc4', 0); P(g, [[30, 40], [40, 30], [46, 36], [36, 46]], INK, 0); g.restore(); }
}
function vsMark(g, W, H) {
  g.translate(W / 2, H / 2); const st = []; for (let k = 0; k < 28; k++) { const a = k / 28 * T, r = k % 2 ? 78 + (k % 3) * 6 : 116 + ((k * 7) % 5) * 4; st.push([Math.cos(a) * r * 1.12, Math.sin(a) * r * 0.86]); }
  g.save(); g.translate(5, 7); P(g, st, INK, 0); g.restore(); P(g, st, '#fcee0a', 7); g.save(); g.scale(0.78, 0.78); P(g, st, '#ff9a1a', 0); g.restore(); g.save(); P(g, st, null, 0); g.clip(); dots(g, -140, -110, 140, 110, 9, (x, y) => Math.hypot(x, y * 1.3) / 40 - 0.4 > 3 ? 0 : 2.4, 'rgba(255,42,85,.30)'); g.restore();
  g.transform(1, 0, -0.2, 1, 0, 0); g.rotate(-0.06);
  const V = [[-108, -56], [-72, -56], [-54, 10], [-34, -56], [-2, -56], [-38, 56], [-72, 56]], S = [[98, -56], [40, -56], [18, -36], [18, -10], [36, 6], [62, 6], [62, 24], [16, 24], [6, 56], [72, 56], [94, 36], [94, 4], [78, -14], [50, -14], [50, -26], [88, -26]];
  for (const L of [V, S]) { g.save(); g.translate(7, 9); P(g, L, INK, 20); g.restore(); P(g, L, INK, 18); P(g, L, hard(g, 0, -56, 0, 56, '#dff6ff', '#9fd4ff', '#ff8fdc', 0.34, 0.62), 0); g.save(); P(g, L, null, 0); g.clip(); dots(g, -110, -4, 110, 60, 7, (x, y) => (y + 4) / 26, 'rgba(180,40,140,.35)'); P(g, [[-120, -8], [120, -22], [120, -16], [-120, -2]], 'rgba(255,255,255,.75)', 0); g.restore(); }
}
if (typeof window !== 'undefined') Object.assign(window, { menuBg, header, heroFrame, vsMark });
