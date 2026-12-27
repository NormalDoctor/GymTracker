// On-device storage (IndexedDB). If the browser refuses storage, everything still works until the page is closed.
const NAME = 'gryf', VERSION = 1;
export const STORES = ['exercises', 'workouts', 'programs', 'sessions', 'photos', 'foods', 'recipes', 'meals', 'days', 'weights', 'plans', 'shopping', 'kv'];

let db = null;
const memory = Object.fromEntries(STORES.map(s => [s, new Map()]));
export let persistent = false;

const wrap = req => new Promise((ok, no) => { req.onsuccess = () => ok(req.result); req.onerror = () => no(req.error); });

export async function open() {
  try {
    db = await new Promise((ok, no) => {
      const r = indexedDB.open(NAME, VERSION);
      r.onupgradeneeded = () => { for (const s of STORES) if (!r.result.objectStoreNames.contains(s)) r.result.createObjectStore(s, { keyPath: 'id' }); };
      r.onsuccess = () => ok(r.result);
      r.onerror = () => no(r.error);
      r.onblocked = () => no(new Error('blocked'));
      setTimeout(() => no(new Error('timeout')), 4000);
    });
    db.onversionchange = () => { db.close(); db = null; };
    persistent = true;
    navigator.storage?.persist?.().catch(() => {});
  } catch (e) { db = null; persistent = false; }
  return persistent;
}

const store = (name, mode) => db.transaction(name, mode).objectStore(name);

export async function getAll(name) {
  if (!db) return [...memory[name].values()];
  try { return await wrap(store(name, 'readonly').getAll()); } catch (e) { return []; }
}
export async function get(name, id) {
  if (!db) return memory[name].get(id);
  try { return await wrap(store(name, 'readonly').get(id)); } catch (e) { return undefined; }
}
export async function put(name, obj) {
  if (!db) { memory[name].set(obj.id, obj); return; }
  return wrap(store(name, 'readwrite').put(obj));
}
export async function putMany(name, list) {
  if (!db) { list.forEach(o => memory[name].set(o.id, o)); return; }
  return new Promise((ok, no) => {
    const tx = db.transaction(name, 'readwrite'), s = tx.objectStore(name);
    list.forEach(o => s.put(o));
    tx.oncomplete = ok; tx.onerror = () => no(tx.error); tx.onabort = () => no(tx.error);
  });
}
export async function del(name, id) {
  if (!db) { memory[name].delete(id); return; }
  return wrap(store(name, 'readwrite').delete(id));
}
export async function clear(name) {
  if (!db) { memory[name].clear(); return; }
  return wrap(store(name, 'readwrite').clear());
}
