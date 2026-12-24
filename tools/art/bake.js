// After this run: python3 tools/webp.py && python3 tools/make_sw.py (the game loads .webp)
// node tools/art/bake.js  -> repaints art/tops (rings.js, crowns.js), art/arena/ (arenas.js) and the menu art (scenes.js) (needs playwright + chrome)
const fs = require('fs'), path = require('path'); const { chromium } = require(process.env.PW || '/opt/npm-tools/node_modules/playwright');
(async () => { const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' }), p = await b.newPage(); await p.setContent('<canvas id=c></canvas>'); await p.addScriptTag({ path: path.join(__dirname, 'rings.js') });
  const out = await p.evaluate(() => { const o = {}, S = 272; for (const id of RING_IDS) { const c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'); g.translate(S / 2, S / 2); g.scale(S / 268, S / 268); drawRing(g, id); o[id] = c.toDataURL('image/png'); } return o; });
  const dir = path.join(__dirname, '../../art/tops'); for (const k in out) fs.writeFileSync(path.join(dir, `w_${k}.png`), Buffer.from(out[k].split(',')[1], 'base64')); 
  await p.addScriptTag({ path: path.join(__dirname, 'crowns.js') });
  const cr = await p.evaluate(() => { const o = {}, S = 256; for (const id of CROWN_IDS) { const c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'); g.translate(S / 2, S / 2); g.scale(S / 262, S / 262); drawCrown(g, id); o[id] = c.toDataURL('image/png'); } return o; });
  for (const k in cr) fs.writeFileSync(path.join(dir, `c_${k}.png`), Buffer.from(cr[k].split(',')[1], 'base64'));
  if (fs.existsSync(path.join(__dirname, 'arenas.js'))) { await p.addScriptTag({ path: path.join(__dirname, 'arenas.js') });
    const ar = await p.evaluate(() => ARENA_IDS.map(n => { const c = document.createElement('canvas'); c.width = c.height = 640; const g = c.getContext('2d'); g.translate(320, 320); drawArenaFloor(g, n); return [n, c.toDataURL('image/jpeg', 0.82)]; }));
    const ad = path.join(__dirname, '../../art/arena'); fs.mkdirSync(ad, { recursive: true }); for (const [n, u] of ar) fs.writeFileSync(path.join(ad, `boss_${n}.jpg`), Buffer.from(u.split(',')[1], 'base64')); }
  await p.addScriptTag({ path: path.join(__dirname, 'scenes.js') });
  const ui = await p.evaluate(() => { const o = {}, mk = (n, f, W, H, k, type) => { const c = document.createElement('canvas'); c.width = W * k; c.height = H * k; const g = c.getContext('2d'); g.scale(k, k); f(g, W, H); o[n] = c.toDataURL(type || 'image/png', 0.84); };
    mk('bg_menu.jpg', menuBg, 760, 1480, 1, 'image/jpeg'); mk('ui/header.png', header, 560, 120, 1); mk('ui/heroframe.png', heroFrame, 420, 420, 1); mk('ui/vs.png', vsMark, 300, 240, 1); return o; });
  for (const k in ui) fs.writeFileSync(path.join(__dirname, '../../art', k), Buffer.from(ui[k].split(',')[1], 'base64'));
  await b.close(); console.log(Object.keys(out).length); })();
