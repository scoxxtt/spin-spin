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
  db.prepare('CREATE TABLE IF NOT EXISTS players (id TEXT PRIMARY KEY, d0 INTEGER, at INTEGER, lv TEXT, li INTEGER, mob INTEGER, place TEXT, me INTEGER DEFAULT 0)'),
  db.prepare('CREATE TABLE IF NOT EXISTS arena (id TEXT PRIMARY KEY, nm TEXT, team TEXT, s INTEGER, mon INTEGER, gm INTEGER, at INTEGER)'),
  db.prepare('CREATE INDEX IF NOT EXISTS arena_s ON arena (s)'),
  db.prepare('CREATE TABLE IF NOT EXISTS rooms (c TEXT PRIMARY KEY, id TEXT, nm TEXT, team TEXT, at INTEGER)'),
  db.prepare('CREATE INDEX IF NOT EXISTS rooms_id ON rooms (id)'),
  db.prepare('CREATE TABLE IF NOT EXISTS visits (day INTEGER, id TEXT, n INTEGER, b INTEGER, PRIMARY KEY (day, id))'),
]).catch(e => { ready = null; throw e; }));
// true while this caller may go on; every call with add counts one
async function allow(db, k, max, span, add) {
  const now = Date.now(), r = await db.prepare('SELECT n, t FROM tries WHERE k = ?').bind(k).first(), live = r && now - r.t < span;
  if (live && r.n >= max) return false;
  if (add) await db.prepare('INSERT INTO tries (k, n, t) VALUES (?1, 1, ?2) ON CONFLICT(k) DO UPDATE SET n = CASE WHEN ?2 - t < ?3 THEN n + 1 ELSE 1 END, t = CASE WHEN ?2 - t < ?3 THEN t ELSE ?2 END').bind(k, now, span).run();
  return true;
}
// ---- 人數統計：每台裝置一個隨機編號，不記名字、不存 IP；地點只留國家與城市。day＝台灣日期的天數
const dayOf = t => Math.floor((t + 288e5) / 864e5), int = (v, max) => Math.max(0, Math.min(max, Math.floor(+v) || 0));
async function count(q, db, place) {
  if (!isKey(q.p)) return [400, { err: 'bad' }]; const now = Date.now(), D = dayOf(now);
  const add = async () => { if (await db.prepare('SELECT id FROM players WHERE id = ?').bind(q.p).first()) return true; if (!await allow(db, 'players', 3000, 864e5, true)) return false; await db.prepare('INSERT INTO players (id, d0, at, lv, li, mob, place, me) VALUES (?, ?, ?, ?, 0, ?, ?, 0) ON CONFLICT(id) DO NOTHING').bind(q.p, D, now, '', q.m ? 1 : 0, place).run(); return true; };
  if (q.do === 'hit') {
    if (!await add()) return [429, { err: 'busy' }]; const lv = /^\d{1,2}-\d{1,2}$/.test(q.lv || '') ? q.lv : '', [a, b] = lv ? lv.split('-') : [0, 0], li = a * 100 + +b;
    await db.batch([db.prepare('UPDATE players SET at = ?1, mob = ?2, place = ?3, lv = CASE WHEN ?5 > li THEN ?4 ELSE lv END, li = MAX(li, ?5) WHERE id = ?6').bind(now, q.m ? 1 : 0, place, lv, li, q.p),
      db.prepare('INSERT INTO visits (day, id, n, b) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(day, id) DO UPDATE SET n = MIN(n + ?3, 999), b = MIN(b + ?4, 9999)').bind(D, q.p, q.s ? 1 : 0, int(q.b, 500))]);
    return [200, { ok: 1 }]; }
  if (q.do === 'me') { if (!await add()) return [429, { err: 'busy' }]; await db.prepare('UPDATE players SET me = ? WHERE id = ?').bind(q.on ? 1 : 0, q.p).run(); return [200, { me: q.on ? 1 : 0 }]; }
  const me = await db.prepare('SELECT me FROM players WHERE id = ?').bind(q.p).first(); if (!me || !me.me) return [403, { err: 'notme' }];
  const all = async (sql, ...a) => (await db.prepare(sql).bind(...a).all()).results, one = (sql, ...a) => db.prepare(sql).bind(...a).first();
  const days = await all('SELECT v.day AS d, COUNT(*) AS n, SUM(p.d0 = v.day) AS nw, SUM(v.b > 0) AS pl FROM visits v JOIN players p ON p.id = v.id WHERE p.me = 0 AND v.day > ? GROUP BY v.day ORDER BY v.day DESC', D - 7);
  const mine = await one('SELECT COALESCE(SUM(v.n), 0) AS n FROM visits v JOIN players p ON p.id = v.id WHERE p.me = 1 AND v.day = ?', D), dev = await one('SELECT COUNT(*) AS n FROM players WHERE me = 1');
  const tot = await one('SELECT COUNT(*) AS n, COALESCE(SUM(mob), 0) AS mob FROM players WHERE me = 0'), pl = await one('SELECT COUNT(DISTINCT v.id) AS n FROM visits v JOIN players p ON p.id = v.id WHERE p.me = 0 AND v.b > 0');
  const place2 = await all('SELECT place AS k, COUNT(*) AS n FROM players WHERE me = 0 GROUP BY place ORDER BY n DESC, k LIMIT 5'), last = await all('SELECT at, lv, mob, place FROM players WHERE me = 0 ORDER BY at DESC LIMIT 5');
  return [200, { day: D, days, mine: mine.n, dev: dev.n, all: tot.n, mob: tot.mob, played: pl.n, place: place2, last }];
}
// ---- 競技場：玩家同意公開後才存名字、隊伍、分數。鑰匙只存指紋；分數一次最多加 45，一天最多加 14 次；用過 GM 的存檔不列名；45 天沒玩就不再出現
const nmOf = v => String(v || '').replace(/[<>&"'`\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g, '').trim().slice(0, 12) || '玩家', teamOk = t => typeof t === 'string' && /^SPINT1:[A-Za-z0-9+/=]{20,1200}$/.test(t);
const monOf = t => { const d = new Date(t + 288e5); return d.getUTCFullYear() * 12 + d.getUTCMonth(); };
async function arena(q, db, ip) {
  if (!isKey(q.a)) return [400, { err: 'bad' }]; const id = await hash('arena' + q.a), now = Date.now(), mon = monOf(now);
  if (q.do === 'adel') { await db.prepare('DELETE FROM arena WHERE id = ?').bind(id).run(); return [200, { ok: 1 }]; }
  if (q.do === 'aset') {
    const nm = nmOf(q.nm), team = q.team; if (!teamOk(team)) return [400, { err: 'bad' }];
    const row = await db.prepare('SELECT s FROM arena WHERE id = ?').bind(id).first(); let s = int(q.s, 4000);
    if (!row) { if (!await allow(db, 'anew:' + ip, 20, 864e5, true)) return [429, { err: 'busy' }]; s = Math.min(s, 1500); }
    else if (s > row.s) s = await allow(db, 'aup:' + id.slice(0, 24), 14, 864e5, true) ? Math.min(s, row.s + 45) : row.s;
    await db.prepare('INSERT INTO arena (id, nm, team, s, mon, gm, at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7) ON CONFLICT(id) DO UPDATE SET nm = ?2, team = ?3, s = ?4, mon = ?5, gm = MAX(gm, ?6), at = ?7').bind(id, nm, team, s, mon, q.gm ? 1 : 0, now).run(); return [200, { s }]; }
  const s = int(q.s, 4000), old = now - 45 * 864e5, cut = L => L.results.map(x => ({ id: x.id.slice(0, 10), nm: x.nm, team: x.team, s: x.s }));
  const near = await db.prepare('SELECT id, nm, team, s FROM arena WHERE id <> ? AND at > ? ORDER BY ABS(s - ?) LIMIT 12').bind(id, old, s).all(), top = await db.prepare('SELECT id, nm, team, s FROM arena WHERE id <> ? AND mon = ? AND gm = 0 ORDER BY s DESC LIMIT 50').bind(id, mon).all();
  const up = await db.prepare('SELECT COUNT(*) AS n FROM arena WHERE id <> ? AND mon = ? AND gm = 0 AND s > ?').bind(id, mon, s).first(); return [200, { near: cut(near), top: cut(top), above: up.n }];
}
// ---- 好友對戰號碼：系統發沒人在用的 3 碼（900 組都有人用才發 4 碼），24 小時沒更新就收回；同一台裝置固定同一個號碼
const ROOM = 864e5;
async function room(q, db, ip) {
  const now = Date.now();
  if (q.do === 'rget') { if (!await allow(db, 'room:' + ip, 40, 6e5, true)) return [429, { err: 'busy' }]; const r = await db.prepare('SELECT nm, team FROM rooms WHERE c = ? AND at > ?').bind(String(q.c || ''), now - ROOM).first(); return r ? [200, { nm: r.nm, team: r.team }] : [404, { err: 'code' }]; }
  if (!isKey(q.a) || !teamOk(q.team)) return [400, { err: 'bad' }]; const id = await hash('arena' + q.a), nm = nmOf(q.nm);
  const mine = await db.prepare('SELECT c FROM rooms WHERE id = ? AND at > ?').bind(id, now - ROOM).first();
  if (mine) { const r = await db.prepare('UPDATE rooms SET nm = ?, team = ?, at = ? WHERE c = ? AND id = ?').bind(nm, q.team, now, mine.c, id).run(); if (r.meta.changes) return [200, { c: mine.c }]; }
  if (!await allow(db, 'rnew:' + ip, 20, 864e5, true)) return [429, { err: 'busy' }];
  await db.prepare('DELETE FROM rooms WHERE at <= ?').bind(now - ROOM).run(); const used = new Set((await db.prepare('SELECT c FROM rooms').all()).results.map(x => x.c));
  for (let k = 0; k < 6; k++) { const n3 = 900 - [...used].filter(c => c.length === 3).length, base = n3 > 0 ? 100 : 1000, span = n3 > 0 ? 900 : 9000; let v = Math.floor(Math.random() * span), i = 0; while (i < span && used.has(String(base + v))) { v = (v + 1) % span; i++; } if (i >= span) break;
    const c = String(base + v), r = await db.prepare('INSERT INTO rooms (c, id, nm, team, at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(c) DO NOTHING').bind(c, id, nm, q.team, now).run(); if (r.meta.changes) return [200, { c }]; used.add(c); }
  return [429, { err: 'busy' }];
}
async function act(q, db, ip, place) {
  if (q.do === 'rput' || q.do === 'rget') return room(q, db, ip);
  if (q.do === 'aset' || q.do === 'aget' || q.do === 'adel') return arena(q, db, ip);
  if (q.do === 'hit' || q.do === 'me' || q.do === 'stats') return count(q, db, place);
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
      if (req.method === 'GET') return out(200, { ok: true, app: 'spin-save', msg: '雲端存檔運作中', stats: 1, arena: 1, room: 1 });
      if (req.method !== 'POST' || !okOrigin(o)) return out(403, { err: 'origin' });
      const t = await req.text(); if (t.length > MAX * 1.5) return out(413, { err: 'size' });
      let q; try { q = JSON.parse(t); } catch (_) { return out(400, { err: 'bad' }); }
      const [s, b] = await act(q, env.DB, (await hash('spin' + (req.headers.get('CF-Connecting-IP') || ''))).slice(0, 24), [(req.cf || {}).country || '', (req.cf || {}).city || ''].join('|').slice(0, 60)); return out(s, b);
    } catch (e) { return out(500, { err: 'server' }); }
  },
};
