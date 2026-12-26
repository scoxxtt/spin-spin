// 讀取時間測試：每次發布前跑一次。超過 5 秒（一般 4G）就要瘦身。
// 用法：node tools/loadtest.js  （需要 playwright 與 Chrome；PW / CHROME 環境變數可改路徑）
const { chromium } = require(process.env.PW || '/opt/npm-tools/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const ROOT = path.join(__dirname, '..'), T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.json': 'application/json' };
const gz = {}; let sent = {};
const srv = http.createServer((q, r) => { const p = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, p === '/' ? 'index.html' : p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  const e = path.extname(f), h = { 'Content-Type': T[e] || 'application/octet-stream', 'Cache-Control': 'max-age=600' }; let b = fs.readFileSync(f); if (['.html', '.js', '.json'].includes(e)) { b = gz[f] = gz[f] || zlib.gzipSync(b, { level: 6 }); h['Content-Encoding'] = 'gzip'; } h['Content-Length'] = b.length; sent[p] = b.length; r.writeHead(200, h); r.end(b); });
const NETS = [['4G 10Mbps', 10, 60], ['慢速 4Mbps', 4, 100]];
(async () => { await new Promise(k => srv.listen(8799, k)); const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--mute-audio', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const [name, mbps, lat] of NETS) { const c = await b.newContext({ viewport: { width: 412, height: 860 } }); await c.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }));
    for (const turn of ['第一次開', '第二次開']) { sent = {}; const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', e.message)); const d = await c.newCDPSession(p); await d.send('Network.enable'); await d.send('Network.emulateNetworkConditions', { offline: false, latency: lat, downloadThroughput: mbps * 125000, uploadThroughput: 250000 });
      await p.goto('http://localhost:8799/', { waitUntil: 'commit' }); await p.waitForFunction(() => { return window.__topGame && __topGame.BOOT.done; }, null, { timeout: 60000, polling: 100 });
      const o = await p.evaluate(() => { const B = __topGame.BOOT; return { ms: B.ms, log: B.log }; }), kb = Object.values(sent).reduce((a, x) => a + x, 0) / 1024;
      const net = await p.evaluate(() => Math.max(...performance.getEntriesByType('resource').filter(e => e.startTime < __topGame.BOOT.ms - 700 && !e.name.includes('sfx.mp3') && e.name.startsWith(location.origin)).map(e => e.responseEnd))); console.log(`${name}｜${turn}：${(o.ms / 1000).toFixed(1)} 秒（檔案 ${(net / 1000).toFixed(1)} 秒到齊，其餘是電腦無顯卡跑 3D），下載 ${kb.toFixed(0)} KB${turn === '第一次開' && mbps === 10 ? (net > 3500 ? '  ← 檔案超過 3.5 秒，加上手機準備 3D 會超過 5 秒，要瘦身' : '  ✓') : ''}`);
      if (turn === '第一次開' && mbps === 10) { console.log('  最大：' + Object.entries(sent).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([k, v]) => `${k} ${(v / 1024).toFixed(0)}K`).join('、')); console.log('  ' + JSON.stringify(o.log).slice(0, 900)); }
      if (process.env.SHOT) await p.screenshot({ path: `${process.env.SHOT}_${mbps}_${turn === '第一次開' ? 1 : 2}.png` }); await p.waitForTimeout(turn === '第一次開' ? 25000 : 500); await p.close(); } await c.close(); }
  await b.close(); srv.close(); })();
