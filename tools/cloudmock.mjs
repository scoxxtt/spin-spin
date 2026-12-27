// D1 look-alike on node:sqlite, serves the real worker file
import { DatabaseSync } from 'node:sqlite'; import http from 'node:http'; import { readFileSync, writeFileSync } from 'node:fs';
writeFileSync('/tmp/sp/w.mjs', readFileSync('/home/claude/spin-spin/server/save-worker.js')); const W = (await import('/tmp/sp/w.mjs')).default;
const db = new DatabaseSync(':memory:');
const prep = (sql, a = []) => ({ bind: (...b) => prep(sql, b), async first() { return db.prepare(sql).get(...a) || null; }, async run() { const r = db.prepare(sql).run(...a); return { meta: { changes: Number(r.changes) } }; }, async all() { return { results: db.prepare(sql).all(...a) }; } });
const DB = { prepare: s => prep(s), async batch(L) { db.exec('BEGIN'); try { const o = []; for (const x of L) o.push(await x.run()); db.exec('COMMIT'); return o; } catch (e) { db.exec('ROLLBACK'); throw e; } } };
http.createServer(async (q, r) => { let b = ''; for await (const c of q) b += c; const R = await W.fetch(new Request('http://x' + q.url, { method: q.method, headers: q.headers, body: ['GET', 'HEAD', 'OPTIONS'].includes(q.method) ? undefined : b }), { DB }); r.writeHead(R.status, Object.fromEntries(R.headers)); r.end(await R.text()); }).listen(8788, () => console.log('up'));
