// Export and import: any mix of workouts, programs, exercises, recipes, foods, meal plans, the shopping list and your logs in one
// small file or text. There is no server in between. What comes in is checked field by field, because it can come from anyone.
import * as S from './store.js';
import * as db from './db.js';
import * as F from './lib/food.js';
import * as T from './lib/train.js';
import * as G from './lib/gyms.js';
import * as B from './backup.js';
import { big, clone, fmtFull, fromYmd, gap, plural, plus, uid, ymd } from './lib/util.js';
import { isPlate } from './lib/plates.js';
import { EQUIPMENT, MUSCLES, TYPES } from './data/exercises.js';
import { CATS, NUTRIENT_LIST } from './data/nutrients.js';
import { cleanCode } from './lib/codes.js';
import { TAGS } from './data/recipes.js';
import { convert, isPlain, objects } from './lib/plain.js';
import { VERSION } from './version.js';
import { fromCode, isCode } from './code.js';
import { sameName } from './doubles.js';

// ---------- Collecting ----------
const strip = ({ created, updated, sample, star, orm, preset, edited, custom, draft, imp, set, shop, about, ...o }) => clone(o);
// A food as it was entered, without the values the app fills in.
const bareFood = f => { const { raw, est, kindName, alt, ...o } = f; return { ...strip(o), n: { ...(raw || f.n) } }; };
const slug = s => (s || 'shared').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l').replace(/Ł/g, 'L').replace(/[^\w ]+/g, ' ').trim().replace(/\s+/g, '-').toLowerCase().slice(0, 50) || 'shared';
const uniq = l => [...new Set(l)].filter(Boolean), within = (d, r) => r && d >= r.from && d <= r.to;
const mine = (l, of) => uniq(l).map(of).filter(o => o && S.isMine(o));
const LISTS = ['workouts', 'programs', 'exercises', 'recipes', 'foods', 'shopping', 'sessions', 'meals', 'days', 'weights'];
// pick: ids for workouts, programs, exercises, recipes and foods. A span of days for plan, sessions, meals and weights. shopping: true.
// Everything they need comes along: your own exercises, the workouts in a program, your own recipes and foods.
// The foods something logged needs: itself, or what went into the batch it came from
const inEntry = e => (e.f ? [e.f] : (e.mix?.items || []).map(i => i[0]));
export function collect(pick, name = '') {
  const out = { app: B.MARK, kind: 'share', format: 2, version: VERSION, name, plan: null, ...Object.fromEntries(LISTS.map(k => [k, []])) }, by = (k, of) => uniq(pick[k] || []).map(of).filter(Boolean);
  const my = pick.week ? T.myWeek() : null, week = my && { two: my.two, weeks: my.weeks.slice(0, my.two ? 2 : 1).map(l => l.filter(d => S.workout(d.w)).map(({ day, w, opt }) => ({ day, w, ...(opt ? { opt } : {}) }))) };
  const programs = by('programs', S.program), workouts = uniq([...(pick.workouts || []), ...(week?.weeks.flat().map(d => d.w) || []), ...programs.flatMap(p => p.pattern.flat().map(d => d.w))]).map(S.workout).filter(Boolean);
  const sessions = pick.sessions ? S.sessions().filter(s => within(ymd(s.start), pick.sessions)) : [], days = r => [...S.loggedDays().keys()].filter(d => within(d, r)).sort();
  const eaten = pick.meals ? days(pick.meals).flatMap(d => S.mealsOn(d).filter(e => !e.plan)) : [], planned = pick.plan ? days(pick.plan).flatMap(d => S.mealsOn(d)) : [];
  const picked = by('exercises', S.exercise), exercises = uniq([...picked, ...mine([...workouts, ...sessions].flatMap(w => w.items.map(i => i.ex)), S.exercise)]);
  const recipes = uniq([...by('recipes', S.recipe), ...mine([...planned, ...eaten].map(e => e.r), S.recipe)]), shopping = pick.shopping ? S.shopping().filter(x => !x.done) : [];
  const foods = uniq([...by('foods', S.foodById), ...mine([...recipes.flatMap(r => r.items.map(i => i.f)), ...[...planned, ...eaten].flatMap(inEntry), ...shopping.map(x => x.f)], S.foodById)]);
  for (const f of [...foods]) if (f.kind) for (const k of mine([f.kind], S.foodById)) if (!foods.includes(k)) foods.push(k);                                // The kind of food a product belongs to, if you made that too
  if (week?.weeks.flat().length) out.week = week;
  Object.assign(out, { programs: programs.map(strip), workouts: workouts.map(strip), exercises: exercises.map(strip), foods: foods.map(bareFood), shopping: shopping.map(strip),
    recipes: recipes.map(r => ({ ...strip(r), items: r.items.map(i => (i.f ? { ...i, name: S.foodById(i.f)?.name } : i)) })),
    sessions: atGyms(sessions.map(({ created, updated, sample, ref, imp, ...s }) => s), G.all()), meals: eaten.map(({ created, updated, sample, imp, ...e }) => e), days: pick.meals ? S.rows('days').filter(d => within(d.id, pick.meals)).map(({ created, updated, sample, ...d }) => d) : [], weights: pick.weights ? S.weights().filter(w => within(w.id, pick.weights)).map(({ created, updated, sample, ...w }) => w) : [] });
  // A plan is kept as day 1, day 2 and so on. The other person chooses when it starts.
  if (planned.length) out.plan = { from: pick.plan.from, days: gap(pick.plan.from, pick.plan.to) + 1, list: planned.map(e => ({ d: gap(pick.plan.from, e.date), meal: e.meal, section: F.mealName(e.meal), q: e.q, u: e.u, g: e.g, ...(e.f ? { f: e.f, name: F.entryName(e) } : { ...(e.r ? { r: e.r } : {}), name: e.name, n: e.n, ...(e.mix ? { mix: e.mix } : {}) }) })) };
  if (sessions.length) out.gyms = gymsIn(out.sessions, G.all()); if (!out.gyms?.length) delete out.gyms;
  if (eaten.length) out.sections = Object.fromEntries(uniq(eaten.map(e => e.meal)).map(m => [m, F.mealName(m)]));
  return out;
}
// Workouts say in which gym they were, as soon as there is more to say than "my gym"
const atGyms = (list, gyms) => (gyms.length > 1 || G.named(gyms[0]) ? list.map(s => ({ ...s, gym: s.gym || gyms[0].id })) : list), gymsIn = (list, gyms) => { const used = uniq(list.map(s => s.gym)), gone = used.filter(id => !gyms.some(g => g.id === id)); return [...gyms.filter(g => used.includes(g.id)).map(g => ({ id: g.id, name: g.name })), ...gone.map(id => ({ id, name: 'Another gym' }))]; };
const NAMES = { workouts: S.workout, programs: S.program, exercises: S.exercise, recipes: S.recipe, foods: S.foodById };
export const pack = (kind, id) => { const o = NAMES[kind](id); return collect({ [kind]: [id] }, kind === 'foods' ? F.label(o) : o.name); };
const pictured = p => [...p.exercises, ...p.recipes, ...p.foods];
export const photoCount = p => pictured(p).reduce((n, e) => n + (e.photos?.length || 0), 0);
const toData = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => no(r.error); r.readAsDataURL(blob); });
export async function toText(p, photos) {
  p = clone(p); p.photos = {}; for (const k of [...LISTS, 'plan']) if (!p[k] || (Array.isArray(p[k]) && !p[k].length)) delete p[k];
  for (const e of [...(p.exercises || []), ...(p.recipes || []), ...(p.foods || [])]) { if (!photos) { delete e.photos; continue; } for (const id of e.photos || []) { const f = await db.photo(id).catch(() => null); if (f) p.photos[id] = await toData(f.blob); } }
  return JSON.stringify(p);
}
// As a file. Long logs are compressed.
export async function toFile(p, photos) {
  const text = await toText(p, photos); if (text.length < 2e5) return new Blob([text], { type: 'application/json' });
  const { photos: pics, ...rest } = JSON.parse(text), gz = await B.squeeze(new Blob([JSON.stringify(rest)])); if (!gz) return new Blob([text], { type: 'application/json' });
  return new Blob([JSON.stringify({ app: B.MARK, kind: 'share', format: 2, version: VERSION, name: p.name, about: 'Made with GymTracker, the workout and meal log. To add it, open the app and go to Settings, Export and import.', photos: pics, gz })], { type: 'application/json' });
}
export const fileName = p => `gymtracker-${slug(p.name)}.json`;

// ---------- Reading what someone sent. Nothing in it is trusted: every field is checked and cut to size. ----------
const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : ''), num = (v, a, b) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : null), arr = v => (Array.isArray(v) ? v : []);
const cleanSet = s => ({ id: uid('s'), k: ['work', 'warm', 'drop', 'fail'].includes(s?.k) ? s.k : 'work', min: num(s?.min, 1, 1000), max: num(s?.max, 1, 1000), t: num(s?.t, 1, 86400), w: num(s?.w, 0, 2000), d: num(s?.d, 1, 1e6) });
const fromApp = p => B.ours(p) && ['share', 'backup'].includes(p.kind), ODD = "GymTracker can't read this. Paste the whole text, or pick the file you were sent.";
const cleanN = n => (n && typeof n === 'object' ? Object.fromEntries(NUTRIENT_LIST.map(x => [x.id, num(n[x.id], 0, 1e6)]).filter(x => x[1] != null)) : null);
const dayOf = d => ({ day: Math.round(num(d?.day, 0, 6) ?? 0), w: str(d?.w, 60), ...(d?.opt ? { opt: true } : {}) });
const isDay = v => typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v) && !Number.isNaN(+fromYmd(v));
const cleanMix = m => ({ items: m.items.slice(0, 100).map(i => [str(i?.[0], 60), num(i?.[1], 0, 1e5) ?? 0, str(i?.[2], 40)]).filter(i => i[0] && i[1] > 0), serves: num(m.serves, 0.5, 100) ?? 1 });
const ate = e => ({ meal: str(e?.meal, 40) || 'dinner', q: num(e?.q, 0, 1e5), u: str(e?.u, 40), g: num(e?.g, 0, 1e6) ?? 0, name: str(e?.name, 160), ...(str(e?.f, 60) ? { f: str(e.f, 60) } : { ...(str(e?.r, 60) ? { r: str(e.r, 60) } : {}), n: cleanN(e?.n) || {}, ...(e?.r && arr(e?.mix?.items).length ? { mix: cleanMix(e.mix) } : {}) }) });
const real = e => e.f || e.r || e.name || Object.keys(e.n || {}).length > 0;
const setOf = s => { const o = { id: str(s?.id, 60) || uid('s'), k: ['work', 'warm', 'drop', 'fail'].includes(s?.k) ? s.k : 'work', done: true }; for (const [k, max] of [['w', 2000], ['r', 10000], ['t', 86400], ['d', 1e6], ['rpe', 10]]) { const v = num(s?.[k], 0, max); if (v != null) o[k] = v; } if (o.w == null) o.w = null; return o; };
const T0 = Date.UTC(1970, 0, 1), T1 = Date.UTC(2200, 0, 1);
// Opens a file or a text: something exported, compressed or not, what a QR code says, or a full backup, from which parts can be added as well.
export async function open(input) {
  if (isCode(input)) return read({ app: B.MARK, kind: 'share', ...await fromCode(input) });
  const blob = typeof input === 'string' ? new Blob([input]) : input, start = await blob.slice(0, 400).text();
  if (/^\s*\{/.test(start) && (/"kind":"backup"/.test(start) || (/"app":"gryf"/.test(start) && !/"kind":"share"/.test(start)))) return fromBackup(await B.read(blob));
  const text = await blob.text(); let p; try { p = JSON.parse(text); } catch (e) { p = null; }
  if (!fromApp(p)) { const all = p ? [p] : objects(text), found = all.find(fromApp); if (!found) return answer(all); p = found; }
  if (p && typeof p.gz === 'string') { try { p = { ...JSON.parse(await B.unsqueeze(p.gz)), photos: p.photos }; } catch (e) { throw new Error('This file is damaged. Ask for it again.'); } }
  return read(p);
}
// What a chatbot made from data of another app, see lib/plain.js. Several files in one text are taken together.
function answer(all) {
  const files = all.flat().filter(isPlain); if (!files.length) throw new Error(ODD);
  const c = convert(files); try { return { ...read(c), plain: true, notes: c.notes }; } catch (e) { throw c.notes.length ? Object.assign(new Error('Nothing in it could be read.'), { notes: c.notes }) : e; }
}
async function fromBackup(b) {
  const { data } = b, photos = {}, own = (n, l) => l.filter(o => !o.hidden && !o.gone && (o.custom || !S.isPreset(n, o.id)) && typeof o.name === 'string');
  for (const p of b.photos) photos[p.id] = p.blob;
  const gyms = data.kv?.find(o => o.id === 'gyms')?.value?.list, sessions = gyms?.length ? atGyms(data.sessions, gyms) : data.sessions;
  const p = read({ app: B.MARK, kind: 'share', name: b.at ? `Backup from ${fmtFull(b.at)}` : 'Backup', ...Object.fromEntries(['workouts', 'programs', 'exercises', 'recipes', 'foods'].map(n => [n, own(n, data[n])])), week: data.kv?.find(o => o.id === 'myWeek')?.value, shopping: data.shopping.filter(x => !x.done), sessions, ...(gyms?.length ? { gyms: gymsIn(sessions, gyms) } : {}), meals: data.meals.filter(e => !e.plan), days: data.days, weights: data.weights, photos });
  return { ...p, backup: true };
}
export function read(p) {
  if (typeof p === 'string') { try { p = JSON.parse(p); } catch (e) { throw new Error(ODD); } }
  if (!fromApp(p) || p.kind !== 'share') throw new Error(ODD);
  const pics = o => arr(o?.photos).slice(0, 12).filter(x => typeof x === 'string' && (p.photos?.[x] instanceof Blob || (typeof p.photos?.[x] === 'string' && /^data:image\/(jpeg|png|webp);base64,/.test(p.photos[x])))), web = v => (/^https?:\/\//.test(v || '') ? str(v, 500) : ''), color = (c, or) => (isPlate(c) ? c : or);
  const exercises = arr(p.exercises).slice(0, 3000).map(e => ({ old: str(e?.id, 60), id: str(e?.id, 60), name: str(e?.name, 120).trim() || 'Exercise', pl: str(e?.pl, 120), type: TYPES[e?.type] ? e.type : 'wr', eq: EQUIPMENT[e?.eq] ? e.eq : null, main: arr(e?.main).filter(m => MUSCLES[m]), help: arr(e?.help).filter(m => MUSCLES[m]), steps: arr(e?.steps).slice(0, 30).map(x => str(x, 600)).filter(Boolean), cue: str(e?.cue, 300), notes: str(e?.notes, 3000), link: web(e?.link), photos: pics(e), step: num(e?.step, 0.25, 50), bar: num(e?.bar, 0, 60), img: /^[a-z0-9-]{1,60}$/.test(e?.img || '') ? e.img : null }));
  const workouts = arr(p.workouts).slice(0, 3000).map(w => ({ old: str(w?.id, 60), name: str(w?.name, 120).trim() || 'Shared workout', color: color(w?.color, 'blue'), note: str(w?.note, 1000), items: arr(w?.items).slice(0, 60).map(i => ({ id: uid('i'), ex: str(i?.ex, 60), rest: num(i?.rest, 0, 1800) ?? 120, group: str(i?.group, 4) || null, note: str(i?.note, 1000), sets: arr(i?.sets).slice(0, 30).map(cleanSet) })).filter(i => i.sets.length) }));
  const programs = arr(p.programs).slice(0, 1000).map(g => ({ name: str(g?.name, 120).trim() || 'Shared program', note: str(g?.note, 1000), weeks: num(g?.weeks, 1, 52) ?? 6, deload: arr(g?.deload).filter(n => Number.isInteger(n) && n > 0 && n <= 52), pattern: arr(g?.pattern).slice(0, 8).map(wk => arr(wk).slice(0, 7).map(dayOf)) })).filter(g => g.pattern.length);
  const week = arr(p.week?.weeks).length ? { two: !!p.week.two && p.week.weeks.length > 1, weeks: [0, 1].map(i => arr(p.week.weeks[i]).slice(0, 7).map(dayOf)) } : null;
  const foods = arr(p.foods).slice(0, 10000).map(f => ({ old: str(f?.id, 60), name: str(f?.name, 120).trim() || 'Food', pl: str(f?.pl, 120), brand: str(f?.brand, 80), cat: CATS[f?.cat] ? f.cat : 'other', u: ['g', 'ml', 'pc'].includes(f?.u) ? f.u : 'g', por: arr(f?.por).slice(0, 20).filter(x => x?.[1] > 0).map(x => [str(x[0], 40).trim(), num(x[1], 0.001, 20000)]).filter(x => x[0] && x[1]), n: Object.fromEntries(NUTRIENT_LIST.map(x => [x.id, num(f?.n?.[x.id], 0, 1e6)]).filter(x => x[1] != null)), kind: str(f?.kind, 60) || null, codes: [...new Set(arr(f?.codes).slice(0, 30).map(c => cleanCode(typeof c === 'string' ? c : '')).filter(Boolean))], notes: str(f?.notes, 3000), photos: pics(f) }));
  const recipes = arr(p.recipes).slice(0, 5000).map(r => ({ old: str(r?.id, 60), name: str(r?.name, 120).trim() || 'Shared recipe', pl: str(r?.pl, 120), color: color(r?.color, 'green'), serves: num(r?.serves, 1, 100) ?? 1, time: num(r?.time, 0, 10000) ?? 0, tags: arr(r?.tags).filter(t => TAGS[t]), items: arr(r?.items).slice(0, 100).map(i => (i?.f ? { f: str(i.f, 60), q: num(i.q, 0, 1e5) ?? 0, u: str(i.u, 40) || 'g', note: str(i.note, 200), name: str(i.name, 120) } : { text: str(i?.text, 200).trim() })).filter(i => i.f || i.text), steps: arr(r?.steps).slice(0, 60).map(x => str(x, 1000)).filter(Boolean), notes: str(r?.notes, 3000), link: web(r?.link), photos: pics(r), cooked: num(r?.cooked, 1, 1e5) }));
  const plan = p.plan && Array.isArray(p.plan.list) ? { from: isDay(p.plan.from) ? p.plan.from : null, days: Math.round(num(p.plan.days, 1, 400) ?? 7), list: p.plan.list.slice(0, 20000).map(e => ({ d: Math.round(num(e?.d, 0, 400) ?? 0), section: str(e?.section, 60), ...ate(e) })).filter(real) } : null;
  const shopping = arr(p.shopping).slice(0, 2000).map(x => ({ name: str(x?.name, 160).trim(), cat: CATS[x?.cat] ? x.cat : 'other', note: str(x?.note, 200), ...(str(x?.f, 60) && num(x?.g, 0, 1e6) != null ? { f: str(x.f, 60), g: num(x.g, 0, 1e6) } : {}) })).filter(x => x.name);
  const gyms = arr(p.gyms).slice(0, 100).map(g => ({ id: str(g?.id, 60), name: str(g?.name, 40) })).filter(g => g.id), gymOf = id => (gyms.some(g => g.id === id) ? { gym: id } : {});
  const sessions = arr(p.sessions).slice(0, 50000).filter(s => num(s?.start, T0, T1) != null).map(s => ({ id: str(s.id, 60) || uid('se'), name: str(s.name, 120).trim() || 'Workout', color: color(s.color, 'steel'), workoutId: str(s.workoutId, 60) || null, ref: null, deload: !!s.deload, start: num(s.start, T0, T1), end: num(s.end, T0, T1) ?? s.start, note: str(s.note, 3000), ...gymOf(s.gym), items: arr(s.items).slice(0, 100).map(i => ({ id: str(i?.id, 60) || uid('i'), ex: str(i?.ex, 60), name: str(i?.name, 120) || 'Exercise', group: str(i?.group, 4) || null, rest: num(i?.rest, 0, 1800) ?? 120, note: str(i?.note, 1000), sets: arr(i?.sets).slice(0, 100).filter(x => x && x.done !== false).map(setOf) })).filter(i => i.sets.length) })).filter(s => s.items.length);
  const meals = arr(p.meals).slice(0, 500000).filter(e => isDay(e?.date)).map(e => ({ id: str(e.id, 60) || uid('m'), date: e.date, at: num(e.at, T0, T1) ?? +fromYmd(e.date) + 432e5, ...ate(e), ...(num(e.o, -1e6, 1e15) != null ? { o: e.o } : {}) })).filter(real), days = arr(p.days).slice(0, 50000).filter(d => isDay(d?.id)).map(d => ({ id: d.id, water: num(d.water, 0, 20000) ?? 0, ...(d.skip ? { skip: true } : {}) })), weights = arr(p.weights).slice(0, 50000).filter(w => isDay(w?.id) && num(w?.kg, 20, 500) != null).map(w => ({ id: w.id, kg: num(w.kg, 20, 500), at: num(w.at, T0, T1) ?? +fromYmd(w.id), note: str(w.note, 500) }));
  const sections = Object.fromEntries(Object.entries(p.sections && typeof p.sections === 'object' ? p.sections : {}).slice(0, 60).map(([k, v]) => [str(k, 40), str(v, 60)]).filter(x => x[0] && x[1])), out = { name: str(p.name, 160) || 'What you were sent', exercises, workouts, programs, week: week?.weeks.flat().length ? week : null, recipes, foods, plan, shopping, sessions, gyms, meals, days, weights, sections, photos: p.photos || {} };
  if (!partsIn(out).length) throw new Error('There is nothing in this file to add.');
  return out;
}
// Which of the shared exercises do you already have, by name and type? Those are reused.
export const known = e => (S.exercise(e.old) && S.exercise(e.old).name === e.name ? S.exercise(e.old) : [...S.exercises().values()].find(x => x.name.toLowerCase() === e.name.toLowerCase() && x.type === e.type));
// A food counts as the same when its name, brand and main values match.
const near = (a, b) => ['kcal', 'p', 'c', 'f'].every(k => Math.abs((a?.[k] || 0) - (b?.[k] || 0)) <= Math.max(k === 'kcal' ? 3 : 0.5, (b?.[k] || 0) * 0.05));
const sameFood = (f, x) => x && x.name.toLowerCase() === f.name.toLowerCase() && (x.brand || '').toLowerCase() === f.brand.toLowerCase() && (x.u || 'g') === f.u && near(f.n, x.raw || x.n);
const byLabel = () => S.keep('byLabel', ['foods'], () => { const m = new Map(); for (const x of S.foods().values()) { const k = sameName(x), l = m.get(k); if (l) l.push(x); else m.set(k, [x]); } return m; });      // So hundreds of foods are looked up quickly
export const knownFood = f => { const o = S.foods().get(f.old); return sameFood(f, o) ? o : (byLabel().get(sameName(f)) || []).find(x => sameFood(f, x)); };
// Workouts, programs and recipes with the same name and the same content are not added a second time.
const scheme = items => JSON.stringify(items.map(i => [S.exercise(i.ex)?.name || i.ex, i.group || null, i.sets.map(s => [s.k, s.min ?? null, s.max ?? null, s.t ?? null, s.w ?? null, s.d ?? null])]));
const named = (x, map) => { const n = x.name.toLowerCase(); return [...map.values()].filter(o => o.name.toLowerCase() === n); };
const knownWorkout = (w, p) => { const items = w.items.map(i => ({ ...i, ex: known(p.exercises.find(e => e.old === i.ex) || { old: i.ex, name: S.exercise(i.ex)?.name || '' })?.id || i.ex })); return named(w, S.workouts()).find(o => scheme(o.items) === scheme(items)); };
const knownRecipe = r => named(r, S.recipes()).find(o => o.items.length === r.items.length && r.items.every((i, n) => (i.f ? o.items[n].q === i.q && o.items[n].u === i.u : o.items[n].text === i.text)));
const knownProgram = g => named(g, S.programs()).find(o => o.weeks === g.weeks && JSON.stringify(o.pattern.map(w => w.map(d => d.day))) === JSON.stringify(g.pattern.map(w => w.map(d => d.day))));

const nameOf = (id, p) => (p.workouts.find(w => w.old === id) || S.workout(id))?.name;
// Something from a chatbot that you import again after it was corrected takes the place of the first try, unless you changed that one yourself since.
const untouched = o => !!o?.imp && (o.updated || 0) <= o.imp + 9000, twin = (n, x, p) => (p.plain ? named(x, S[n]()).find(o => untouched(o) && (o.brand || '').toLowerCase() === (x.brand || '').toLowerCase()) : undefined);
const sig = { sessions: s => JSON.stringify([s.start, s.end, s.name, s.note || '', s.items.map(i => [S.exercise(i.ex)?.name || i.name, i.note || '', i.group || null, i.sets.map(x => [x.k, x.w ?? null, x.r ?? null, x.t ?? null, x.d ?? null, x.rpe ?? null])])]), meals: e => JSON.stringify([e.q ?? null, e.u || '', Math.round(e.g || 0), Math.round(e.n?.kcal ?? -1)]), weights: w => JSON.stringify([w.kg, w.note || '']) };
const stale = (n, x, p) => { const o = p.plain && S.raw(n, x.id); return !!o && untouched(o) && sig[n](o) !== sig[n]({ ...x, ...(n === 'meals' && x.f ? { n: o.n } : {}) }); }, isHere = (n, x, p) => !!S.raw(n, x.id) && !stale(n, x, p);

// ---------- What is inside, part by part ----------
const span = l => (l.length ? (l[0] === l[l.length - 1] ? fmtFull(fromYmd(l[0])) : `${fmtFull(fromYmd(l[0]))} to ${fmtFull(fromYmd(l[l.length - 1]))}`) : '');
const count = (n, one, many) => plural(n, one, many).replace(/^\d+/, x => big(+x)), names = l => (l.length > 4 ? `${l.slice(0, 3).map(x => F.label(x)).join(', ')} and ${l.length - 3} more` : l.map(x => F.label(x)).join(', '));
// Each part as { id, text, sub, fresh }: fresh is how much of it you don't have yet.
export function partsIn(p) {
  const out = [], put = (id, list, one, have, sub, many) => { if (list.length) out.push({ id, text: count(list.length, one, many), sub: sub ?? names(list), n: list.length, fresh: have ? list.filter(x => !have(x)).length : list.length }); };
  put('workouts', p.workouts, 'workout', w => knownWorkout(w, p)); put('programs', p.programs, 'program', knownProgram); put('exercises', p.exercises, 'exercise', known); put('recipes', p.recipes, 'recipe', knownRecipe); put('foods', p.foods, 'food', knownFood);
  if (p.week) { const n = p.week.weeks[0].length, same = T.hasWeek() && JSON.stringify(p.week.weeks.map(l => l.map(d => [d.day, !!d.opt, nameOf(d.w, p)]))) === JSON.stringify(T.myWeek().weeks.map((l, i) => (i && !T.myWeek().two ? [] : l).map(d => [d.day, !!d.opt, S.workout(d.w)?.name]))); out.push({ id: 'week', text: `Weekly plan with ${count(n, 'workout')}`, sub: `${p.week.two ? 'Two weeks in turn. ' : ''}${T.hasWeek() ? 'It takes the place of yours.' : 'It becomes yours.'}`, n: 1, fresh: same ? 0 : 1 }); }
  if (p.plan?.list.length) out.push({ id: 'plan', text: `Meal plan for ${count(p.plan.days, 'day')}`, sub: count(p.plan.list.length, 'food or recipe', 'foods and recipes'), n: p.plan.list.length, fresh: p.plan.list.length });
  const list = S.shopping().filter(x => !x.done).map(x => x.name.toLowerCase()); put('shopping', p.shopping, 'thing to buy', x => list.includes(x.name.toLowerCase()), undefined, 'things to buy');
  put('sessions', p.sessions, 'workout done', x => isHere('sessions', x, p), span(p.sessions.map(s => ymd(s.start)).sort()), 'workouts done'); put('meals', p.meals, 'food logged', x => isHere('meals', x, p), span(p.meals.map(e => e.date).sort()), 'foods logged'); put('weights', p.weights, 'weigh-in', x => isHere('weights', x, p), span(p.weights.map(w => w.id).sort()));
  if (!p.meals.length) put('days', p.days, 'day with water', x => S.day(x.id).water, undefined, 'days with water');
  return out;
}
export const summary = p => partsIn(p).filter(x => x.fresh).map(x => ({ exercises: count(x.fresh, 'new exercise'), foods: count(x.fresh, 'new food') }[x.id] || x.text)).join(', ');
export const news = p => [...p.exercises.filter(e => !known(e)), ...p.foods.filter(f => !knownFood(f))].map(x => F.label(x));

// ---------- Adding it ----------
// only: the parts to add. start: the first day for a meal plan. replace: clear what is planned on those days first.
// Returns the ids of what was added, and a way to take all of it back.
export async function add(p, { only, start, replace } = {}) {
  const has = k => !only || only.includes(k), ex = {}, wk = {}, fd = {}, rc = {}, out = { added: 0 }, before = [];
  const mark = p.plain ? { imp: Date.now() } : {}, put = (n, o) => { const was = S.raw(n, o.id); before.push([n, o.id, was]); out.added++; return S.save(n, { ...o, ...mark }); }, idFor = (n, x, k) => twin(n, x, p)?.id || uid(k);
  const photos = async list => { const ids = []; for (const x of list) { try { const v = p.photos[x]; ids.push(await S.addPhoto(v instanceof Blob ? v : S.fromData(v))); } catch (err) { /* skip a broken picture */ } } return ids; };
  // Parts that others need come along even when their own switch is off.
  const usedEx = new Set([...(has('workouts') || has('programs') || has('week') ? p.workouts : []), ...(has('sessions') ? p.sessions : [])].flatMap(w => w.items.map(i => i.ex))), usedRc = new Set([...(has('plan') ? p.plan?.list || [] : []), ...(has('meals') ? p.meals : [])].map(e => e.r).filter(Boolean));
  const wantRc = p.recipes.filter(r => has('recipes') || usedRc.has(r.old)), usedFd = new Set([...wantRc.flatMap(r => r.items.map(i => i.f)), ...[...(has('plan') ? p.plan?.list || [] : []), ...(has('meals') ? p.meals : [])].flatMap(inEntry), ...(has('shopping') ? p.shopping : []).map(x => x.f)].filter(Boolean)); for (const f of p.foods) if (usedFd.has(f.old) && f.kind) usedFd.add(f.kind);
  for (const e of p.exercises) {
    const have = known(e); if (have) { ex[e.old] = have.id; continue; } if (!has('exercises') && !usedEx.has(e.old)) continue;
    const { old, ...rest } = e; ex[old] = put('exercises', { ...rest, id: idFor('exercises', rest, 'e'), photos: await photos(e.photos), custom: true }).id; out.exercise = ex[old];
  }
  const t0 = Date.now(); let rank = 0;                                                       // The first one in the file comes first in the list
  if (has('workouts') || has('programs') || (has('week') && p.week)) for (const w of p.workouts) {
    const have = knownWorkout(w, p), { old, ...rest } = w; if (!have && !has('workouts') && !(has('programs') && p.programs.some(g => g.pattern.flat().some(d => d.w === old))) && !(has('week') && p.week?.weeks.flat().some(d => d.w === old))) continue;
    wk[old] = have ? have.id : put('workouts', { ...rest, id: idFor('workouts', rest, 'w'), created: t0 - rank++, items: rest.items.map(i => ({ ...i, ex: ex[i.ex] || i.ex })).filter(i => S.exercise(i.ex)) }).id; out.workout = wk[old];
  }
  // Kinds of food first, so products can point to them. A barcode that already belongs to a food of yours stays there. All of them are saved in one go
  // at the end, and those of one file stay together as a set, so it can be hidden or taken out again as a whole.
  const taken = new Set(), added = [], inFile = new Map(), set = uid('set');
  for (const f of [...p.foods].sort((a, b) => (a.kind ? 1 : 0) - (b.kind ? 1 : 0))) {
    const have = knownFood(f) || (inFile.get(sameName(f)) || []).find(x => sameFood(f, x)), { old, kind, codes, ...rest } = f; if (!have && !has('foods') && !usedFd.has(old)) continue;
    const free = codes.filter(c => !taken.has(c) && (x => !x || (!have && !S.isMine(x)))(F.byCode(c))), k = fd[kind] || (S.foods().has(kind) ? kind : null); for (const c of free) taken.add(c);
    if (have) { fd[old] = have.id; if (free.length) { const was = added.find(o => o.id === have.id); if (was) was.codes.push(...free); else { before.push(['foods', have.id, S.raw('foods', have.id)]); S.patch('foods', have.id, { codes: [...(have.codes || []), ...free] }); } } } else {
      const o = { ...rest, ...(k ? { kind: k } : {}), codes: free, id: idFor('foods', rest, 'f'), photos: await photos(f.photos), custom: true, created: Date.now(), updated: Date.now(), ...mark }, n = sameName(o); fd[old] = o.id; added.push(o); inFile.set(n, [...(inFile.get(n) || []), o]);
    }
    if (!out.food || !kind || p.foods[0] === f) out.food = fd[old];
  }
  if (added.length) {
    if (added.length >= 5 && !p.backup) { S.setKV('sets', { ...S.getKV('sets'), [set]: { name: p.name, at: Date.now() } }); added.forEach(o => { o.set = set; }); }
    added.forEach(o => before.push(['foods', o.id, S.raw('foods', o.id)])); out.added += added.length; await S.saveMany('foods', added);
  }
  // An ingredient this app doesn't know stays in the recipe as text.
  for (const r of wantRc) { const have = knownRecipe(r), { old, ...rest } = r; out.recipe = rc[old] = have ? have.id : put('recipes', { ...rest, id: idFor('recipes', rest, 'r'), photos: await photos(r.photos), custom: true, items: r.items.map(i => { if (!i.f) return { id: uid('i'), ...i }; const f = S.foodById(fd[i.f] || i.f), { name, ...x } = i; return f && F.units(f).some(u => u[0] === i.u) ? { ...x, id: uid('i'), f: f.id } : { id: uid('i'), text: [F.amount(i.q, i.u), name || 'unknown food'].join(' ') }; }) }).id; }
  if (has('programs')) for (const g of p.programs) { const have = knownProgram(g); out.program = have ? have.id : put('programs', { ...g, id: idFor('programs', g, 'p'), pattern: g.pattern.map(w => w.map(d => ({ ...d, w: wk[d.w] || d.w })).filter(d => S.workout(d.w))) }).id; }
  // Something eaten or planned. A food nobody here knows keeps its name, a recipe its values.
  const link = e => { const { section, d, ...x } = e, r = rc[x.r] || x.r; if (x.f) { const f = S.foodById(fd[x.f] || x.f); if (f) return { ...x, f: f.id, name: undefined }; const { f: _, ...y } = x; return { ...y, n: {} }; } if (!S.recipe(r)) return (({ r: _, mix: __, ...y }) => y)(x); if (!x.mix) return { ...x, r }; const items = x.mix.items.map(([f, q, u]) => [S.foodById(fd[f] || f)?.id, q, u]), { mix, ...y } = x; return { ...y, r, ...(items.every(i => i[0]) ? { mix: { ...mix, items } } : {}) }; };
  if (has('plan') && p.plan?.list.length) {
    const from = start || p.plan.from || ymd(), dates = Array.from({ length: p.plan.days }, (_, i) => plus(from, i)), seen = [...new Set(p.plan.list.map(e => e.meal))], main = S.settings().meals.filter(m => m.id !== 'snacks'), theirs = seen.filter(m => m !== 'snacks');
    // Their sections go into yours: the same one if you have it, otherwise by position in the day.
    const to = m => (S.settings().meals.some(x => x.id === m) ? m : m === 'snacks' ? main[main.length - 1].id : main[Math.min(main.length - 1, Math.max(0, theirs.indexOf(m)))].id);
    if (replace) { const old = dates.flatMap(d => S.mealsOn(d)).filter(e => e.plan); old.forEach(e => before.push(['meals', e.id, e])); if (old.length) S.removeMany('meals', old.map(e => e.id)); }
    const t = Date.now(), list = p.plan.list.map((e, i) => ({ ...link(e), id: uid('m'), date: plus(from, e.d), meal: to(e.meal), at: t + i / 1000, plan: true })); list.forEach(e => before.push(['meals', e.id, undefined])); await S.saveMany('meals', list); out.plan = { from, to: dates[dates.length - 1] }; out.added += list.length;
  }
  if (has('week') && p.week) { const list = l => l.map(d => ({ ...d, w: wk[d.w] || d.w })).filter(d => S.workout(d.w)); out.oldWeek = [S.getKV('myWeek')]; S.setKV('myWeek', null); T.saveWeek(m => { m.two = p.week.two; m.weeks = p.week.weeks.map(list); }); out.week = true; out.added++; }
  if (has('shopping')) { const have = new Set(S.shopping().filter(x => !x.done).map(x => x.name.toLowerCase())); p.shopping.forEach((x, i) => { if (have.has(x.name.toLowerCase())) return; const f = x.f && S.foodById(fd[x.f] || x.f), { f: _, g, ...y } = x; put('shopping', { ...y, ...(f ? { f: f.id, g } : {}), id: uid('s'), done: false, at: Date.now() + i }); out.shopping = true; }); }
  // Logs: only what isn't here yet, so adding the same file twice changes nothing.
  const bulk = async (n, list) => { list.forEach(o => before.push([n, o.id, S.raw(n, o.id)])); if (list.length) await S.saveMany(n, list.map(o => ({ ...o, ...mark, created: Date.now(), updated: Date.now() }))); out.added += list.length; if (list.length) out[n] = list.length; };
  const done = has('sessions') ? p.sessions.filter(s => !isHere('sessions', s, p)) : [], there = p.gyms.filter(g => done.some(s => s.gym === g.id)); let at = {}; if (there.length) { out.oldGyms = [S.getKV('gyms')]; at = G.takeNames(there); }
  if (has('sessions')) await bulk('sessions', done.map(({ gym, ...s }) => ({ ...s, ...(gym && at[gym] !== G.all()[0].id ? { gym: at[gym] } : {}), workoutId: wk[s.workoutId] || (S.workout(s.workoutId) ? s.workoutId : null), items: s.items.map(i => ({ ...i, ex: ex[i.ex] || i.ex })) })));
  if (has('meals')) { await bulk('meals', p.meals.filter(e => !isHere('meals', e, p)).map(link)); const names = S.settings().mealNames || {}, more = Object.entries(p.sections).filter(([k]) => !names[k] && !S.settings().meals.some(m => m.id === k)); if (more.length) S.setSetting({ mealNames: { ...Object.fromEntries(more), ...names } }); }
  if (has('meals') || has('days')) { const n = out.added; await bulk('days', p.days.filter(d => !S.raw('days', d.id))); out.added = n; }
  if (has('weights')) await bulk('weights', p.weights.filter(w => !isHere('weights', w, p)));
  out.undo = async () => { if (out.oldWeek) S.setKV('myWeek', out.oldWeek[0]); if (out.oldGyms) S.setKV('gyms', out.oldGyms[0]); const by = {}; for (const [n, id, was] of before.reverse()) ((by[n] ||= { put: new Map(), drop: new Set() }), was ? (by[n].put.set(id, was), by[n].drop.delete(id)) : (by[n].drop.add(id), by[n].put.delete(id))); for (const [n, x] of Object.entries(by)) { if (x.drop.size) S.removeMany(n, [...x.drop]); if (x.put.size) S.saveMany(n, [...x.put.values()]); } };
  return out;
}

// ---------- Spreadsheets: your logs for Excel, Numbers or Google Sheets ----------
const cell = v => { const t = v == null ? '' : String(v); return /[";\n,]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; }, table = rows => '\ufeff' + rows.map(r => r.map(cell).join(',')).join('\r\n'), r2 = v => (v == null ? '' : Math.round(v * 100) / 100);
export function sheet(kind) {
  if (kind === 'weights') return table([['Date', 'Weight kg', 'Note'], ...S.weights().map(w => [w.id, r2(w.kg), w.note])]);
  const gyms = G.all().length > 1;
  if (kind === 'sessions') return table([['Date', 'Start', 'Minutes', 'Workout', 'Exercise', 'Set', 'Kind', 'Weight kg', 'Reps', 'Seconds', 'Metres', 'RPE', 'Note', ...(gyms ? ['Gym'] : [])], ...[...S.sessions()].reverse().flatMap(s => { const d = new Date(s.start), start = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; return s.items.flatMap(i => i.sets.map((x, n) => [ymd(s.start), start, Math.round((s.end - s.start) / 6e4), s.name, S.exercise(i.ex)?.name || i.name, n + 1, { warm: 'warm-up', drop: 'drop set', fail: 'to failure' }[x.k] || 'working', r2(x.w), x.r, x.t, x.d, x.rpe, n ? '' : [i.note, s.items[0] === i && s.note].filter(Boolean).join('. '), ...(gyms ? [G.gymName(G.gymOf(s))] : [])])); })]);
  const keys = ['kcal', 'p', 'c', 'f', 'fib', 'sug', 'sat', 'salt'];
  return table([['Date', 'Meal', 'Food', 'Amount', 'Unit', 'Grams', 'kcal', 'Protein g', 'Carbs g', 'Fat g', 'Fibre g', 'Sugar g', 'Saturated fat g', 'Salt g'], ...[...S.loggedDays().keys()].sort().flatMap(d => S.mealsOn(d).filter(e => !e.plan).map(e => { const n = F.entryN(e); return [d, F.mealName(e.meal), F.entryName(e), r2(e.q), e.u, r2(e.g), ...keys.map(k => r2(n[k]))]; }))]);
}
