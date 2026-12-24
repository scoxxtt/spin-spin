// node tools/art/bake.js  -> repaints art/tops/w_*.png from rings.js (needs playwright + chrome)
const fs = require('fs'), path = require('path'); const { chromium } = require(process.env.PW || '/opt/npm-tools/node_modules/playwright');
(async () => { const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' }), p = await b.newPage(); await p.setContent('<canvas id=c></canvas>'); await p.addScriptTag({ path: path.join(__dirname, 'rings.js') });
  const out = await p.evaluate(() => { const o = {}, S = 272; for (const id of RING_IDS) { const c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'); g.translate(S / 2, S / 2); g.scale(S / 268, S / 268); drawRing(g, id); o[id] = c.toDataURL('image/png'); } return o; });
  const dir = path.join(__dirname, '../../art/tops'); for (const k in out) fs.writeFileSync(path.join(dir, `w_${k}.png`), Buffer.from(out[k].split(',')[1], 'base64')); 
  await p.addScriptTag({ path: path.join(__dirname, 'scenes.js') });
  const ui = await p.evaluate(() => { const o = {}, mk = (n, f, W, H, k, type) => { const c = document.createElement('canvas'); c.width = W * k; c.height = H * k; const g = c.getContext('2d'); g.scale(k, k); f(g, W, H); o[n] = c.toDataURL(type || 'image/png', 0.84); };
    mk('bg_menu.jpg', menuBg, 760, 1480, 1, 'image/jpeg'); mk('ui/header.png', header, 560, 120, 1); mk('ui/heroframe.png', heroFrame, 420, 420, 1); mk('ui/vs.png', vsMark, 300, 240, 1); return o; });
  for (const k in ui) fs.writeFileSync(path.join(__dirname, '../../art', k), Buffer.from(ui[k].split(',')[1], 'base64'));
  await b.close(); console.log(Object.keys(out).length); })();
