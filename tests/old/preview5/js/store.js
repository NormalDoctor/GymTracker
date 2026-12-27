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
  prev: 'plan', goal: 4, bar: 20, plates: [25, 20, 15, 10, 5, 2.5, 1.25], showPl: true,
  features: { suggestions: true, programs: true, musclemap: true, supersets: true, rpe: false, plates: true, orm: true, planner: true, water: true, weight: true },
  meals: [{ id: 'breakfast', name: 'Breakfast' }, { id: 'lunch', name: 'Lunch' }, { id: 'dinner', name: 'Dinner' }, { id: 'snacks', name: 'Snacks' }], glass: 250,
  ready: { workouts: true, programs: true, exercises: true, recipes: true, foods: true },             // Show the ready-made ones?
};
// Marks that don't count as changing a ready-made item.
const MARKS = ['id', 'star', 'orm', 'codes', 'created', 'updated'], ALL_FOODS = [...PRESET_FOODS, ...PRESET_BRANDS];

const maps = Object.fromEntries(['exercises', 'workouts', 'programs', 'sessions', 'foods', 'recipes', 'meals', 'days', 'weights', 'shopping'].map(n => [n, new Map()]));
const TRAINING = ['exercises', 'workouts', 'programs', 'sessions'], FOOD = ['foods', 'recipes', 'meals', 'days'];
const kv = new Map();
const listeners = new Set();
let version = 0, queued = false, cache = {}, history = {}, food = {}, scale = {};

export function changed() {
  version++; cache = {};
  if (queued) return;
  queued = true;
  queueMicrotask(() => { queued = false; listeners.forEach(f => f(version)); });
}
// Re-renders the calling component whenever any data changes.
export function useData() {
  const [, set] = useState(0);
  useEffect(() => { listeners.add(set); return () => listeners.delete(set); }, []);
}
export const memo = (key, make) => (key in cache ? cache[key] : (cache[key] = make()));
// For answers worked out from finished workouts. Kept until a workout or an exercise changes, so typing stays fast.
export const fromHistory = (key, make) => (key in history ? history[key] : (history[key] = make()));
// The same for answers worked out from logged meals.
export const fromMeals = (key, make) => (key in food ? food[key] : (food[key] = make()));
// And for weigh-ins.
export const fromWeights = (key, make) => (key in scale ? scale[key] : (scale[key] = make()));
const forget = name => { if (TRAINING.includes(name)) history = {}; else if (FOOD.includes(name)) food = {}; else if (name === 'weights') scale = {}; };

export async function load() {
  await db.open();
  for (const name of Object.keys(maps)) for (const o of await db.getAll(name)) maps[name].set(o.id, o);
  for (const o of await db.getAll('kv')) kv.set(o.id, o.value);
  changed();
}

// ---------- Settings and single values ----------
export const settings = () => memo('settings', () => { const s = kv.get('settings') || {}; return { ...DEFAULTS, ...s, features: { ...DEFAULTS.features, ...(s.features || {}) }, ready: { ...DEFAULTS.ready, ...(s.ready || {}) } }; });
export const feature = name => settings().features[name];
export function setSetting(patch) { setKV('settings', { ...settings(), ...patch }); }
export const getKV = key => kv.get(key);
export function setKV(key, value) {
  if (value == null) { kv.delete(key); db.del('kv', key).catch(warn); } else { kv.set(key, value); db.put('kv', { id: key, value }).catch(warn); }
  changed();
}

let warned = false;
function warn(e) { if (!warned) { warned = true; console.warn('Could not save', e); } }

// ---------- Records ----------
export function save(name, obj) {
  const o = { ...obj, updated: Date.now(), created: obj.created || Date.now() };
  maps[name].set(o.id, o); db.put(name, o).catch(warn); forget(name); changed();
  return o;
}
// Changes a few fields and leaves the rest alone, for ready-made items too.
export const patch = (name, id, p) => save(name, { ...(maps[name].get(id) || { id }), ...p });
export function remove(name, id) { maps[name].delete(id); db.del(name, id).catch(warn); forget(name); changed(); }
export async function removeMany(name, ids) { ids.forEach(id => maps[name].delete(id)); forget(name); changed(); for (const id of ids) await db.del(name, id).catch(warn); }
export async function saveMany(name, list) { list.forEach(o => maps[name].set(o.id, o)); forget(name); changed(); await db.putMany(name, list).catch(warn); }

// Ready-made items live in the code. Your changes to them are stored under the same id and laid on top.
const merged = (name, presets) => memo(name, () => {
  const out = new Map();
  for (const p of presets) { const o = maps[name].get(p.id); if (!o?.hidden) out.set(p.id, o ? { ...p, ...o, preset: true, edited: Object.keys(o).some(k => !MARKS.includes(k)) } : p); }
  for (const o of maps[name].values()) if (!out.has(o.id) && !o.hidden) out.set(o.id, o);
  return out;
});
export const exercises = () => merged('exercises', PRESET_EXERCISES);
export const workouts = () => merged('workouts', PRESET_WORKOUTS);
export const programs = () => merged('programs', PRESET_PROGRAMS);
export const foods = () => memo('foodList', () => { const m = merged('foods', ALL_FOODS); for (const f of m.values()) if (f.kind) { const k = m.get(f.kind) || ALL_FOODS.find(x => x.id === f.kind) || maps.foods.get(f.kind); if (k && !k.kind) m.set(f.id, ofKind(f, k)); } return m; });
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
export const searchIndex = () => memo('search', () => new Map([...exercises().values()].map(e => [e.id, searchText(e)])));

export const sessions = () => memo('sessions', () => [...maps.sessions.values()].sort((a, b) => b.start - a.start));   // newest first
export const session = id => maps.sessions.get(id);

// ---------- Food log ----------
export const allMeals = () => maps.meals;
export const meal = id => maps.meals.get(id);
export const mealsOn = date => fromMeals('byDate', () => { const by = new Map(); for (const e of maps.meals.values()) { if (!by.has(e.date)) by.set(e.date, []); by.get(e.date).push(e); } for (const l of by.values()) l.sort((a, b) => (a.o ?? a.at) - (b.o ?? b.at)); return by; }).get(date) || [];
export const day = date => maps.days.get(date) || { id: date };
export const weights = () => fromWeights('all', () => [...maps.weights.values()].sort((a, b) => (a.id < b.id ? -1 : 1)));     // One a day, oldest first. The id is the date
export const weightOn = date => maps.weights.get(date);
export const shopping = () => memo('shopping', () => [...maps.shopping.values()].sort((a, b) => a.at - b.at));
export const hasOwnData = () => kv.has('active') || Object.values(maps).some(m => m.size > 0);

// Removes your version of a ready-made item, so the original shows again.
export const restore = (name, id) => remove(name, id);
export function removeOrHide(name, id) { if (isPreset(name, id)) save(name, { id, hidden: true }); else remove(name, id); }
export const hiddenPresets = () => Object.keys(maps).flatMap(n => [...maps[n].values()].filter(o => o.hidden && !o.gone).map(o => [n, o.id]));

// ---------- The workout in progress. Saved after every tap, so a closed app loses nothing. ----------
const flushActive = debounce(() => { const a = kv.get('active'); (a ? db.put('kv', { id: 'active', value: a }) : db.del('kv', 'active')).catch(warn); }, 120);
export const active = () => kv.get('active');
export function setActive(a) { if (a) kv.set('active', a); else kv.delete('active'); flushActive(); changed(); }
export function editActive(fn) { const a = clone(active()); if (!a) return; const r = fn(a); setActive(r || a); }
addEventListener('pagehide', () => flushActive.flush());
document.addEventListener('visibilitychange', () => { if (document.hidden) flushActive.flush(); });

// ---------- Photos ----------
const urls = new Map();
export async function addPhoto(file) {
  const blob = await shrink(file), id = uid('ph');
  await db.put('photos', { id, blob, created: Date.now() });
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
  const p = await db.get('photos', id);
  if (!p) return null;
  const u = URL.createObjectURL(p.blob); urls.set(id, u);
  return u;
}
export function removePhoto(id) { if (urls.has(id)) URL.revokeObjectURL(urls.get(id)); urls.delete(id); db.del('photos', id).catch(warn); }

// ---------- Backup ----------
const toData = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => no(r.error); r.readAsDataURL(blob); });
export function fromData(url) {
  const [head, body] = url.split(','), bin = atob(body), a = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
  return new Blob([a], { type: (head.match(/data:([^;]+)/) || [])[1] || 'image/jpeg' });
}
export async function backup() {
  const out = { app: 'gryf', format: 1, saved: new Date().toISOString(), data: {} };
  for (const s of db.STORES) out.data[s] = s === 'photos' ? await Promise.all((await db.getAll(s)).map(async p => ({ id: p.id, created: p.created, blob: await toData(p.blob) }))) : await db.getAll(s);
  return JSON.stringify(out);
}
export async function restoreBackup(text) {
  const b = JSON.parse(text);
  if (b.app !== 'gryf' || !b.data) throw new Error('This file is not a backup from this app.');
  for (const s of db.STORES) {
    await db.clear(s);
    const rows = (b.data[s] || []).map(r => (s === 'photos' ? { ...r, blob: fromData(r.blob) } : r));
    if (rows.length) await db.putMany(s, rows);
  }
  await reload();
}
export async function wipe(keepSettings = true) {
  const keep = (keepSettings ? ['settings', 'seeded', 'seededFood', 'seededStats'] : []).filter(k => kv.has(k)).map(k => ({ id: k, value: kv.get(k) }));
  for (const s of db.STORES) await db.clear(s);
  if (keep.length) await db.putMany('kv', keep);
  await reload();
}
async function reload() {
  Object.values(maps).forEach(m => m.clear()); kv.clear(); urls.clear();
  for (const name of Object.keys(maps)) for (const o of await db.getAll(name)) maps[name].set(o.id, o);
  for (const o of await db.getAll('kv')) kv.set(o.id, o.value);
  history = {}; food = {}; scale = {}; changed();
}
// Sample data carries sample: true, so it can be cleared without touching your own.
export const hasSample = () => memo('hasSample', () => ['sessions', 'meals', 'weights'].some(n => [...maps[n].values()].some(s => s.sample)));
export async function clearSample() {
  for (const n of Object.keys(maps)) for (const o of [...maps[n].values()]) if (o.sample) { maps[n].delete(o.id); await db.del(n, o.id).catch(warn); }
  for (const k of ['activeProgram', 'targets', 'body', 'weightGoal']) if (kv.get(k)?.sample) { kv.delete(k); await db.del('kv', k).catch(warn); }
  history = {}; food = {}; scale = {}; changed();
}
export const isPersistent = () => db.persistent;
