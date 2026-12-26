// SPIN! SPIN! 雲端存檔（Cloudflare Worker + D1）。Worker 名稱：spin-save；D1 綁定名稱（Variable name）：DB
// 不需要任何金鑰。資料表第一次連線時會自動建立。
// 規則：一份存檔同時只屬於一台裝置；繼承碼 12 碼，用一次就失效，重拿新碼舊碼作廢。acct 欄位留給以後的帳號登入。
const ALPHA = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ', MAX = 200000;
const okOrigin = o => o === 'https://scoxxtt.github.io' || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o || '');
const hash = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');
const newCode = () => [...crypto.getRandomValues(new Uint8Array(12))].map(b => ALPHA[b & 31]).join('');
const cleanCode = s => String(s || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
const isKey = s => typeof s === 'string' && /^[0-9a-f]{32,64}$/.test(s);
let ready = null;
const setup = db => ready || (ready = db.batch([
  db.prepare('CREATE TABLE IF NOT EXISTS saves (id TEXT PRIMARY KEY, dev TEXT NOT NULL, data TEXT NOT NULL, meta TEXT, acct TEXT, made INTEGER, at INTEGER)'),
  db.prepare('CREATE TABLE IF NOT EXISTS codes (code TEXT PRIMARY KEY, save TEXT NOT NULL, usedby TEXT, at INTEGER)'),
  db.prepare('CREATE INDEX IF NOT EXISTS codes_save ON codes (save)'),
  db.prepare('CREATE TABLE IF NOT EXISTS tries (k TEXT PRIMARY KEY, n INTEGER, t INTEGER)'),
]).catch(e => { ready = null; throw e; }));
// true while this caller may go on; every call with add counts one
async function allow(db, k, max, span, add) {
  const now = Date.now(), r = await db.prepare('SELECT n, t FROM tries WHERE k = ?').bind(k).first(), live = r && now - r.t < span;
  if (live && r.n >= max) return false;
  if (add) await db.prepare('INSERT INTO tries (k, n, t) VALUES (?1, 1, ?2) ON CONFLICT(k) DO UPDATE SET n = CASE WHEN ?2 - t < ?3 THEN n + 1 ELSE 1 END, t = CASE WHEN ?2 - t < ?3 THEN t ELSE ?2 END').bind(k, now, span).run();
  return true;
}
async function act(q, db, ip) {
  const now = Date.now();
  if (q.do === 'push' || q.do === 'code') {
    if (!isKey(q.id) || !isKey(q.tk)) return [400, { err: 'bad' }];
    const dev = await hash(q.tk), data = typeof q.data === 'string' ? q.data : '', meta = JSON.stringify(q.meta || {}).slice(0, 400);
    if (!data || data.length > MAX) return [400, { err: 'size' }]; try { if (!JSON.parse(data).topInv) return [400, { err: 'bad' }]; } catch (_) { return [400, { err: 'bad' }]; }
    const row = await db.prepare('SELECT dev FROM saves WHERE id = ?').bind(q.id).first();
    if (row && row.dev !== dev) return [409, { err: 'moved' }];
    if (!row) { if (!await allow(db, 'new:' + ip, 40, 864e5, true)) return [429, { err: 'busy' }];
      await db.prepare('INSERT INTO saves (id, dev, data, meta, made, at) VALUES (?, ?, ?, ?, ?, ?)').bind(q.id, dev, data, meta, now, now).run(); }
    else { const r = await db.prepare('UPDATE saves SET data = ?, meta = ?, at = ? WHERE id = ? AND dev = ?').bind(data, meta, now, q.id, dev).run(); if (!r.meta.changes) return [409, { err: 'moved' }]; }
    if (q.do === 'push') return [200, { at: now }];
    const code = newCode(); await db.batch([db.prepare('DELETE FROM codes WHERE save = ? AND usedby IS NULL').bind(q.id), db.prepare('INSERT INTO codes (code, save, at) VALUES (?, ?, ?)').bind(await hash(code), q.id, now)]);
    return [200, { at: now, code }];
  }
  if (q.do === 'look' || q.do === 'take') {
    if (!await allow(db, 'try:' + ip, 10, 6e5, false)) return [429, { err: 'busy' }];
    const code = cleanCode(q.code), h = code.length === 12 ? await hash(code) : '', dev = isKey(q.tk) ? await hash(q.tk) : '';
    const c = h && await db.prepare('SELECT save, usedby FROM codes WHERE code = ?').bind(h).first();
    if (!c || (c.usedby && c.usedby !== dev)) { await allow(db, 'try:' + ip, 10, 6e5, true); return [404, { err: 'code' }]; }
    if (q.do === 'look') { const s = await db.prepare('SELECT meta, at FROM saves WHERE id = ?').bind(c.save).first(); return s ? [200, { meta: JSON.parse(s.meta || '{}'), at: s.at }] : [404, { err: 'code' }]; }
    if (!dev) return [400, { err: 'bad' }];
    if (!c.usedby) { // one winner only, even when two phones press at once; the same phone may ask again if its answer got lost
      const r = await db.prepare('UPDATE codes SET usedby = ? WHERE code = ? AND usedby IS NULL').bind(dev, h).run(); if (!r.meta.changes) return [404, { err: 'code' }]; }
    const s0 = await db.prepare('SELECT dev FROM saves WHERE id = ?').bind(c.save).first(); if (!s0) return [404, { err: 'code' }];
    if (s0.dev !== dev) { const later = await db.prepare('SELECT 1 AS x FROM codes WHERE save = ? AND usedby IS NOT NULL AND usedby = ?').bind(c.save, s0.dev).first(), mine = c.usedby; if (mine && later) return [404, { err: 'code' }]; // it has moved on again since
      await db.prepare('UPDATE saves SET dev = ? WHERE id = ?').bind(dev, c.save).run(); }
    const s = await db.prepare('SELECT id, data, at FROM saves WHERE id = ?').bind(c.save).first();
    return [200, { id: s.id, data: s.data, at: s.at }];
  }
  return [400, { err: 'bad' }];
}
export default {
  async fetch(req, env) {
    const o = req.headers.get('Origin'), H = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': okOrigin(o) ? o : 'https://scoxxtt.github.io', 'Vary': 'Origin' }, out = (s, b) => new Response(JSON.stringify(b), { status: s, headers: H });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...H, 'Access-Control-Allow-Methods': 'POST, GET', 'Access-Control-Allow-Headers': 'Content-Type' } });
    if (!env.DB) return out(500, { ok: false, msg: '還沒綁定資料庫：請到 Bindings 加入 D1，Variable name 填 DB' });
    try { await setup(env.DB);
      if (req.method === 'GET') return out(200, { ok: true, app: 'spin-save', msg: '雲端存檔運作中' });
      if (req.method !== 'POST' || !okOrigin(o)) return out(403, { err: 'origin' });
      const t = await req.text(); if (t.length > MAX * 1.5) return out(413, { err: 'size' });
      let q; try { q = JSON.parse(t); } catch (_) { return out(400, { err: 'bad' }); }
      const [s, b] = await act(q, env.DB, (await hash('spin' + (req.headers.get('CF-Connecting-IP') || ''))).slice(0, 24)); return out(s, b);
    } catch (e) { return out(500, { err: 'server' }); }
  },
};
