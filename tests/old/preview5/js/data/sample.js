// Sample data, built around today's date. Workouts: ten weeks of Upper Lower with a lighter week, plus one Polish exercise.
import * as S from '../store.js';
import * as T from '../lib/train.js';
import * as F from '../lib/food.js';
import { addDays, midnight, weekStart, ymd } from '../lib/util.js';

// Starting weight for each lift. From there every session adds a rep here and there, and weight once all sets reach the top of the range.
const LIFTS = {
  'bench-press': 77.5, 'barbell-row': 67.5, 'incline-db-press': 24, 'lat-pulldown': 57.5, 'lateral-raise': 8, 'ez-bar-curl': 27.5, 'skull-crusher': 27.5, 'back-squat': 100, 'romanian-deadlift': 82.5, 'walking-lunge': 16, 'leg-extension': 50, 'standing-calf-raise': 75,
  'overhead-press': 45, 'db-bench-press': 28, 'seated-cable-row': 57.5, 'face-pull': 22.5, 'hammer-curl': 12, 'triceps-pushdown': 32.5, deadlift: 125, 'front-squat': 67.5, 'hip-thrust': 100, 'lying-leg-curl': 37.5, 'seated-calf-raise': 42.5,
};
// A small repeatable random generator, so the sample looks the same every time.
const rng = seed => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

export async function addSample() {
  const rand = rng(20261225), now = new Date(), week0 = weekStart(now), sessions = [], runWeek = 6, state = {};
  const from = ymd(addDays(week0, -(runWeek - 1) * 7));
  const custom = { id: 'sample-pause-squat', name: 'Przysiad z pauzą', type: 'wr', eq: 'bar', main: ['quads', 'glutes'], help: ['hamstrings', 'abs'], steps: ['Zejdź w dół jak w zwykłym przysiadzie.', 'Zatrzymaj się na dole na dwie sekundy.', 'Wstań dynamicznie.'], cue: '', notes: 'Pas od 80 kg. Stopy odrobinę szerzej niż zwykle.', custom: true, sample: true, created: Date.now(), updated: Date.now() };
  const plan = { 0: 'upper-a', 1: 'lower-a', 3: 'upper-b', 4: 'lower-b' };
  for (let k = -9; k <= 0; k++) {
    const wk = k + 9, inRun = k + runWeek, light = inRun === 4;
    for (const [d, id] of Object.entries(plan)) {
      const day = addDays(week0, k * 7 + +d); if (day >= midnight(now)) continue;
      if ((k === -7 && +d === 4) || (k === -3 && +d === 1) || (k === -9 && +d === 0)) continue;            // life happens
      const w = S.workout(id); if (!w) continue;
      const start = new Date(day); start.setHours(+d === 4 ? 17 : 18, 5 + Math.floor(rand() * 40));
      let t = start.getTime() + 6 * 60000;
      const items = w.items.map((it, n) => {
        const ex = S.exercise(it.ex), step = ex.eq === 'db' ? 2 : 2.5, sets = [], big = ['back-squat', 'deadlift', 'bench-press', 'overhead-press'].includes(it.ex), { min = 8, max = 12 } = it.sets[0];
        const now = state[it.ex] = state[it.ex] || { w: LIFTS[it.ex] || 0, r: it.sets.map((_, i) => Math.max(min, max - 1 - i - Math.floor(rand() * 2))) };
        if (!light) {
          if (now.r.every(r => r >= max) && ex.type !== 'bw') { now.w += step; now.r = now.r.map((_, i) => Math.max(min, min + 1 - i)); }
          else now.r = now.r.map((r, i) => Math.min(ex.type === 'bw' ? 14 : max, Math.max(min - 1, r + (rand() < (i ? 0.52 : big ? 0.45 : 0.34) ? 1 : rand() < 0.16 ? -1 : 0))));
        }
        const kg = light ? Math.round((now.w * 0.85) / step) * step : now.w;
        if (n === 0 && ex.type === 'wr') sets.push({ id: `${k}${d}${n}w1`, k: 'warm', w: Math.round((kg * 0.5) / 2.5) * 2.5, r: 6, done: true }, { id: `${k}${d}${n}w2`, k: 'warm', w: Math.round((kg * 0.75) / 2.5) * 2.5, r: 3, done: true });
        const count = light ? Math.max(2, Math.ceil(it.sets.length * 0.6)) : it.sets.length;
        for (let i = 0; i < count; i++) sets.push({ id: `${k}${d}${n}${i}`, k: 'work', w: ex.type === 'bw' ? null : kg, r: light ? min : now.r[i], done: true });
        t += sets.length * (it.rest + 45) * 1000 * (it.group ? 0.62 : 0.9) * (0.88 + rand() * 0.28);
        return { id: `it${k}${d}${n}`, ex: it.ex, name: ex.name, group: it.group, rest: it.rest, note: '', sets };
      });
      if (id === 'lower-a' && k % 3 === 0) items.push({ id: `it${k}${d}p`, ex: custom.id, name: custom.name, group: null, rest: 150, note: '', sets: [0, 1, 2].map(i => ({ id: `${k}${d}p${i}`, k: 'work', w: Math.round((70 + wk * 1.2) / 2.5) * 2.5, r: 5, done: true })) });
      sessions.push({ id: `sample-${k}-${d}`, name: w.name, color: w.color, workoutId: id, ref: inRun >= 1 ? { p: 'upper-lower', from, week: inRun, day: +d } : null, deload: light, start: start.getTime(), end: Math.round(t), note: k === -1 && +d === 0 ? 'Slept badly, still a good one.' : '', items, sample: true, created: start.getTime(), updated: Math.round(t) });
    }
  }
  await S.saveMany('exercises', [custom]);
  await S.saveMany('sessions', sessions);
  if (!T.current()) S.setKV('activeProgram', { id: 'upper-lower', start: from, sample: true });
}

// Eleven weeks of meals up to today, the next days planned, targets, one own food, one own recipe, a shopping list and body weight.
export async function addFoodSample() {
  const rand = rng(777), today = ymd(), mark = { sample: true, created: Date.now(), updated: Date.now() }, pick = a => a[Math.floor(rand() * a.length)];
  const bread = { id: 'sample-bread', name: 'Chleb z piekarni na rogu', brand: '', cat: 'bread', u: 'g', por: [['kromka', 45]], n: { kcal: 238, f: 1.4, sat: 0.3, c: 45, sug: 2.1, fib: 6.2, p: 8.1, salt: 1.2 }, photos: [], notes: 'Żytni na zakwasie. Kroić grubo.', custom: true, ...mark };
  const cake = { id: 'sample-pancakes', name: 'Naleśniki babci z twarogiem', color: 'red', serves: 4, time: 40, tags: ['breakfast', 'veg', 'polish'], items: [['c9436', 250, 'g'], ['c19041', 500, 'ml'], ['c22000', 2, 'medium'], ['c17130', 2, 'tbsp'], ['ltwp', 400, 'g'], ['lsky', 100, 'g'], ['c31008', 2, 'tbsp']].map(([f, q, u], i) => ({ id: 'sp' + i, f, q, u, note: '' })), steps: ['Zmiksuj mąkę, mleko, jajka i łyżkę oleju. Odstaw na 20 minut.', 'Smaż cienkie naleśniki na odrobinie oleju.', 'Rozetrzyj twaróg ze skyrem i miodem, nałóż i zwiń.'], notes: '', link: '', photos: [], cooked: null, custom: true, ...mark };
  await S.saveMany('foods', [bread]); await S.saveMany('recipes', [cake]);
  if (!F.saved()) { const body = { sex: 'm', age: 32, height: 181, weight: 82, activity: 1.55, aim: 'gain', pkg: 1.8, fpct: 30, sample: true }, t = F.calc(body); S.setKV('body', body); S.setKV('targets', { mode: 'calc', kcal: t.kcal, p: t.p, c: t.c, f: t.f, fib: t.fib, water: 2500, extra: 50, sample: true }); }
  const out = await meals(-76, 5); if (!S.weights().length) await addWeights();
  const list = [['Ręczniki papierowe', 'other', ''], ['Kawa ziarnista', 'drink', '1 paczka']].map(([name, cat, note], i) => ({ id: 'ss' + i, name, cat, note, done: false, at: i, ...mark }));
  const need = new Map(); for (const e of out) if (e.plan && e.date > today && e.r) { const r = S.recipe(e.r); for (const i of r.items) if (i.f && ['veg', 'meat', 'fish', 'fruit', 'dairy'].includes(S.foodById(i.f).cat)) need.set(i.f, (need.get(i.f) || 0) + (F.itemG(i) * e.g) / F.recipeInfo(r).g); }
  let n = 2; for (const [f, g] of [...need].slice(0, 16)) { const x = S.foodById(f); list.push({ id: 'ss' + n, f, g, name: x.name, cat: x.cat, from: 'plan', done: n < 5, at: n++, ...mark }); }
  await S.saveMany('shopping', list);
}
// The meals of the days from "from" to "to", counted from today. Days that already have something are left alone.
async function meals(from, to) {
  const rand = rng(777), today = ymd(), mark = { sample: true, created: Date.now(), updated: Date.now() }, pick = a => a[Math.floor(rand() * a.length)];
  const R = (r, q = 1) => ({ r, q, u: 'portion' }), I = (f, q, u) => ({ f, q, u });
  const early = [() => [R('oats-skyr'), I('c18151', 1, 'cup')], () => [R('jajecznica'), I('sample-bread', 1, 'kromka'), I('c13021', 1, 'piece'), I('c18151', 1, 'cup')], () => [R('twarozek'), I('c13039', 1, 'medium'), I('c18154', 1, 'cup')], () => [R('overnight-oats'), I('c18151', 1, 'cup')]];
  const noon = [() => [R('chicken-rice-broccoli', pick([1, 1, 1.5]))], () => [R('turkey-buckwheat'), I('c13039', 1, 'medium')], () => [R('tuna-pasta')], () => [R('chicken-curry')]];
  const late = [() => [R('baked-salmon')], () => [R('chilli')], () => [I('sample-bread', 3, 'kromka'), I('c28902', 4, 'slice'), I('c12736', 2, 'slice'), I('c16400', 2, 'tsp'), I('c20385', 1, 'medium'), I('s11941', 2, 'medium')], () => [R('goulash')], () => [R('golabki', 1.5)], () => [R('shakshuka'), I('sample-bread', 2, 'kromka')]];
  const small = [() => [I('lwpc', 1, 'scoop'), I('c19041', 300, 'ml'), I('c13005', 1, 'medium')], () => [I('c15000', 1, 'handful'), I('c13039', 1, 'medium')], () => [R('skyr-granola')], () => [I('c31074', 4, 'square'), I('c13024', 2, 'piece')], () => [R('banana-shake')], () => [R('cottage-tomato')]];
  const treat = [[I('c25404', 2, 'slice'), I('c25404', 1, 'slice'), I('c5001', 1, 'bottle')], [I('c25428', 1, 'piece')], [I('c23001', 1, 'slice'), I('c18151', 1, 'cup')]];
  const out = [], days = [], had = new Set([...S.allMeals().values()].map(e => e.date)), put = (date, meal, list, h, plan) => list.forEach((x, i) => { const e = F.entry({ date, meal, ...x, plan }), at = midnight(new Date(date + 'T12:00')).getTime() + h * 36e5 + i * 6e4; out.push({ ...e, id: `sm-${date}-${out.length}`, at, ...mark }); });
  for (let k = from; k <= to; k++) {
    const d = addDays(new Date(), k), date = ymd(d), wd = (d.getDay() + 6) % 7, a = Math.floor(rand() * 4), b = Math.floor(rand() * 4), c = Math.floor(rand() * 6), s = Math.floor(rand() * 6), future = k > 0;
    if (k === -13 || k === -38 || k === -39 || had.has(date)) continue;          // Some days nobody logged
    put(date, 'breakfast', k === -5 ? [{ r: 'sample-pancakes', q: 1.5, u: 'portion' }, I('c18151', 1, 'cup')] : early[k === 0 ? 0 : a](), 7.6, future);
    if (k <= 4) put(date, 'lunch', noon[k === 0 ? 0 : b](), 13, future);
    if (k === 0) { put(date, 'snacks', [I('c13005', 1, 'medium'), I('c15000', 1, 'handful')], 16); put(date, 'dinner', [R('goulash')], 19, true); days.push({ id: date, water: 1250, ...mark }); continue; }
    if (k <= 3) put(date, 'dinner', late[c](), 19.2, future);
    if (!future) { put(date, 'snacks', [...small[s](), ...(wd < 5 && rand() < 0.6 ? small[(s + 1) % 4]() : [])], 16.3); if (wd >= 5 && rand() < 0.75) put(date, 'snacks', pick(treat), 21); days.push({ id: date, water: 1500 + Math.floor(rand() * 5) * 250, ...mark }); }
  }
  await S.saveMany('meals', out); await S.saveMany('days', days.filter(d => !S.day(d.id).updated));
  return out;
}
// Sixteen weeks of body weight: slowly up, with the ups and downs of water and food, and days without the scale.
async function addWeights() {
  const rand = rng(4711), out = [], mark = { sample: true, created: Date.now(), updated: Date.now() }, notes = { '-1': 'Po świętach', '-33': 'Po weekendzie w górach' };
  let water = 0;
  for (let k = -112; k <= -1; k++) {
    const d = addDays(new Date(), k), wd = (d.getDay() + 6) % 7, base = k < -70 ? 82.6 - ((k + 112) / 42) * 1.9 : k < -56 ? 80.7 : 80.7 + ((k + 56) / 56) * 1.5; water = water * 0.55 + (rand() - 0.5) * 0.9 + (wd === 0 ? 0.35 : wd === 4 ? -0.15 : 0);
    if (rand() < (wd >= 5 ? 0.55 : 0.28) && k !== -1) continue;
    const id = ymd(d); out.push({ id, kg: Math.round((base + water + (k === -1 ? 0.5 : 0)) * 10) / 10, at: d.getTime(), ...(notes[k] ? { note: notes[k] } : {}), ...mark });
  }
  await S.saveMany('weights', out); S.setKV('weightGoal', { kg: 84, start: out.find(e => e.id >= ymd(addDays(new Date(), -56)))?.kg || 80.7, from: ymd(addDays(new Date(), -56)), sample: true });
}
// For a preview that still shows the sample from before there were statistics.
export async function addStatsSample() { await meals(-76, 0); if (!S.weights().length) await addWeights(); }
