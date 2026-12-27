// On-device storage (IndexedDB). Nothing in here ever leaves the phone.
//
// The database keeps the app's first name. Under another name the phone would start with an empty log.
const NAME = 'gryf', VERSION = 1;
export const STORES = ['exercises', 'workouts', 'programs', 'sessions', 'photos', 'foods', 'recipes', 'meals', 'days', 'weights', 'plans', 'shopping', 'kv'];

// What piles up over the years is kept as one text per month or year. Ten years of meals are about 36,000 records: read one
// by one that takes a phone seconds, read as 120 texts it takes a moment. A change rewrites its month, in one safe step.
const PACKED = {
  meals: o => (o.date || '0000-00').slice(0, 7),
  sessions: o => new Date(o.start || 0).toISOString().slice(0, 7),
  days: o => o.id.slice(0, 4),
  weights: o => o.id.slice(0, 4),
};
const PACK = 'pack:', isPack = r => typeof r.text === 'string' && r.id.startsWith(PACK);
const where = Object.fromEntries(Object.keys(PACKED).map(n => [n, new Map()]));        // Which text each record is in

// If the browser refuses storage altogether, the app still works, but only until the page is closed.
const memory = Object.fromEntries(STORES.map(s => [s, new Map()]));
export let persistent = false;
let db = null, volatile = false;

const wrap = req => new Promise((ok, no) => { req.onsuccess = () => ok(req.result); req.onerror = () => no(req.error); });
const problem = (code, text, e) => Object.assign(new Error(text), { code, cause: e });

// ---------- Opening ----------
function connect(wait = 8000) {
  return new Promise((ok, no) => {
    const r = indexedDB.open(NAME, VERSION), late = setTimeout(() => no(problem('slow', "The phone's storage isn't answering.")), wait);
    r.onupgradeneeded = () => { for (const s of STORES) if (!r.result.objectStoreNames.contains(s)) r.result.createObjectStore(s, { keyPath: 'id' }); };
    r.onblocked = () => { clearTimeout(late); no(problem('blocked', 'GymTracker is open in another window. Close it there first.')); };
    r.onerror = () => { clearTimeout(late); no(r.error?.name === 'VersionError' ? problem('newer', 'Your log was saved by a newer version of GymTracker.', r.error) : r.error); };
    r.onsuccess = () => {
      clearTimeout(late); db = r.result;
      // iPhones take the connection away when an app sleeps for long. The next read or write opens it again.
      db.onclose = () => { db = null; };
      db.onversionchange = () => { db?.close(); db = null; };
      ok(db);
    };
  });
}
const ready = async () => db || connect();

// Remembered outside the database: this device has a log. If the database then won't open, the app says so instead of
// showing an empty log, which would look as if everything was gone. Any app name in front counts: it was another one before 27 December 2026.
const marked = () => { try { return Object.keys(localStorage).some(k => /^gym\w+-log$/.test(k)); } catch (e) { return false; } };
const mark = () => { try { localStorage.setItem('gymtracker-log', '1'); } catch (e) { /* private window */ } };

export async function open() {
  try {
    try { await connect(); } catch (e) { if (e?.code !== 'slow') throw e; await connect(); }
    if (copy) await bringBack();
    persistent = true; if (marked()) keepSafe();
    mark();
  } catch (e) {
    if (marked() || ['blocked', 'newer'].includes(e?.code)) throw e;
    volatile = true; persistent = false;
  }
  return persistent;
}
// ---------- The second copy ----------
// The Android app writes every change to a second place as well (js/android.js). changed gets the rows that were saved, all is
// called after the whole log was swapped, and rows gives everything back: [store, row] each. If the storage turns out to be
// empty although there is a copy, the phone has cleared it, and everything returns from there.
let copy = null;
export let returned = 0;
export const keepCopy = c => { copy = c; };
async function bringBack() {
  const tx = db.transaction(STORES, 'readonly'), n = await Promise.all(STORES.map(s => wrap(tx.objectStore(s).count())));
  if (n.some(Boolean)) return;
  const rows = (await copy.rows()).filter(([s, o]) => STORES.includes(s) && o?.id); if (!rows.length) return;
  await new Promise((ok, no) => { const t = db.transaction(STORES, 'readwrite', { durability: 'strict' }); t.oncomplete = () => ok(); t.onabort = () => no(t.error); for (const [s, o] of rows) t.objectStore(s).put(o); });
  returned = rows.length;
}
// Every row as it is stored, for comparing the two.
export const stored = async name => { if (volatile) return []; await ready(); return wrap(db.transaction(name, 'readonly').objectStore(name).getAll()); };

// Asks the browser never to clear the log on its own when the phone runs low on space.
export const keepSafe = async () => { if (copy) return true; try { return (await navigator.storage.persisted()) || (await navigator.storage.persist()); } catch (e) { return false; } };
export const usedSpace = async () => { try { return (await navigator.storage.estimate()).usage || 0; } catch (e) { return 0; } };

// ---------- Reading ----------
const unpack = (name, rows) => {
  const list = [], loose = [], at = where[name]; let twice = false;
  for (const r of rows) {
    if (!isPack(r)) { loose.push(r); continue; }
    const key = r.id.slice(PACK.length);
    for (const o of JSON.parse(r.text)) { if (at.has(o.id)) twice = true; at.set(o.id, key); list.push(o); }
  }
  if (!loose.length && !twice) return { list, loose };
  // The same thing found twice: the one changed last counts.
  const out = new Map(); for (const o of [...list, ...loose]) { const x = out.get(o.id); if (!x || (o.updated || 0) >= (x.updated || 0)) out.set(o.id, o); }
  return { list: [...out.values()], loose };
};
// Everything in the given stores, read in one go so it all fits together.
export async function readAll(names) {
  if (volatile) return Object.fromEntries(names.map(n => [n, [...memory[n].values()]]));
  await ready();
  const tx = db.transaction(names, 'readonly'), rows = await Promise.all(names.map(n => wrap(tx.objectStore(n).getAll()))), out = {}, old = {};
  names.forEach((n, i) => { if (!PACKED[n]) { out[n] = rows[i]; return; } where[n].clear(); const u = unpack(n, rows[i]); out[n] = u.list; if (u.loose.length) old[n] = u.loose; });
  if (Object.keys(old).length) await gather(old);
  return out;
}
// Earlier versions saved these one by one. Puts them together, in one step: either all of it happens or nothing.
async function gather(old) {
  await run(Object.fromEntries(Object.entries(old).map(([n, l]) => [n, new Map(l.map(o => [o.id, o]))])), (name, s) => { for (const o of old[name]) s.delete(o.id); });
}
export async function get(name, id) {
  if (volatile) return memory[name].get(id);
  try { await ready(); return await wrap(db.transaction(name, 'readonly').objectStore(name).get(id)); }
  catch (e) { db = null; await ready(); return wrap(db.transaction(name, 'readonly').objectStore(name).get(id)); }
}
export const keys = async name => { if (volatile) return [...memory[name].keys()]; await ready(); return wrap(db.transaction(name, 'readonly').objectStore(name).getAllKeys()); };
// The records of a store as pieces of JSON text, for backups. The monthly texts are used as they are, so this is quick.
export async function texts(name) {
  if (volatile) return [...memory[name].values()].map(o => JSON.stringify(o));
  await ready();
  return (await wrap(db.transaction(name, 'readonly').objectStore(name).getAll())).map(r => (isPack(r) ? r.text.slice(1, -1) : JSON.stringify(r))).filter(Boolean);
}

// ---------- Writing ----------
// Changes made in the same moment are saved together, so half of them can never be missing.
let next = null, unsaved = null, onTrouble = () => {};
export const watchTrouble = f => { onTrouble = f; };
export const put = (name, o) => change(name, [[o.id, o]]);
export const putMany = (name, list) => change(name, list.map(o => [o.id, o]));
export const del = (name, id) => change(name, [[id, null]]);
export const delMany = (name, ids) => change(name, ids.map(id => [id, null]));
// What couldn't be saved is tried again along with the next change, or when you tap "Try again".
export const retry = () => change();
export const settled = () => next?.done.catch(() => {}) || last;
let last = Promise.resolve();
function change(name, rows = []) {
  if (!next) {
    const batch = next = { stores: {} };
    batch.done = Promise.resolve().then(() => { next = null; return write(batch.stores); });
    last = batch.done.catch(() => {});
  }
  if (name) { const m = next.stores[name] ||= new Map(); for (const [id, o] of rows) m.set(id, o); }
  return next.done;
}
async function write(stores) {
  if (unsaved) { const old = unsaved; unsaved = null; for (const [n, m] of Object.entries(old)) stores[n] = new Map([...m, ...(stores[n] || [])]); }
  if (!Object.keys(stores).length) { onTrouble(null); return; }
  if (volatile) { for (const [n, m] of Object.entries(stores)) for (const [id, o] of m) { if (o) memory[n].set(id, o); else memory[n].delete(id); } return; }
  try {
    try { await ready(); await run(stores); }
    catch (e) { if (e?.name === 'QuotaExceededError') throw e; db?.close(); db = null; await ready(); await run(stores); }
    onTrouble(null); tell(Object.keys(stores));
  } catch (e) {
    const newer = unsaved || {}; for (const [n, m] of Object.entries(stores)) newer[n] = new Map([...m, ...(newer[n] || [])]); unsaved = newer;
    onTrouble(e); throw e;
  }
}
// One transaction for everything: it is saved completely or not at all.
function run(stores, also) {
  return new Promise((ok, no) => {
    const names = Object.keys(stores), tx = db.transaction(names, 'readwrite'), moved = [], rows = []; let why = null;
    const undo = () => { for (const [at, id, was, is] of moved) if (at.get(id) === is) { if (was) at.set(id, was); else at.delete(id); } };
    tx.oncomplete = () => { ok(); copy?.changed(rows); }; tx.onabort = () => { undo(); no(why || tx.error || new Error('Not saved')); };
    try {
      for (const name of names) {
        const s = tx.objectStore(name), at = where[name];
        if (!PACKED[name]) { for (const [id, o] of stores[name]) { if (o) s.put(o); else s.delete(id); rows.push([name, id, o]); } continue; }
        const packs = new Map(), into = (key, id, o) => { if (!packs.has(key)) packs.set(key, new Map()); packs.get(key).set(id, o); };
        for (const [id, o] of stores[name]) {
          const was = at.get(id), is = o ? PACKED[name](o) : undefined;
          if (was && was !== is) into(was, id, null);
          if (is) into(is, id, o);
          if (was !== is) { moved.push([at, id, was, is]); if (is) at.set(id, is); else at.delete(id); }
        }
        also?.(name, s);
        for (const [key, changes] of packs) {
          const g = s.get(PACK + key);
          g.onsuccess = () => { try {
            const list = g.result ? JSON.parse(g.result.text) : [], out = [];
            for (const o of list) { if (!changes.has(o.id)) out.push(o); else if (changes.get(o.id)) { out.push(changes.get(o.id)); changes.delete(o.id); } }
            for (const o of changes.values()) if (o) out.push(o);
            const row = out.length ? { id: PACK + key, text: JSON.stringify(out) } : null; if (row) s.put(row); else s.delete(PACK + key);
            rows.push([name, PACK + key, row]);
          } catch (e) { why = e; tx.abort(); } };
        }
      }
    } catch (e) { try { tx.abort(); } catch (x) { /* already over */ } undo(); no(e); }
  });
}
// ---------- Photos ----------
// Kept as plain bytes. Safari can't always store them as files, for example in a private window.
export const asBytes = async p => ({ id: p.id, created: p.created, type: p.blob.type || 'image/jpeg', data: await p.blob.arrayBuffer() });
export const asPhoto = p => (p ? { id: p.id, created: p.created, blob: p.blob || new Blob([p.data], { type: p.type }) } : null);          // The first previews kept files
export const photo = async id => asPhoto(await get('photos', id));
// Adds the ones that aren't there yet, a few at a time, so the phone's memory isn't flooded. Returns their ids.
export async function addPhotos(list) {
  const have = new Set(await keys('photos')), todo = list.filter(p => !have.has(p.id));
  for (let i = 0; i < todo.length; i += 6) await putMany('photos', await Promise.all(todo.slice(i, i + 6).map(asBytes)));
  return todo.map(p => p.id);
}

// Swaps the whole log for another one, for restoring a backup. In one step too: if anything goes wrong, the old log stays.
// Photos are added first and the old ones removed in that step. With photos: null they stay as they are.
export async function replace(data) {
  await settled();
  const fresh = data.photos ? await addPhotos(data.photos) : [], stay = new Set((data.photos || []).map(p => p.id)), old = data.photos === null ? [] : (await keys('photos')).filter(id => !stay.has(id));
  try { await swap(data, old); } catch (e) { if (fresh.length) await delMany('photos', fresh).catch(() => {}); throw e; }
  unsaved = null; onTrouble(null); tell(STORES); copy?.all();
}
async function swap(data, photos) {
  if (volatile) { photos.forEach(id => memory.photos.delete(id)); for (const n of STORES) if (n !== 'photos') { memory[n].clear(); for (const o of data[n] || []) memory[n].set(o.id, o); } return; }
  await ready();
  await new Promise((ok, no) => {
    const tx = db.transaction(STORES, 'readwrite', { durability: 'strict' });
    tx.oncomplete = () => ok(); tx.onabort = () => no(tx.error || new Error('Not saved'));
    try {
      for (const n of STORES) {
        const s = tx.objectStore(n), rows = data[n] || []; if (n === 'photos') { for (const id of photos) s.delete(id); continue; }
        s.clear();
        if (!PACKED[n]) { for (const o of rows) s.put(o); continue; }
        const by = new Map(); for (const o of rows) { const k = PACKED[n](o); if (!by.has(k)) by.set(k, []); by.get(k).push(o); }
        for (const [k, l] of by) s.put({ id: PACK + k, text: JSON.stringify(l) });
      }
    } catch (e) { try { tx.abort(); } catch (x) { /* already over */ } no(e); }
  });
}

// ---------- The same app open in two windows ----------
// Whatever one window saves, the other one reads again before you use it, so they never overwrite each other's changes.
let channel = null, onElsewhere = () => {};
export const watchElsewhere = f => { onElsewhere = f; try { channel = new BroadcastChannel('gymtracker'); channel.onmessage = e => onElsewhere(e.data); } catch (e) { channel = null; } };
const tell = names => { try { channel?.postMessage(names); } catch (e) { /* closed */ } };
