// Sharing workouts, programs, exercises, recipes and foods as a small JSON file or text, with no server in between.
import * as S from './store.js';
import * as db from './db.js';
import * as F from './lib/food.js';
import { clone, plural, uid } from './lib/util.js';
import { EQUIPMENT, MUSCLES, TYPES } from './data/exercises.js';
import { CATS, NUTRIENT_LIST } from './data/nutrients.js';
import { cleanCode } from './lib/codes.js';
import { TAGS } from './data/recipes.js';

const strip = ({ created, updated, sample, star, orm, preset, edited, custom, draft, ...o }) => clone(o);
// A food as it was entered, without the values the app fills in.
const bareFood = f => { const { raw, est, kindName, alt, ...o } = f; return { ...strip(o), n: { ...(raw || f.n) } }; };
const ownFoods = ids => [...new Set(ids)].map(S.foodById).filter(f => f && S.isMine(f));
const ownExercises = ids => [...new Set(ids)].map(S.exercise).filter(e => e && S.isMine(e));
const slug = s => (s || 'shared').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l').replace(/Ł/g, 'L').replace(/[^\w ]+/g, ' ').trim().replace(/\s+/g, '-').toLowerCase().slice(0, 50) || 'shared';

// Collects one item with everything the other person needs: your own exercises, and the workouts inside a program.
export function pack(kind, id) {
  const out = { app: 'gryf', kind: 'share', format: 1, name: '', workouts: [], programs: [], exercises: [], recipes: [], foods: [] };
  if (kind === 'workouts') { const w = S.workout(id); out.name = w.name; out.workouts.push(strip(w)); }
  if (kind === 'programs') { const p = S.program(id); out.name = p.name; out.programs.push(strip(p)); out.workouts = [...new Set(p.pattern.flat().map(d => d.w))].map(S.workout).filter(Boolean).map(strip); }
  if (kind === 'exercises') { const e = S.exercise(id); out.name = e.name; out.exercises.push(strip(e)); }
  if (kind === 'recipes') { const r = S.recipe(id); out.name = r.name; out.recipes.push({ ...strip(r), items: r.items.map(i => (i.f ? { ...i, name: S.foodById(i.f)?.name } : i)) }); out.foods = ownFoods(r.items.map(i => i.f)).map(bareFood); }
  // The kind of food a product belongs to, if you made that too.
  for (const f of [...out.foods]) if (f.kind && !out.foods.some(x => x.id === f.kind)) out.foods.push(...ownFoods([f.kind]).map(bareFood));
  if (kind === 'foods') { const f = S.foodById(id); out.name = F.label(f); out.foods.push(bareFood(f)); }
  out.exercises.push(...ownExercises(out.workouts.flatMap(w => w.items.map(i => i.ex))).filter(e => !out.exercises.some(x => x.id === e.id)).map(strip));
  return out;
}
const pictured = p => [...p.exercises, ...p.recipes, ...p.foods];
export const photoCount = p => pictured(p).reduce((n, e) => n + (e.photos?.length || 0), 0);
const toData = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => no(r.error); r.readAsDataURL(blob); });
export async function toText(p, photos) {
  p = clone(p); p.photos = {};
  for (const e of pictured(p)) { if (!photos) { delete e.photos; continue; } for (const id of e.photos || []) { const f = await db.get('photos', id); if (f) p.photos[id] = await toData(f.blob); } }
  return JSON.stringify(p);
}
export const fileName = p => `gryf-${slug(p.name)}.json`;

// ---------- Reading what someone sent. Nothing in it is trusted: every field is checked and cut to size. ----------
const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : ''), num = (v, a, b) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : null), arr = v => (Array.isArray(v) ? v : []);
const cleanSet = s => ({ id: uid('s'), k: ['work', 'warm', 'drop', 'fail'].includes(s?.k) ? s.k : 'work', min: num(s?.min, 1, 1000), max: num(s?.max, 1, 1000), t: num(s?.t, 1, 86400), w: num(s?.w, 0, 2000), d: num(s?.d, 1, 1e6) });
export function read(text) {
  let p; try { p = JSON.parse(text); } catch (e) { throw new Error("This isn't something shared from this app. Paste the whole text, or pick the file you were sent."); }
  if (p?.app === 'gryf' && p.data) throw new Error('This is a full backup. Restore it in Settings, under “Your data”.');
  if (p?.app !== 'gryf' || p.kind !== 'share') throw new Error("This file wasn't shared from this app.");
  const pics = o => arr(o?.photos).slice(0, 12).filter(x => typeof p.photos?.[x] === 'string' && /^data:image\/(jpeg|png|webp);base64,/.test(p.photos[x])), web = v => (/^https?:\/\//.test(v || '') ? str(v, 500) : ''), color = (c, or) => (['red', 'blue', 'yellow', 'green', 'steel', 'black'].includes(c) ? c : or);
  const exercises = arr(p.exercises).slice(0, 300).map(e => ({ old: str(e?.id, 60), id: str(e?.id, 60), name: str(e?.name, 120).trim() || 'Exercise', pl: str(e?.pl, 120), type: TYPES[e?.type] ? e.type : 'wr', eq: EQUIPMENT[e?.eq] ? e.eq : null, main: arr(e?.main).filter(m => MUSCLES[m]), help: arr(e?.help).filter(m => MUSCLES[m]), steps: arr(e?.steps).slice(0, 30).map(x => str(x, 600)).filter(Boolean), cue: str(e?.cue, 300), notes: str(e?.notes, 3000), link: web(e?.link), photos: pics(e), step: num(e?.step, 0.25, 50), bar: num(e?.bar, 0, 60), img: /^[a-z0-9-]{1,60}$/.test(e?.img || '') ? e.img : null }));
  const workouts = arr(p.workouts).slice(0, 60).map(w => ({ old: str(w?.id, 60), name: str(w?.name, 120).trim() || 'Shared workout', color: color(w?.color, 'blue'), note: str(w?.note, 1000), items: arr(w?.items).slice(0, 60).map(i => ({ id: uid('i'), ex: str(i?.ex, 60), rest: num(i?.rest, 0, 1800) ?? 120, group: str(i?.group, 4) || null, note: str(i?.note, 1000), sets: arr(i?.sets).slice(0, 30).map(cleanSet) })).filter(i => i.sets.length) }));
  const programs = arr(p.programs).slice(0, 20).map(g => ({ name: str(g?.name, 120).trim() || 'Shared program', note: str(g?.note, 1000), weeks: num(g?.weeks, 1, 52) ?? 6, deload: arr(g?.deload).filter(n => Number.isInteger(n) && n > 0 && n <= 52), pattern: arr(g?.pattern).slice(0, 8).map(wk => arr(wk).slice(0, 7).map(d => ({ day: num(d?.day, 0, 6) ?? 0, w: str(d?.w, 60) }))) })).filter(g => g.pattern.length);
  const foods = arr(p.foods).slice(0, 300).map(f => ({ old: str(f?.id, 60), name: str(f?.name, 120).trim() || 'Food', pl: str(f?.pl, 120), brand: str(f?.brand, 80), cat: CATS[f?.cat] ? f.cat : 'other', u: ['g', 'ml', 'pc'].includes(f?.u) ? f.u : 'g', por: arr(f?.por).slice(0, 20).filter(x => x?.[1] > 0).map(x => [str(x[0], 40).trim(), num(x[1], 0.001, 20000)]).filter(x => x[0] && x[1]), n: Object.fromEntries(NUTRIENT_LIST.map(x => [x.id, num(f?.n?.[x.id], 0, 1e6)]).filter(x => x[1] != null)), kind: str(f?.kind, 60) || null, codes: [...new Set(arr(f?.codes).slice(0, 30).map(c => cleanCode(typeof c === 'string' ? c : '')).filter(Boolean))], notes: str(f?.notes, 3000), photos: pics(f) }));
  const recipes = arr(p.recipes).slice(0, 60).map(r => ({ name: str(r?.name, 120).trim() || 'Shared recipe', pl: str(r?.pl, 120), color: color(r?.color, 'green'), serves: num(r?.serves, 1, 100) ?? 1, time: num(r?.time, 0, 10000) ?? 0, tags: arr(r?.tags).filter(t => TAGS[t]), items: arr(r?.items).slice(0, 100).map(i => (i?.f ? { f: str(i.f, 60), q: num(i.q, 0, 1e5) ?? 0, u: str(i.u, 40) || 'g', note: str(i.note, 200), name: str(i.name, 120) } : { text: str(i?.text, 200).trim() })).filter(i => i.f || i.text), steps: arr(r?.steps).slice(0, 60).map(x => str(x, 1000)).filter(Boolean), notes: str(r?.notes, 3000), link: web(r?.link), photos: pics(r), cooked: num(r?.cooked, 1, 1e5) }));
  if (!exercises.length && !workouts.length && !programs.length && !recipes.length && !foods.length) throw new Error('There is nothing in this file to add.');
  return { name: str(p.name, 120), exercises, workouts, programs, recipes, foods, photos: p.photos || {} };
}
// Which of the shared exercises do you already have, by name and type? Those are reused.
export const known = e => (S.exercise(e.old) && S.exercise(e.old).name === e.name ? S.exercise(e.old) : [...S.exercises().values()].find(x => x.name.toLowerCase() === e.name.toLowerCase() && x.type === e.type));
// A food counts as the same when its name, brand and main values match.
const near = (a, b) => ['kcal', 'p', 'c', 'f'].every(k => Math.abs((a?.[k] || 0) - (b?.[k] || 0)) <= Math.max(k === 'kcal' ? 3 : 0.5, (b?.[k] || 0) * 0.05));
const sameFood = (f, x) => x && x.name.toLowerCase() === f.name.toLowerCase() && (x.brand || '').toLowerCase() === f.brand.toLowerCase() && (x.u || 'g') === f.u && near(f.n, x.raw || x.n);
export const knownFood = f => (sameFood(f, S.foods().get(f.old)) ? S.foods().get(f.old) : [...S.foods().values()].find(x => sameFood(f, x)));
const newFoods = p => p.foods.filter(f => !knownFood(f));
export const news = p => [...p.exercises.filter(e => !known(e)), ...newFoods(p)].map(x => x.name);
export const summary = p => [p.programs.length && plural(p.programs.length, 'program'), p.workouts.length && plural(p.workouts.length, 'workout'), p.exercises.filter(e => !known(e)).length && plural(p.exercises.filter(e => !known(e)).length, 'new exercise'), p.recipes.length && plural(p.recipes.length, 'recipe'), newFoods(p).length && plural(newFoods(p).length, 'new food')].filter(Boolean).join(', ');

export async function add(p) {
  const ex = {}, wk = {}, fd = {}, out = {}, photos = async list => { const ids = []; for (const x of list) { try { ids.push(await S.addPhoto(S.fromData(p.photos[x]))); } catch (err) { /* skip a broken picture */ } } return ids; };
  for (const e of p.exercises) {
    const have = known(e); if (have) { ex[e.old] = have.id; continue; }
    const { old, ...rest } = e;
    ex[old] = S.save('exercises', { ...rest, id: uid('e'), photos: await photos(e.photos), custom: true }).id; out.exercise = ex[old];
  }
  for (const w of p.workouts) { const { old, ...rest } = w; wk[old] = S.save('workouts', { ...rest, id: uid('w'), items: rest.items.map(i => ({ ...i, ex: ex[i.ex] || i.ex })).filter(i => S.exercise(i.ex)) }).id; out.workout = wk[old]; }
  // Kinds of food first, so products can point to them. A barcode that already belongs to a food of yours stays there.
  for (const f of [...p.foods].sort((a, b) => (a.kind ? 1 : 0) - (b.kind ? 1 : 0))) {
    const have = knownFood(f), { old, kind, codes, ...rest } = f, free = codes.filter(c => !F.byCode(c)), k = fd[kind] || (S.foods().has(kind) ? kind : null);
    fd[old] = have ? have.id : S.save('foods', { ...rest, ...(k ? { kind: k } : {}), codes: free, id: uid('f'), photos: await photos(f.photos), custom: true }).id;
    if (have && free.length) S.patch('foods', have.id, { codes: [...(have.codes || []), ...free] });
    if (!out.food || !kind || p.foods[0] === f) out.food = fd[old];
  }
  // An ingredient this app doesn't know stays in the recipe as text.
  for (const r of p.recipes) out.recipe = S.save('recipes', { ...r, id: uid('r'), photos: await photos(r.photos), custom: true, items: r.items.map(i => { if (!i.f) return { id: uid('i'), ...i }; const f = S.foodById(fd[i.f] || i.f), { name, ...x } = i; return f && F.units(f).some(u => u[0] === i.u) ? { ...x, id: uid('i'), f: f.id } : { id: uid('i'), text: [F.amount(i.q, i.u), name || 'unknown food'].join(' ') }; }) }).id;
  for (const g of p.programs) out.program = S.save('programs', { ...g, id: uid('p'), pattern: g.pattern.map(w => w.map(d => ({ ...d, w: wk[d.w] || d.w })).filter(d => S.workout(d.w))) }).id;
  return out;
}
