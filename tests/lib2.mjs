// A web server inside the test, which can be switched off, moved to another version, or made to misbehave. Every request is written down.
import * as where from '../tools/where.mjs';
import http from 'http'; import fs from 'fs'; import path from 'path'; import { chromium, skipSetup } from './lib.mjs';
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.png': 'image/png', '.wasm': 'application/wasm', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.bin': 'application/octet-stream' };
export async function serve(root, port = 8900 + Math.floor(Math.random() * 90), base = '/gymtracker/') {
  const s = { root, log: [], change: null, url: `http://127.0.0.1:${port}${base}`, sockets: new Set() };
  const make = () => http.createServer((q, r) => {
    let u = decodeURIComponent(q.url.split('?')[0]); s.log.push(u.replace(base, '') || './'); if (u === base.slice(0, -1)) { r.writeHead(301, { location: base }); r.end(); return; }
    if (!u.startsWith(base)) { r.writeHead(404); r.end('no'); return; } u = u.slice(base.length); if (!u || u.endsWith('/')) u += 'index.html';
    const f = path.join(s.root, path.normalize(u)); if (!fs.existsSync(f)) { r.writeHead(404); r.end('no'); return; }
    let body = fs.readFileSync(f); if (s.change) body = s.change(u, body) ?? body; if (body === 'cut') { r.destroy(); return; }
    r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream', 'cache-control': 'max-age=600' }); r.end(body);
  }).on('connection', c => { s.sockets.add(c); c.on('close', () => s.sockets.delete(c)); });
  s.on = () => new Promise(ok => { s.http = make(); s.http.listen(port, '127.0.0.1', ok); }); s.off = () => new Promise(ok => { s.http.close(ok); for (const c of s.sockets) c.destroy(); }); await s.on(); return s;
}
export async function browser(url, { w = 390, h = 844, dark, now, ctx = {}, args = [], dir, setup } = {}) {
  const how = { executablePath: where.chrome, args: ['--no-sandbox', '--disable-background-networking', '--disable-sync', '--disable-component-update', '--no-first-run', '--disable-features=OptimizationHints,MediaRouter', ...args] }, opts = { viewport: { width: w, height: h }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, colorScheme: dark ? 'dark' : 'light', acceptDownloads: true, ...ctx };
  const b = dir ? null : await chromium.launch(how), c = dir ? await chromium.launchPersistentContext(dir, { ...how, ...opts }) : await b.newContext(opts); if (now) await c.addInitScript(t => { const R = Date, off = new R(t).getTime() - R.now(); class D extends R { constructor(...a) { if (a.length) super(...a); else super(R.now() + off); } static now() { return R.now() + off; } } globalThis.Date = D; }, now);
  const p = dir ? c.pages()[0] || await c.newPage() : await c.newPage(), errs = []; p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/accounts.google/.test(m.text())) errs.push(m.type() + ': ' + m.text()); }); p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
  await p.goto(url); await p.waitForTimeout(600); if (!setup) await skipSetup(p);
  const wait = (ms = 350) => p.waitForTimeout(ms), btn = n => p.getByRole('button', { name: n, exact: true }), tab = async t => { await p.locator('nav.tabs button', { hasText: t }).click(); await wait(); }, sheet = () => p.locator('.sheet').last();
  return { b, c, p, errs, wait, btn, tab, sheet, close: () => (dir ? c.close() : b.close()) };
}
export const counter = () => { let pass = 0, fail = 0; return { ok: (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m); } }, sum: () => console.log(pass, 'passed', fail, 'failed'), fail: () => fail++ }; };
