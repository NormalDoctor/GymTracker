// Keeps the app's own files on the device, and brings in a new version when you ask for one. Your log is not touched by any of this.
import * as B from './backup.js';
import { BUILD } from './version.js';
import { android } from './phone.js';

const preview = !!window.GYMTRACKER?.preview;
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json', webmanifest: 'application/manifest+json', woff2: 'font/woff2', png: 'image/png', svg: 'image/svg+xml', wasm: 'application/wasm', bin: 'application/octet-stream', txt: 'text/plain; charset=utf-8' };
export const possible = () => !preview && !android && BUILD !== 'source' && 'serviceWorker' in navigator && 'caches' in window && !!crypto.subtle;

const online = path => fetch(`${path}?online=${Date.now()}`, { cache: 'no-store' });
const sha = async body => [...new Uint8Array(await crypto.subtle.digest('SHA-256', body))].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 20);
// What is stored here keeps the name the app had on that day, see sw.js. A new device gets today's.
const named = async () => (await caches.keys()).find(k => /^gym\w+-now$/.test(k))?.slice(0, -4) || 'gymtracker', inUse = async () => caches.open(`${await named()}-now`), prefix = async () => `${await named()}-app-`;
const pointer = async () => { try { const r = await (await inUse()).match('version'); return r ? await r.json() : null; } catch (e) { return null; } };
const point = async v => (await inUse()).put('version', new Response(JSON.stringify(v), { headers: { 'content-type': 'application/json' } }));
const listOf = async build => { try { const r = await (await caches.open(await prefix() + build)).match('version.json'); return r ? await r.json() : null; } catch (e) { return null; } };

// Puts one complete version on the device: what didn't change is copied over, the rest is downloaded. Every file is checked
// against its fingerprint. If anything is missing or different, the whole version is thrown away and the old one stays in use.
async function bring(list, step, from) {
  const first = !from, own = await prefix(), name = own + list.build, was = first ? null : await listOf(from), old = was && await caches.open(own + from), files = Object.entries(list.files), all = files.reduce((a, [, f]) => a + f[1], 0); let done = 0;
  await caches.delete(name); const to = await caches.open(name);
  try {
    for (const [path, [hash, size]] of files) {
      const key = path === 'index.html' ? './' : path;
      let body = was?.files[path]?.[0] === hash ? await (await old.match(key))?.arrayBuffer() : null;
      if (first) body = await fetch(key).then(r => (r.ok ? r.arrayBuffer() : null)).catch(() => null);                // The page has just loaded most of them
      if (!body || await sha(body) !== hash) { const r = await online(key); if (!r.ok) throw new Error('missing'); body = await r.arrayBuffer(); if (await sha(body) !== hash) throw new Error('mixed'); }
      await to.put(key, new Response(body, { headers: { 'content-type': TYPES[path.split('.').pop()] || 'application/octet-stream' } }));
      step?.((done += size) / all);
    }
    await to.put('version.json', new Response(JSON.stringify(list), { headers: { 'content-type': 'application/json' } }));
  } catch (e) { await caches.delete(name); throw e; }
}

// ---------- The first visit: store the app, so it opens without a connection from then on ----------
let state = 'no', part = 0; const watchers = new Set();
export const offlineState = () => [state, part];                    // 'no', 'busy', 'ready' or 'failed'
export const watch = f => { watchers.add(f); return () => watchers.delete(f); };
const say = (s, p = 0) => { state = s; part = p; watchers.forEach(f => f()); };
// done runs when it has just been stored for the first time.
export async function store(done) {
  if (!possible()) return;
  try {
    await navigator.serviceWorker.register('sw.js');
    const p = await pointer();
    if (p && await listOf(p.now)) { say('ready'); if (p.now === BUILD && !p.ok) { await point({ ...p, ok: true }); await sweep(p); } return; }
    say('busy');
    const r = await online('version.json'); if (!r.ok) throw new Error('missing');
    const list = await r.json(); await bring(list, x => say('busy', x)); await point({ now: list.build, ok: true }); say('ready'); done?.();
  } catch (e) { console.warn('Not stored for offline use', e); say('failed'); addEventListener('online', () => state === 'failed' && store(done), { once: true }); }
}
// The version before the current one is kept, in case the new one doesn't start. Older ones go.
const sweep = async p => { const own = await prefix(); for (const k of await caches.keys()) if (k.startsWith(own) && k !== own + p.now && k !== own + p.before) await caches.delete(k); };

// ---------- "Check for updates" ----------
export async function check() {
  const r = await online('version.json').catch(() => null);
  if (!r) throw new Error("The app's address can't be reached. Are you online?");
  if (!r.ok) throw new Error("There is no app at this address any more. Yours keeps working.");
  const list = await r.json().catch(() => null); if (!list?.build) throw new Error('The answer made no sense. Try again later.');
  const now = (await pointer())?.now || BUILD; if (list.build === now) return null;
  const was = await listOf(now), size = Object.entries(list.files).reduce((a, [f, [hash, n]]) => a + (was?.files[f]?.[0] === hash ? 0 : n), 0);
  return { ...list, size };
}
export async function update(list, step) {
  await B.keepCopy('update').catch(() => {});                       // The update doesn't touch the log. This is for the case that something in it is wrong
  const now = (await pointer())?.now || BUILD;
  try { await bring(list, step, now); } catch (e) { throw new Error(e.message === 'mixed' ? "The new version isn't completely online yet. Nothing was changed. Try again in a few minutes." : e.name === 'QuotaExceededError' ? 'Not enough space on this device. Nothing was changed.' : "The download didn't finish. Nothing was changed. Try again when the connection is better."); }
  await point({ now: list.build, before: now });
  location.reload();
}
