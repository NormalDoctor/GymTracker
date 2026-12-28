// The app's data in memory, saved to the device on every change.
import * as db from './db.js';
import { useEffect, useState } from './vendor/preact-htm.js';
import { clone, debounce, uid } from './lib/util.js';
import { PRESET_EXERCISES, searchText } from './data/exercises.js';
import { PRESET_WORKOUTS, PRESET_PROGRAMS } from './data/workouts.js';
import { PRESET_FOODS } from './data/foods.js';
import { PRESET_BRANDS } from './data/brands.js';
import { PRESET_RECIPES } from './data/recipes.js';

export const DEFAULTS = {
  unit: 'kg', theme: 'system', rest: 120, autoRest: true, sound: true, vibrate: true, awake: true,
  remindBackup: true,
  // Only used by the Android app
  alarm: true, alarmLong: false, overLock: false, autoBackup: { every: 7, photos: true },
  remind: { train: { on: false, at: 1080, days: [0, 2, 4], plan: true }, weigh: { on: false, at: 420, days: [0, 1, 2, 3, 4, 5, 6] }, food: { on: false, at: 1230, days: [0, 1, 2, 3, 4, 5, 6] }, supps: { on: false, at: 1200, days: [0, 1, 2, 3, 4, 5, 6] } },
  prev: 'plan', goal: 4, bar: 20, plates: [25, 20, 15, 10, 5, 2.5, 1.25], showPl: true,
  features: { suggestions: true, reach: true, programs: true, similar: true, machine: true, rpe: false, planner: true, prices: true, water: true, supps: true, weight: true, bodybar: false, recap: true },
  meals: [{ id: 'breakfast', name: 'Breakfast' }, { id: 'lunch', name: 'Lunch' }, { id: 'dinner', name: 'Dinner' }, { id: 'snacks', name: 'Snacks' }], glass: 250,
  ready: { workouts: true, programs: true, exercises: true, recipes: true, foods: true },             // Show the ready-made ones?
};
// Marks that don't count as changing a ready-made item.
const MARKS = ['id', 'star', 'orm', 'codes', 'created', 'updated'], ALL_FOODS = [...PRESET_FOODS, ...PRESET_BRANDS];

const maps = Object.fromEntries(['exercises', 'workouts', 'programs', 'sessions', 'foods', 'recipes', 'meals', 'days', 'weights', 'shopping'].map(n => [n, new Map()]));
const ALL = Object.keys(maps);
const kv = new Map();
const listeners = new Set();
let version = 0, queued = false;

// ---------- Answers worked out from the data are kept until something they depend on changes ----------
// Every store has a counter that goes up with each change. An answer is still good while the counters it depends on add up to the same.
const rev = Object.fromEntries([...ALL, 'kv', 'settings', 'gyms'].map(n => [n, 0])), kept = new Map();
export function keep(key, on, make, at = 0) {
  for (const n of on) at += rev[n];
  const x = kept.get(key); if (x && x.at === at) return x.value;
  const value = make(); if (kept.size > 30000) kept.clear();
  kept.set(key, { at, value }); return value;
}
export const fromHistory = (key, make) => keep('h:' + key, ['sessions', 'exercises', 'gyms'], make); // From finished workouts, and where they were
export const fromMeals = (key, make) => keep('m:' + key, ['meals', 'days', 'foods', 'recipes'], make); // From logged meals
// From what is logged on one day. Changing today leaves the answers for all other days alone.
export const fromDay = (date, key, make) => keep(`${key}:${date}`, ['foods', 'recipes'], make, dayRev.get(date) || 0);
export const fromFoods = (key, make) => keep('f:' + key, ['foods', 'recipes'], make);                // From foods and recipes alone
export const fromWeights = (key, make) => keep('w:' + key, ['weights'], make);                       // From weigh-ins

// Say which stores changed. With none, only the screen is drawn again.
export function changed(...names) {
  version++; for (const n of names) rev[n]++;
  if (queued) return;
  queued = true;
  queueMicrotask(() => { queued = false; listeners.forEach(f => f(version)); });
}
export const follow = f => { listeners.add(f); return () => listeners.delete(f); };
// Re-renders the calling component whenever any data changes.
export function useData() {
  const [, set] = useState(0);
  useEffect(() => { listeners.add(set); return () => listeners.delete(set); }, []);
}

// ---------- Which foods were logged on which day, and when each was last used. Kept up to date with every change. ----------
const byDay = new Map(), dayRev = new Map(), touch = date => dayRev.set(date, (dayRev.get(date) || 0) + 1); let lastOf = null;
function place(old, now) {
  if (old) touch(old.date); if (now) touch(now.date);
  if (old) { const d = byDay.get(old.date); d?.delete(old.id); if (d && !d.size) byDay.delete(old.date); }
  if (now) { if (!byDay.has(now.date)) byDay.set(now.date, new Map()); byDay.get(now.date).set(now.id, now); }
  if (!lastOf) return;
  const was = old && lastOf.get(old.f || old.r), id = now && (now.f || now.r);
  if (was?.id === old?.id && was) { lastOf = null; return; }                          // Worked out again when it's needed
  if (id && now.q != null && !(lastOf.get(id)?.at > now.at)) lastOf.set(id, now);
}
export const lastUse = () => { if (!lastOf) { lastOf = new Map(); for (const e of maps.meals.values()) { const id = e.f || e.r; if (id && e.q != null && !(lastOf.get(id)?.at >= e.at)) lastOf.set(id, e); } } return lastOf; };
export const loggedDays = () => byDay;                                              // Date to its entries, as a map by id
function set(name, o) { if (name === 'meals') place(maps.meals.get(o.id), o); else if (name === 'days') touch(o.id); maps[name].set(o.id, o); }
function unset(name, id) { if (name === 'meals') place(maps.meals.get(id)); else if (name === 'days') touch(id); maps[name].delete(id); }

// ---------- Loading ----------
// An update may need to store something in a new way. Then SCHEMA goes up by one, and STEPS gets a function that turns the old
// form into the new one. It runs once, at the first start after the update, after a safety copy was made. A step has to work
// without waiting for anything: that way all it changes is saved in one go, together with the new number.
export const SCHEMA = 1;
const STEPS = {};
export async function load(beforeStep) {
  await db.open();
  db.watchTrouble(e => { const was = trouble; trouble = e ? { full: e.name === 'QuotaExceededError' } : null; if (was || trouble) changed(); });
  await reload();
  const have = kv.get('schema') || 1;
  if (have > SCHEMA) throw Object.assign(new Error('Your log was saved by a newer version of GymTracker.'), { code: 'newer' });
  if (have < SCHEMA && hasOwnData()) await beforeStep?.();
  bringUp();
  // The same app open in a second window: read again what the other one saved, at the latest when this one is looked at.
  let stale = false; const again = () => { if (stale && !document.hidden && !trouble) { stale = false; reload(); } };
  db.watchElsewhere(() => { stale = true; again(); }); document.addEventListener('visibilitychange', again);
}
function bringUp() {
  const have = kv.get('schema') || (hasOwnData() ? 1 : SCHEMA);
  for (let v = have + 1; v <= SCHEMA; v++) STEPS[v]?.();
  if (kv.get('schema') !== SCHEMA) setKV('schema', SCHEMA);
}
export async function reload() {
  flush(); await db.settled();                                      // What this window still has to save comes first
  const data = await db.readAll([...ALL, 'kv']);
  Object.values(maps).forEach(m => m.clear()); byDay.clear(); lastOf = null; kv.clear(); kept.clear();
  for (const n of ALL) for (const o of data[n]) maps[n].set(o.id, o);
  for (const e of maps.meals.values()) { let d = byDay.get(e.date); if (!d) byDay.set(e.date, d = new Map()); d.set(e.id, e); }
  for (const o of data.kv) kv.set(o.id, o.value);
  changed(...ALL, 'kv', 'settings', 'gyms');
}

// ---------- Settings and single values ----------
// The reminder for supplements started with 8 in the morning up to 1.0.1. Whoever never switched it on gets the evening instead.
const evening = r => (r.supps.at === 480 && !r.supps.on && !r.supps.own ? { ...r, supps: { ...r.supps, at: DEFAULTS.remind.supps.at } } : r);
export const settings = () => keep('settings', ['settings'], () => { const s = kv.get('settings') || {}; return { ...DEFAULTS, ...s, features: { ...DEFAULTS.features, ...(s.features || {}) }, ready: { ...DEFAULTS.ready, ...(s.ready || {}) }, remind: evening({ ...DEFAULTS.remind, ...(s.remind || {}) }) }; });
export const feature = name => settings().features[name];
export function setSetting(patch) { setKV('settings', { ...settings(), ...patch }); }
export const getKV = key => kv.get(key);
const places = g => JSON.stringify([g?.list, g?.groups]);           // Which gym you are in right now changes nothing about your history
export function setKV(key, value) {
  const moved = key === 'gyms' && places(kv.get(key)) !== places(value);
  if (value == null) { kv.delete(key); db.del('kv', key).catch(quiet); } else { kv.set(key, value); db.put('kv', { id: key, value }).catch(quiet); }
  changed('kv', ...(key === 'settings' ? ['settings'] : moved ? ['gyms'] : []));
}

// Set while your last changes could not be saved. The app shows it on every screen, with a button to try again.
let trouble = null;
export const saveTrouble = () => trouble;
export const trySaving = () => db.retry().then(() => true, () => false);
const quiet = () => {};

// ---------- Records ----------
export function save(name, obj) {
  const o = { ...obj, updated: Date.now(), created: obj.created || Date.now() };
  set(name, o); db.put(name, o).catch(quiet); changed(name);
  return o;
}
// Changes a few fields and leaves the rest alone, for ready-made items too.
export const patch = (name, id, p) => save(name, { ...(maps[name].get(id) || { id }), ...p });
export function remove(name, id) { unset(name, id); db.del(name, id).catch(quiet); changed(name); }
export async function removeMany(name, ids) { ids.forEach(id => unset(name, id)); changed(name); await db.delMany(name, ids).catch(quiet); }
export async function saveMany(name, list) { list.forEach(o => set(name, o)); changed(name); await db.putMany(name, list).catch(quiet); }

// Ready-made items live in the code. Your changes to them are stored under the same id and laid on top.
const merged = (name, presets) => keep('all ' + name, [name], () => {
  const out = new Map();
  for (const p of presets) { const o = maps[name].get(p.id); if (!o?.hidden) out.set(p.id, o ? { ...p, ...o, preset: true, edited: Object.keys(o).some(k => !MARKS.includes(k)) } : p); }
  for (const o of maps[name].values()) if (!out.has(o.id) && !o.hidden) out.set(o.id, o);
  return out;
});
export const exercises = () => merged('exercises', PRESET_EXERCISES);
export const workouts = () => merged('workouts', PRESET_WORKOUTS);
export const programs = () => merged('programs', PRESET_PROGRAMS);
export const foods = () => keep('foods', ['foods'], () => { const m = merged('foods', ALL_FOODS); for (const f of m.values()) if (f.kind) { const k = m.get(f.kind) || ALL_FOODS.find(x => x.id === f.kind) || maps.foods.get(f.kind); if (k && !k.kind) m.set(f.id, ofKind(f, k)); } return m; });
// A brand product knows what kind of food it is. What its label doesn't list is filled in from there, adjusted to its own fat
// and carbs, and "est" says which values those are. "raw" is what the label says.
const WITH_FAT = ['sat', 'mono', 'poly', 'ala', 'epa', 'la', 'chol', 'va', 'vd', 've', 'vk'], WITH_CARBS = ['sug', 'sta'];
function ofKind(f, k) {
  const own = f.n || {}, n = { ...own }, a = k.n || {}, est = [], ratio = x => (own[x] != null && a[x] > 0.5 ? Math.min(3, own[x] / a[x]) : 1), fat = ratio('f'), carbs = ratio('c');
  if (f.u !== 'pc') for (const x of Object.keys(a)) if (n[x] == null) { n[x] = x === 'wat' ? Math.max(0, Math.min(a.wat, 100 - (n.p || 0) - (n.c || 0) - (n.f || 0) - (n.fib || 0))) : a[x] * (WITH_FAT.includes(x) ? fat : WITH_CARBS.includes(x) ? carbs : 1); est.push(x); }
  return { ...f, n, raw: own, est, cat: f.cat || k.cat, kindName: k.name, alt: [f.alt, k.name, k.pl, k.alt].filter(Boolean).join(' ') };
}
export const recipes = () => merged('recipes', PRESET_RECIPES);
// "Yours" is what you made, plus ready-made items you changed. The rest can be hidden in Settings.
export const isMine = o => !o.preset || o.edited;
export const showReady = kind => settings().ready[kind];
export const setReady = (kind, on) => setSetting({ ready: { ...settings().ready, [kind]: on } });
export const visible = (kind, map) => [...map.values()].filter(o => isMine(o) || o.star || showReady(kind));
export const exercise = id => exercises().get(id);
export const workout = id => workouts().get(id);
export const program = id => programs().get(id);
// A food you deleted keeps its record, marked as gone, so meals logged with it still add up.
export const foodById = id => foods().get(id) || (h => (h?.gone ? h : h?.hidden ? ALL_FOODS.find(f => f.id === id) : null))(maps.foods.get(id));
export const recipe = id => recipes().get(id);
export const isPreset = (name, id) => ({ exercises: PRESET_EXERCISES, workouts: PRESET_WORKOUTS, programs: PRESET_PROGRAMS, foods: ALL_FOODS, recipes: PRESET_RECIPES }[name] || []).some(p => p.id === id);
export const searchIndex = () => keep('search', ['exercises'], () => new Map([...exercises().values()].map(e => [e.id, searchText(e)])));

export const sessions = () => keep('sessions', ['sessions'], () => [...maps.sessions.values()].sort((a, b) => b.start - a.start));   // newest first
export const session = id => maps.sessions.get(id);

// ---------- Food log ----------
export const allMeals = () => maps.meals;
export const meal = id => maps.meals.get(id);
export const mealsOn = date => fromDay(date, 'on', () => [...(byDay.get(date)?.values() || [])].sort((a, b) => (a.o ?? a.at) - (b.o ?? b.at)));
export const day = date => maps.days.get(date) || { id: date };
export const weights = () => fromWeights('all', () => [...maps.weights.values()].sort((a, b) => (a.id < b.id ? -1 : 1)));     // One a day, oldest first. The id is the date
export const weightOn = date => maps.weights.get(date);
export const shopping = () => keep('shopping', ['shopping'], () => [...maps.shopping.values()].sort((a, b) => a.at - b.at));
export const hasOwnData = () => kv.has('active') || kv.has('myWeek') || Object.values(maps).some(m => m.size > 0);
export const rows = name => [...maps[name].values()], raw = (name, id) => maps[name].get(id);                 // The records as they are saved
// When you logged something of your own for the first time.
export const firstOwn = () => keep('firstOwn', ['sessions', 'meals', 'weights'], () => { let a = Infinity; for (const n of ['sessions', 'meals', 'weights']) for (const o of maps[n].values()) if (!o.sample && !o.plan && o.created < a) a = o.created; return a < Infinity ? a : null; });

// Removes your version of a ready-made item, so the original shows again.
export const restore = (name, id) => remove(name, id);
export function removeOrHide(name, id) { if (isPreset(name, id)) save(name, { id, hidden: true }); else remove(name, id); }
export const hiddenPresets = () => Object.keys(maps).flatMap(n => [...maps[n].values()].filter(o => o.hidden && !o.gone).map(o => [n, o.id]));

// ---------- The workout in progress. Saved after every tap, so a closed app loses nothing. ----------
const flushActive = debounce(() => { const a = kv.get('active'); (a ? db.put('kv', { id: 'active', value: a }) : db.del('kv', 'active')).catch(quiet); }, 120);
export const active = () => kv.get('active');
export function setActive(a) { if (a) kv.set('active', a); else kv.delete('active'); flushActive(); changed('kv'); }
export function editActive(fn) { const a = clone(active()); if (!a) return; const r = fn(a); setActive(r || a); }
export const flush = () => flushActive.flush();
addEventListener('pagehide', flush);
document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });

// ---------- Photos ----------
const urls = new Map();
export async function addPhoto(file) {
  const blob = await shrink(file), id = uid('ph');
  await db.addPhotos([{ id, blob, created: Date.now() }]);
  return id;
}
async function shrink(file, max = 1280) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('not an image')); i.src = url; });
    const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return await new Promise((ok, no) => c.toBlob(b => (b ? ok(b) : no(new Error('empty'))), 'image/jpeg', 0.84));
  } finally { URL.revokeObjectURL(url); }
}
export async function photoUrl(id) {
  if (urls.has(id)) return urls.get(id);
  const p = await db.photo(id).catch(() => null);
  if (!p) return null;
  const u = URL.createObjectURL(p.blob); urls.set(id, u);
  return u;
}
export function removePhoto(id) { if (urls.has(id)) URL.revokeObjectURL(urls.get(id)); urls.delete(id); db.del('photos', id).catch(quiet); }

export function fromData(url) {
  const [head, body] = url.split(','), bin = atob(body), a = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
  return new Blob([a], { type: (head.match(/data:([^;]+)/) || [])[1] || 'image/jpeg' });
}

// ---------- Starting over ----------
const forgetPhotos = () => { urls.forEach(u => URL.revokeObjectURL(u)); urls.clear(); };
export async function replaceAll(data) { flush(); await db.replace(data); forgetPhotos(); await reload(); bringUp(); }          // An older backup is brought up to date
export async function wipe(keepSettings = true) {
  flush();
  await replaceAll({ kv: [...(keepSettings ? ['settings', 'setup', 'seeded', 'seededFood', 'seededStats'] : [])].filter(k => kv.has(k)).map(k => ({ id: k, value: kv.get(k) })) });
}
// Sample data carries sample: true, so it can be cleared without touching your own.
export const hasSample = () => keep('hasSample', ['sessions', 'meals', 'weights'], () => ['sessions', 'meals', 'weights'].some(n => [...maps[n].values()].some(s => s.sample)));
export async function clearSample() {
  for (const n of ALL) { const ids = [...maps[n].values()].filter(o => o.sample).map(o => o.id); if (ids.length) removeMany(n, ids); }
  for (const k of ['activeProgram', 'targets', 'body', 'weightGoal']) if (kv.get(k)?.sample) setKV(k, null);
  await db.settled();
}
export const isPersistent = () => db.persistent;
