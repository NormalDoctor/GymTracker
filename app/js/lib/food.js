// Everything worked out from food: amounts, totals, targets, goals, sources, search. No screens in here.
import * as S from '../store.js';
import { CATS, NUTRIENTS, NUTRIENT_LIST } from '../data/nutrients.js';
import { codeKey } from './codes.js';
import { byName, find, fold, fromYmd, trim, uid, vocabulary, weekStart, ymd } from './util.js';

export const KEYS = NUTRIENT_LIST.map(n => n.id);
export const KJ = 4.184;
const PER = { p: 4, c: 4, f: 9, fib: 2, alc: 7 };                                  // kcal per gram, as on EU labels
export const energyOf = n => Object.entries(PER).reduce((a, [k, v]) => a + (n?.[k] || 0) * v, 0);
// What each part of the food adds to the energy. Protein counts 4 kcal a gram, so its part is the one "share" below tells you. The others are scaled
// so that all of them together match the stated kcal.
export const energyParts = n => { const kcal = n?.kcal || 0, p = Math.min(kcal, (n?.p || 0) * 4), rest = energyOf(n) - (n?.p || 0) * 4, k = rest > 0 ? (kcal - p) / rest : 0; return Object.fromEntries(Object.entries(PER).map(([x, v]) => [x, x === 'p' ? p : (n?.[x] || 0) * v * k])); };

// ---------- Names, brands and barcodes ----------
// The brand goes in front, unless the name already says it: "Piątnica Skyr naturalny", but just "Red Bull Zero".
export const label = f => { const b = f?.brand?.trim(); return !f ? '' : !b || fold(f.name).includes(fold(b)) ? f.name : `${b} ${f.name}`; };
// The name without its brand, for lists that already say whose it is: "Zielona cebulka" on the page of Lay's.
export const shortName = f => { const b = fold(f.brand).trim(), n = f.name.trim(); if (!b || !fold(n).startsWith(b + ' ')) return n; const cut = n.split(/\s+/).slice(b.split(/\s+/).length).join(' '); return cut ? cut[0].toUpperCase() + cut.slice(1) : n; };
export const packText = f => { const p = (f?.por || []).filter(x => /tub|bottle|pack|bag|can|carton|bar|jar|box|mini/.test(x[0])).pop(); return p ? `${p[0]} ${trim(p[1], 1)} ${f.u === 'ml' ? 'ml' : 'g'}` : ''; };
export const byCode = code => S.keep('codes', ['foods'], () => { const m = new Map(); for (const f of S.foods().values()) for (const c of f.codes || []) m.set(codeKey(c), f); return m; }).get(codeKey(code)) || null;
// All brands with their products, A to Z.
const folded = new Map(); export const brandKey = b => { let k = folded.get(b); if (k == null) folded.set(b, k = fold(b).trim()); return k; };
const byList = new WeakMap(), once = (list, make) => { let x = byList.get(list); if (!x) byList.set(list, x = make(list)); return x; };       // For a list that stays the same until something in it changes
export const brands = () => once(S.visible('foods', S.foods()), list => { const m = new Map(); for (const f of list) { const b = f.brand?.trim(); if (!b) continue; const k = brandKey(b); if (!m.has(k)) m.set(k, { name: b, list: [] }); m.get(k).list.push(f); } return [...m.values()].sort(byName); });
export const brandList = name => brands().find(b => brandKey(b.name) === brandKey(name))?.list || [];
// Barcodes from one maker start with the same digits, so a new code often tells the brand, with no lookup.
export const guessBrands = code => { const n = new Map(); if (code?.length === 13 && code[0] !== '2') for (const f of S.foods().values()) if (f.brand && f.codes?.some(c => c.slice(0, 7) === code.slice(0, 7))) n.set(f.brand, (n.get(f.brand) || 0) + 1); return [...n].sort((a, b) => b[1] - a[1]).map(x => x[0]).slice(0, 3); };
export const ofKind = id => S.visible('foods', S.foods()).filter(f => f.kind === id);

// ---------- Amounts ----------
export const base = f => (f?.u === 'pc' ? f.por?.[0]?.[0] || 'portion' : f?.u || 'g');
// Every unit you can enter an amount in: [name, grams]. The first one is grams or millilitres, unless the food only comes in pieces.
export const units = f => (f?.u === 'pc' ? (f.por?.length ? f.por : [['portion', 1]]) : [[f?.u || 'g', 1], ...(f?.por || [])]);
export const unitG = (f, u) => (units(f).find(x => x[0] === u) || [0, 1])[1];
export const toG = (f, q, u) => (q || 0) * unitG(f, u);
const SAME = 'g ml cm tbsp tsp medium large small standard regular grande double'.split(' '), ODD = { whole: 'whole', half: 'halves', leaf: 'leaves', bunch: 'bunches', splash: 'splashes', pinch: 'pinches', glass: 'glasses', pouch: 'pouches' };
const KNOWN = 'slice piece can cup clove portion handful pack bar scoop bowl roll fillet bottle tub square tablet capsule stalk cube shot ball triangle bag bulb carton sheet jar block row sachet tin biscuit bucket pizza spread'.split(' ');
const sized = u => /^\d/.test(u);                                                 // "15 cm" of a sandwich: "15 cm", "2 × 15 cm"
export const unitName = (u, q) => (sized(u) ? `× ${u}` : q <= 1 || SAME.includes(u) ? u : ODD[u] || (KNOWN.includes(u.split(' ').pop()) ? u + 's' : u.replace(/^portion of /, 'portions of ')));
export const amount = (q, u) => (['g', 'ml'].includes(u) ? `${trim(q, q < 10 ? 1 : 0)} ${u}` : q === 1 ? (sized(u) ? u : `1 ${u}`) : q === 0.5 && !SAME.includes(u) && !sized(u) ? (u === 'half' ? '½ half' : `½ ${u}`) : `${trim(q, 2)} ${unitName(u, q)}`);
// "2 slices (70 g)". Grams and millilitres don't need the second part.
export const amountLong = (f, q, u) => { const a = amount(q, u), g = toG(f, q, u); return ['g', 'ml'].includes(u) || f?.u === 'pc' ? a : `${a} (${trim(g, g < 10 ? 1 : 0)} ${f?.u || 'g'})`; };

// The amount a food is shown with where nobody chose one: one portion of what a restaurant sells, 100 g or ml of everything else.
export const shownAs = (f, portion = f.src === 'r') => (f.recipe ? { q: 1, u: 'portion' } : f.u === 'pc' ? { q: 1, u: base(f) } : portion && f.por?.[0] ? { q: 1, u: f.por[0][0] } : { q: 100, u: f.u || 'g' });
export const shownNut = (f, portion) => { const a = shownAs(f, portion); return nutOf(f, toG(f, a.q, a.u)); };

// The amount that holds so much of a nutrient: 40 g of protein, or 500 kcal. In grams or millilitres, recipes in portions, and pieces of what only comes in pieces.
export function amountFor(f, k, v) {
  const one = nutOf(f, 1)[k], g = one > 0 ? v / one : 0, to = (x, d) => Math.round(x * 10 ** d) / 10 ** d; if (!(one > 0)) return null;
  if (f.recipe || f.u === 'pc') { const [u, w] = f.recipe ? f.por[0] : units(f)[0]; return { q: to(g / w, 2), u }; }
  return { q: to(g, g < 100 ? 1 : 0), u: f.u || 'g' };
}

// ---------- Adding up ----------
export const scale = (n, k) => { const o = {}; for (const x of KEYS) if (n?.[x] != null) o[x] = n[x] * k; return o; };
export const nutOf = (f, g) => scale(f?.n, f?.u === 'pc' ? g : g / 100);
// Totals, and for each nutrient the names of the foods whose figure is unknown.
export function addUp(parts) {
  const n = {}, miss = {};
  for (const k of KEYS) n[k] = 0;
  for (const { n: x, name } of parts) for (const k of KEYS) if (x?.[k] != null) n[k] += x[k]; else if ((x?.kcal || 0) > 3 && k !== 'sta') (miss[k] = miss[k] || []).push(name);
  return { n, miss };
}
// How much of the calories is protein, in percent, with 4 kcal for a gram as on labels. None where that says nothing: with next to no calories, as in
// cola zero, or when the protein isn't known.
export const share = n => (S.feature('share') && n?.p != null && n.kcal >= 8 ? Math.min(100, Math.round((400 * n.p) / n.kcal)) : null);
export const inShare = n => (v => (v == null ? '' : ` (${v}%)`))(share(n));                    // "45 g protein (29%)"
export const itemG = i => (i.f ? toG(S.foodById(i.f), i.q, i.u) : 0);
export function recipeTotals(r) {
  const parts = (r.items || []).filter(i => i.f).map(i => { const f = S.foodById(i.f), g = toG(f, i.q, i.u); return { name: label(f) || 'Deleted food', n: nutOf(f, g), g: f?.u === 'pc' ? 0 : g }; }), t = addUp(parts), raw = parts.reduce((a, x) => a + x.g, 0), g = r.cooked || raw, serves = r.serves || 1;
  return { ...t, raw, g, serves, per: scale(t.n, 1 / serves), perG: g / serves };
}
export const recipeInfo = r => S.fromFoods('recipe:' + r.id, () => recipeTotals(r));
// A recipe seen as a food, so it can be logged and shown the same way: by the portion, or by weight once it's cooked.
export const recipeFood = (r, mix) => { const t = mix ? recipeTotals(dish(r, mix)) : recipeInfo(r); return { id: r.id, name: r.name, pl: r.pl, u: 'g', n: scale(t.n, t.g ? 100 / t.g : 0), por: [['portion', t.perG || 1]], recipe: true, cat: 'dish' }; };

// ---------- A batch with other amounts ----------
// You may cook a recipe with more meat or less rice this time. What went into that batch stays with what you log from it: mix = { items: [[food, how much,
// unit]], serves }, for the whole batch. The recipe itself doesn't change. Ingredients without values, such as "salt to taste", come from the recipe.
export function dish(r, mix) {
  if (!r || !mix) return r;
  const d = { ...r, serves: mix.serves || r.serves || 1, cooked: null, items: [...mix.items.map(([f, q, u]) => ({ f, q, u })), ...(r.items || []).filter(i => !i.f)] };
  if (r.cooked) { const a = recipeTotals({ ...r, cooked: null }).raw; if (a) d.cooked = r.cooked * recipeTotals(d).raw / a; }              // More in the pot weighs more when cooked
  return d;
}
export const dishOf = e => dish(S.recipe(e.r), e.mix);
export const dishInfo = e => (e.mix ? recipeTotals(dishOf(e)) : recipeInfo(S.recipe(e.r)));
// What is different from the recipe: [food, [how much, unit] in the recipe, the same now], with null where it isn't in there
export function changes(r, mix) {
  const left = (r.items || []).filter(i => i.f), out = [];
  for (const [f, q, u] of mix.items) { const k = left.findIndex(i => i.f === f), was = k < 0 ? null : left.splice(k, 1)[0]; if (!was || was.q !== q || was.u !== u) out.push([f, was && [was.q, was.u], [q, u]]); }
  return [...out, ...left.map(i => [i.f, [i.q, i.u], null])];
}
// Nothing, if it is just what the recipe says
export const mixOf = (r, items, serves) => { const mix = { items, serves }; return serves !== (r.serves || 1) || changes(r, mix).length ? mix : null; };

export const entryFood = e => (e.f ? S.foodById(e.f) : null);
export const entryName = e => (e.f ? label(entryFood(e)) || e.name || 'Deleted food' : e.name || 'Quick entry');
export const entryN = e => e.n || nutOf(entryFood(e), e.g);
export const entryAmount = e => (e.q == null ? '' : amount(e.q, e.u));
export const isWater = e => e.f === 'c18066';
const parts = list => list.map(e => ({ n: entryN(e), name: entryName(e) }));
export const totals = list => addUp(parts(list));
export const dayTotals = date => S.fromDay(date, 'sum', () => { const l = S.mealsOn(date), eaten = l.filter(e => !e.plan), plan = l.filter(e => e.plan), sum = totals(eaten); sum.n.wat += S.day(date).water || 0; for (const [c, x] of Object.values(S.day(date).supps || {})) for (const k in x || {}) if (k in sum.n) sum.n[k] += x[k] * c; return { list: l, eaten, plan, ...sum, planned: totals(plan).n }; });   // Glasses and supplements you ticked count too
export const water = date => (S.day(date).water || 0) + S.mealsOn(date).filter(e => isWater(e) && !e.plan).reduce((a, e) => a + e.g, 0);
export const isFuture = date => date > ymd();
export { inMeal, low, mealChoices, mealFor, mealName, mealNow, mealsList, nextMeal } from './meals.js';

// ---------- What you ate before ----------
export const { lastUse } = S;
export function often(mealId, max = 8) {                                            // Weighted towards this meal and the last weeks
  return S.fromMeals('often:' + mealId, () => { const now = Date.now(), n = new Map(); for (const [date, list] of S.loggedDays()) { const age = (now - fromYmd(date)) / 864e5; if (age > 90) continue; for (const e of list.values()) { const id = e.f ? 'f:' + e.f : e.r ? 'r:' + e.r : null; if (id && !e.plan) n.set(id, (n.get(id) || 0) + (mealId && e.meal === mealId ? 4 : 1) * (age < 14 ? 2 : 1)); } } return [...n].sort((a, b) => b[1] - a[1]).map(x => x[0]); }).slice(0, max);
}
export const startAmount = f => { const l = lastUse().get(f.id); if (l && units(f).some(x => x[0] === l.u)) return { q: l.q, u: l.u, last: true, ...(f.recipe && l.mix && { mix: l.mix, from: l.date }) }; if (f.recipe) return { q: 1, u: 'portion' }; const p = f.por?.[0]; return f.u === 'pc' ? { q: 1, u: base(f) } : p ? { q: 1, u: p[0] } : { q: 100, u: f.u || 'g' }; };

// ---------- Making log entries ----------
let tick = 0;
export function entry({ date, meal, f, r, q, u, plan, mix }) {
  const food = f ? S.foodById(f) : recipeFood(S.recipe(r), mix), g = toG(food, q, u), e = { id: uid('m'), date, meal, at: Date.now() + (tick = (tick + 1) % 1000) / 1000, q, u, g };
  if (f) e.f = f; else { e.r = r; e.name = food.name; e.n = nutOf(food, g); if (mix) e.mix = mix; }
  if (plan || isFuture(date)) e.plan = true;
  return e;
}
export const resize = (e, q, u, mix = e.mix) => { const { n, mix: _, ...x } = e; if (e.f) return { ...x, q, u, g: toG(S.foodById(e.f), q, u) }; const r = S.recipe(e.r), food = r && recipeFood(r, mix), was = e.g || 1, g = food ? toG(food, q, u) : u === e.u ? (e.g * q) / (e.q || 1) : q; return { ...x, q, u, g, ...(mix && { mix }), n: food ? nutOf(food, g) : scale(e.n, g / was) }; };
export const copyTo = (e, date, meal, plan) => { const { id, updated, created, sample, o, plan: _, ...x } = e; return { ...x, id: uid('m'), date, meal: meal || e.meal, at: Date.now() + (tick = (tick + 1) % 1000) / 1000, ...(plan || isFuture(date) ? { plan: true } : {}) }; };

// ---------- Targets ----------
export const body = () => S.getKV('body') || {};
export const TARGET0 = { kcal: 2000, p: 100, c: 235, f: 67, fib: 25 };
export const saved = () => S.getKV('targets');
// Your weight for anything counted per kilogram: the latest weigh-ins if there are any, or else what you typed for the targets.
export const bodyKg = () => { const l = S.weights().slice(-7).map(e => e.kg).sort((a, b) => a - b); return l.length ? l[l.length >> 1] : body().weight; };
// What you measure your day against: calories and macros ('all'), only protein ('p'), or nothing ('none'). Without an answer yet it is ''.
const useOf = t => t?.use || (t?.kcal > 0 ? 'all' : '');
// Targets as they were on a date. Each change is kept with its first day, so last month is measured against last month's numbers.
const PARTS = ['kcal', 'p', 'c', 'f', 'fib', 'water', 'extra', 'use'];
const savedOn = date => { const now = saved(), log = S.getKV('targetLog'); if (!now || !log?.length) return now; const x = log.filter(y => y.from <= date).pop() || log[0]; return { ...now, use: undefined, ...x }; };
export function saveTargets(t) {
  const old = saved(), today = ymd(), only = (x, from) => ({ from, on: today, ...Object.fromEntries(PARTS.map(k => [k, x[k]])) }), first = '0000-01-01', log = S.getKV('targetLog') || (old?.kcal > 0 && !old.sample ? [{ ...only(old, first), on: null }] : []), kept = log.filter(x => x.from < today && x.on !== today);
  S.setKV('targetLog', [...kept, only(t, kept.length ? today : first)]); S.setKV('targets', t);
}
export const trained = date => S.keep('trained', ['sessions'], () => new Set(S.sessions().map(s => ymd(s.start)))).has(date) || (date === ymd() && !!S.active());
// "set" says whether there is a target for calories. Whatever has none is left out, so the page of a day asks for each by itself.
export function targets(date = ymd()) {
  const t = savedOn(date), sex = body().sex, water = t?.water || (sex === 'f' ? 1600 : 2000), use = useOf(t);
  if (use === 'p' && t.p > 0) return { water, set: false, use, p: t.p };
  if (use !== 'all' || !(t.kcal > 0)) return { water, set: false, use: use && 'none' };
  const extra = t.extra && trained(date) ? t.extra : 0;
  return { ...t, use, water, set: true, extra, c: t.c + extra, kcal: t.kcal + extra * 4 };
}
export const FLOOR = 1200;
export const ACTIVITY = [[1.2, 'Mostly sitting, little training'], [1.4, 'Sitting job, 2 to 3 workouts a week'], [1.55, 'Sitting job, 4 to 6 workouts a week'], [1.75, 'On your feet all day, and training'], [1.95, 'Physical job and hard training']];
export const AIMS = [['lose', 'Lose fat', -0.5], ['slow', 'Lose fat slowly', -0.25], ['keep', 'Stay the same', 0], ['gain', 'Build muscle', 0.2], ['bulk', 'Build muscle faster', 0.35]];
// Protein goes by your weight, or by a reference weight for your height once the BMI is over 30.
const refKg = (kg, cm) => { const m2 = (cm / 100) ** 2; return m2 && kg / m2 > 30 ? 27 * m2 : kg; };
export const proteinFor = (kg = bodyKg()) => (kg ? Math.round((refKg(kg, body().height || 0) * (body().pkg || 1.8)) / 5) * 5 : 0);
// Mifflin-St Jeor for resting needs, times activity, plus or minus what your aim asks for: 1% of body weight a week is about 1,100 kcal a day per 100 kg.
export function calc({ sex, age, height, weight, activity, aim, pkg, fpct }) {
  const rest = 10 * weight + 6.25 * height - 5 * age + (sex === 'f' ? -161 : 5), burn = rest * activity, rate = AIMS.find(a => a[0] === aim)[2], want = burn + (rate / 100) * weight * 1100, floor = Math.max(rest, FLOOR), kcal = Math.round(Math.max(want, floor) / 10) * 10;
  const ref = refKg(weight, height), r5 = x => Math.round(x / 5) * 5, p = r5(ref * pkg), fib = Math.min(35, Math.max(25, r5((kcal * 13) / 1000))), f = r5(Math.max((kcal * fpct) / 900, ref * 0.7)), c = Math.max(0, r5((kcal - 4 * p - 9 * f - 2 * fib) / 4));
  return { kcal, p, c, f, fib, rest: Math.round(rest), burn: Math.round(burn), week: (rate / 100) * weight, floored: want < floor, ref: Math.round(ref), water: sex === 'f' ? 1600 : 2000 };
}

// ---------- Daily goals for every nutrient. Yours first, then the reference value for your sex. ----------
export function goal(k, date) {
  const x = NUTRIENTS[k], t = targets(date), own = saved()?.own?.[k], sex = body().sex, kcal = t.kcal || (sex === 'f' ? 2000 : sex === 'm' ? 2500 : 2200);
  if (['kcal', 'p', 'c', 'f', 'fib'].includes(k) && t[k] > 0) return { v: t[k], own: true };
  if (own) return { v: own, own: true, limit: !!(x.limit || x.limitPct) };
  if (x.limitPct) return { v: (kcal * x.limitPct) / 900, limit: true };
  if (x.limit) return { v: x.limit, limit: true };
  if (x.pct) return { v: (kcal * x.pct) / 900 };
  if (x.perMJ) return { v: (x.perMJ * kcal * KJ) / 1000 };
  if (x.goal) return { v: sex === 'f' ? x.goal[1] : sex === 'm' ? x.goal[0] : Math.max(...x.goal) };
  return null;
}
export const fmtN = (k, v) => { const x = NUTRIENTS[k]; if (v == null) return '–'; const d = v >= 100 ? 0 : x.dec ?? (x.unit === 'g' || v >= 10 ? (v < 10 ? 1 : 0) : 1); return (v >= 1000 ? Math.round(v).toLocaleString('en-GB') : trim(v, d)); };
export const withUnit = (k, v) => (k === 'wat' && v >= 1000 ? `${trim(v / 1000, 1)} l` : `${fmtN(k, v)} ${k === 'wat' ? 'ml' : NUTRIENTS[k].unit}`);
// The EU rules for labels: 15% of the reference value per 100 g (7.5% for drinks) counts as a source, twice that as high.
const NRV = { va: 800, vd: 5, ve: 12, vk: 75, vc: 80, b1: 1.1, b2: 1.4, b3: 16, b5: 6, b6: 1.4, b9: 200, b12: 2.5, ca: 800, fe: 14, mg: 375, ph: 700, k: 2000, zn: 10, cu: 1, mn: 2, se: 55, io: 150 };
export function claims(f) {
  if (!f?.n || f.u === 'pc') return [];
  const n = f.n, out = [], k = f.u === 'ml' ? 0.075 : 0.15;
  if (n.p * 4 >= (n.kcal || 0) * 0.2 && n.p >= (f.u === 'ml' ? 3 : 8)) out.push('protein');
  if (n.fib >= 6 && f.u !== 'ml') out.push('fibre');
  if ((n.epa || 0) >= 0.08) out.push('omega-3');
  return [...out, ...Object.keys(NRV).filter(x => n[x] >= NRV[x] * k * 2).sort((a, b) => n[b] / NRV[b] - n[a] / NRV[a]).slice(0, 6).map(x => NUTRIENTS[x].name.replace(/^[A-Z](?=[a-z]+ ?)/, c => c.toLowerCase()).replace(/^vitamin/, 'vitamin').replace(/ \(.*\)/, ''))];
}
// The foods that bring the most of a nutrient in a normal portion.
export const bestSources = (k, max = 10) => S.visible('foods', S.foods()).filter(f => (!f.brand || S.isMine(f)) && f.n[k] > 0 && f.u !== 'pc' && !f.est?.includes(k) && !['sauce', 'supp'].includes(f.cat) && !(f.n.alc > 1) && !/, dry$|flour|, raw$|energy drink/i.test(f.name.replace(/^(Egg|Salmon|Spinach|Carrot|Broccoli|Cauliflower|Mackerel|Herring), raw$/, ''))).map(f => { const [u, g] = f.por?.[0] || [f.u, 100]; return { f, u, g, v: nutOf(f, g)[k] }; }).sort((a, b) => b.v - a.v).slice(0, max);

// ---------- Shopping: cooked foods are bought raw or dry ----------
const RAW = Object.fromEntries(`c20003 c20091,c20350 c20057,c20017 c20016,c20027 c20059,c20021 c20020,c20002 c20053,c20320 c20061,c20125 c20056,c20332 c20166,c20299 c20279,c4003 c4008,c4026 c4008,c4102 c4101,s20445 c9100,s20037 c9102,s20010 s20009,c9331 c9330,c9322 c9321,c9691 c9690,c9683 c9681,c9341 c9340,c9811 c9810,c9871 c9870,c9822 c9821,c9901 c9900,c20502 c20501,c20507 c20516,c20589 c20535,c20587 c20585,c20506 c20515,c36018 c36017,c36306 c36304,c36200 c36204,c6251 c6250,c6257 c6256,c6253 c6252,mbeeftwelvec mbeeftwelve,c6255 c6254,c21524 c21521,c40107 c40106,c9105 c9101,c6100 c6103,c6230 c6231,s10043 s10024,c28203 c28204,c28101 c28100,c28010 c28001,s10220 s10219,c6520 c6521,c21503 c21502,c34002 c34001,c40116 c40111,c26230 c26036,c26023 c26043,c27014 c27009,c27004 c27003,c22010 c22000,c22014 c22000,c22505 c22000`.split(',').map(x => x.split(' ')));
// Grains and beans take up water but keep their calories, so those tell how much to buy. Meat and fish shrink by about a quarter.
const SHRINK = { veg: 1.1, meat: 1.35, fish: 1.2, dairy: 1 };
export function toBuy(f, g) { const a = S.foodById(f), b = S.foodById(RAW[f]); return b && a?.n.kcal > 0 ? [b.id, g * (SHRINK[a.cat] || Math.min(1.2, Math.max(0.3, a.n.kcal / b.n.kcal)))] : [f, g]; }

// ---------- Search ----------
const texts = new WeakMap();
const textOf = o => { let t = texts.get(o); if (!t) { t = ' ' + [label(o), o.pl, o.alt, ...(o.codes || [])].filter(Boolean).map(fold).join(' | '); texts.set(o, t); } return t; };
// What a plain word usually means, so "rice" starts with rice and not with rice cakes.
const PLAIN = Object.fromEntries(`rice ryz s20445,milk mleko c19041,egg eggs jajko jajka jajo jaja c22000,chicken kurczak kurczaka kura c36017,turkey indyk indyka c36304,bread chleb c7125,cheese ser sera c12736,flour maka maki c9436,oats oat oatmeal owsiane platki owsianka c32140,mince mielone s10219,pork wieprzowina s10024,protein bialko odzywka whey lwpc,yoghurt yogurt jogurt c19593,tea herbata c18154,coffee kawa c18151,potatoes potato ziemniaki kartofle pyry c4003,butter maslo c16400,oil olej c17130,apple apples jablko jablka c13039,tomato tomatoes pomidor pomidory c20385,fries frytki c4032,carrot carrots marchew marchewka marchewki c20009,rice ryzu s20445,cider cydr c5003,beer piwo c5001`.split(',').flatMap(l => { const w = l.split(' '), id = w.pop(); return w.map(x => [x, id]); }));
const starts = (n, f) => (!n.startsWith(f) ? 0 : /^[a-z0-9]/.test(n.slice(f.length)) ? 14 : 20);        // "Halfvolle melk" is milk, "Melkbroodjes" are not
const allWords = () => S.keep('words', ['foods', 'recipes'], () => vocabulary([...S.foods().values(), ...S.recipes().values()].map(textOf)));
// The answer has "said" when it is for another word than the one that was typed.
export function search(list, q, use = lastUse()) {
  const hits = find(list, textOf, q, allWords), slips = [...hits.values()].filter(h => h.slip).map(h => h.q), said = slips.length * 2 > hits.size ? slips.sort((a, b) => slips.filter(x => x === b).length - slips.filter(x => x === a).length)[0] : undefined, f0 = said || fold(q).trim(), plain = PLAIN[f0], meant = plain && list.find(o => o.id === plain);
  if (meant) hits.set(meant, { cut: 0, q: f0, slip: !!said });
  // The name counts more than other words for the same thing, and a whole word more than the start of one.
  const rank = (o, { cut, slip, q: f }) => { const n = fold(o.name), p = fold(o.pl), names = ` ${n} | ${p} | ${fold(o.brand)} ${n} `, t = textOf(o); return (n === f || p === f ? 40 : 0) + (starts(n, f) || starts(p, f) || (names.includes(' ' + f) ? 12 : t.includes(' ' + f) ? 5 : 0)) + (names.replace(/[,()]/g, ' ').includes(` ${f} `) ? 5 : 0) + (o === meant ? 60 : 0) - cut * 15 - (slip ? 8 : 0) + (use.has(o.id) ? 12 : 0) + (o.star ? 6 : 0) + (S.isMine(o) ? 5 : 0) + (o.top ? 14 : 0) - n.length / 40; };
  const out = [...hits].map(([o, h]) => [rank(o, h), o]).sort((a, b) => b[0] - a[0]).map(x => x[1]); if (said) out.said = said; return out;
}
// What kind of food a product's name sounds like: first from similar products, then from the plain foods. "Skyr pistacjowy" is a skyr.
const split = t => fold(t).split(/[^a-z0-9]+/).filter(w => w.length > 2), nameWords = new WeakMap(), wordsOf = f => { let w = nameWords.get(f); if (!w) nameWords.set(f, w = split(f.name)); return w; };
export function guessKinds(name, max = 3) {
  const words = split(name), score = new Map(), add = (id, x) => score.set(id, Math.max(score.get(id) || 0, x)); if (!words.length) return [];
  const all = [...S.foods().values()], plain = all.filter(o => !o.kind && !o.brand && o.n?.kcal != null), stem = w => w.slice(0, Math.max(4, w.length - 2));
  for (const f of all) if (f.kind && f.brand) { const own = wordsOf(f), hits = words.filter(w => own.some(x => stem(x) === stem(w) || x === w)); if (hits.length) add(f.kind, hits.length + (hits.includes(words[0]) ? 0.6 : 0)); }
  search(plain, words.join(' '), new Map()).slice(0, 3).forEach((o, i) => add(o.id, words.length + 0.5 - i * 0.1));
  if (words.length > 1) words.forEach((w, j) => search(plain, w, new Map()).slice(0, 2).forEach((o, i) => add(o.id, 1 + (j ? 0 : 0.3) - i * 0.1)));
  const best = Math.max(...score.values()); return [...score].filter(x => x[1] > best * 0.62).sort((a, b) => b[1] - a[1]).map(([id]) => S.foodById(id)).filter(Boolean).slice(0, max);
}
const ICON = [[/^egg|omelette|scrambled/i, 'egg'], [/beer/i, 'beer'], [/wine|cider/i, 'wine'], [/coffee|espresso|tea\b|cocoa|drinking choc/i, 'coffee'], [/^water|kombucha/i, 'glass'], [/banana/i, 'banana'], [/pizza/i, 'pizza'], [/soup|borscht|stock/i, 'soup'], [/salad|lettuce|rocket|leaves|coleslaw|spinach|kale|chard|sorrel/i, 'salad'], [/ice cream|sorbet/i, 'icecream'], [/orange|lemon|lime|grapefruit|mandarin/i, 'citrus'], [/cherr/i, 'cherry'], [/grape|berr|currant/i, 'grape'], [/chicken|turkey|duck|goose/i, 'chicken'], [/prawn|squid|mussel|surimi/i, 'shrimp'], [/popcorn/i, 'popcorn'], [/cake|brownie|tart|tiramisu|gingerbread|muffin/i, 'cake'], [/doughnut/i, 'donut'], [/candy|sweets|marzipan|halva|chocolate/i, 'candy'], [/croissant|brioche|challah/i, 'croissant'], [/parsley|dill|basil|mint|coriander|oregano|thyme|marjoram|bay|chives|herb/i, 'leaf']];
export const iconOf = f => (f.recipe || f.serves ? 'chef' : (!['meat', 'cold'].includes(f.cat) || /chicken|turkey|duck|goose/i.test(f.name) ? ICON.find(x => x[0].test(f.name) && !(f.cat === 'dish' && x[1] === 'chicken'))?.[1] : null) || CATS[f.cat]?.[1] || 'utensils');

// ---------- Weeks ----------
export const weekDates = date => { const s = weekStart(fromYmd(date)); return Array.from({ length: 7 }, (_, i) => { const d = new Date(s); d.setDate(d.getDate() + i); return ymd(d); }); };
