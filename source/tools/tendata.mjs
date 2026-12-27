// Ten years of regular use: four workouts a week, about nine foods a day, water, five weigh-ins a week, plus own products, recipes, workouts and exercises.
// Runs inside the page. Returns what it made.
export const tenYears = async (years = 10) => {
  const S = await import('/js/store.js'), F = await import('/js/lib/food.js'), U = await import('/js/lib/util.js');
  let seed = 99; const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }, pick = a => a[Math.floor(rand() * a.length)], days = Math.round(365.25 * years), today = new Date(), at = (k, h) => { const d = U.addDays(today, k); d.setHours(h, Math.floor(rand() * 50), 0, 0); return d; };
  await S.wipe(false); for (const k of ['seeded', 'seededFood', 'seededStats']) S.setKV(k, true);
  const cats = ['dairy', 'meat', 'bread', 'veg', 'sweet', 'drink'], foods = Array.from({ length: 300 }, (_, i) => { const p = Math.round(rand() * 25), c = Math.round(rand() * 60), f = Math.round(rand() * 20); return { id: 'f' + i, name: `Produkt ${i} ${pick(['naturalny', 'light', 'wiejski', 'premium', 'bio'])}`, brand: pick(['Piątnica', 'Mlekovita', 'Lidl', 'Biedronka', 'Sokołów', '']), cat: pick(cats), u: 'g', por: [['opakowanie', 150 + Math.round(rand() * 300)]], n: { kcal: p * 4 + c * 4 + f * 9, p, c, f, sat: f / 3, sug: c / 3, fib: 2, salt: .8 }, codes: rand() < .7 ? [String(5900000000000 + i * 10)] : [], photos: [], notes: '', custom: true, created: 1, updated: 1 }; });
  const presets = [...S.foods().values()].filter(f => !f.brand && f.n?.kcal).slice(0, 220).map(f => f.id), ids = [...foods.map(f => f.id), ...presets];
  await S.saveMany('foods', foods); await S.saveMany('recipes', Array.from({ length: 120 }, (_, i) => ({ id: 'r' + i, name: `Danie ${i}`, color: 'green', serves: 1 + (i % 4), time: 25, tags: ['dinner'], items: Array.from({ length: 6 + (i % 5) }, (_, j) => ({ id: `ri${i}-${j}`, f: pick(ids), q: 50 + Math.round(rand() * 200), u: 'g', note: '' })), steps: ['Pokrój wszystko.', 'Usmaż i dopraw.', 'Podaj.'], notes: '', link: '', photos: [], cooked: null, custom: true, created: 1, updated: 1 })));
  await S.saveMany('exercises', Array.from({ length: 40 }, (_, i) => ({ id: 'e' + i, name: `Ćwiczenie ${i}`, type: 'wr', eq: 'db', main: ['chest'], help: [], steps: ['Raz.', 'Dwa.'], notes: '', photos: [], custom: true, created: 1, updated: 1 })));
  const own = ['upper-a', 'lower-a', 'upper-b', 'lower-b'].map(id => S.workout(id)); await S.saveMany('workouts', Array.from({ length: 30 }, (_, i) => { const w = U.clone(own[i % 4]); return { ...w, preset: undefined, id: 'w' + i, name: `${w.name} ${i}`, created: 1, updated: 1 }; }));
  const plan = [0, 1, 3, 4], sessions = [], meals = [], water = [], weights = [], lifts = {}, usual = {};
  for (let k = -days; k <= 0; k++) {
    const d = U.addDays(today, k), date = U.ymd(d), wd = U.dow(d), week = Math.floor((k + days) / 7), away = week % 26 === 25;                       // two weeks off a year
    if (plan.includes(wd) && !away && rand() < .94 && k < 0) {
      const phase = Math.floor(week / 26), w = S.workout(`w${(phase * 4 + plan.indexOf(wd)) % 28}`), start = at(k, 17).getTime(); let t = start;
      const items = w.items.map((it, n) => { const ex = S.exercise(it.ex), base = lifts[it.ex] || (lifts[it.ex] = 30 + Math.floor(rand() * 60)), kg = Math.round((base + Math.sqrt(week) * 1.6 + (rand() - .5) * 5) / 2.5) * 2.5, sets = it.sets.map((s, i) => ({ id: `s${k}-${n}-${i}`, k: 'work', w: ex.type === 'bw' ? null : kg, r: 6 + Math.floor(rand() * 6), done: true, at: t += 15e4 })); return { id: `i${k}-${n}`, ex: it.ex, name: ex.name, group: it.group, rest: it.rest, note: rand() < .04 ? 'Bolał bark, lżej.' : '', sets }; });
      sessions.push({ id: `x${k}`, name: w.name, color: w.color, workoutId: w.id, ref: null, deload: false, start, end: t, note: rand() < .1 ? 'Dobry trening.' : '', items, created: start, updated: t });
    }
    if (rand() < .96) {
      const phase = Math.floor(week / 9), fav = usual[phase] || (usual[phase] = Array.from({ length: 28 }, () => pick(ids)));                         // what you eat changes every two months
      [['breakfast', 7, 3], ['lunch', 13, 2], ['dinner', 19, 2], ['snacks', 16, 2]].forEach(([meal, h, c]) => { for (let i = 0; i < c + (rand() < .3 ? 1 : 0); i++) { const r = meal === 'dinner' && i === 0 && rand() < .6, e = F.entry({ date, meal, ...(r ? { r: 'r' + Math.floor(rand() * 120), q: 1, u: 'portion' } : { f: pick(fav), q: 40 + Math.floor(rand() * 200), u: 'g' }) }), a = at(k, h).getTime(); meals.push({ ...e, id: `m${k}-${meal[0]}${i}`, at: a, created: a, updated: a }); } });
      water.push({ id: date, water: 1500 + Math.floor(rand() * 5) * 250, created: 1, updated: 1 });
    }
    if (rand() < .72) weights.push({ id: date, kg: Math.round((82 + 4 * Math.sin(k / 160) + (rand() - .5) * 1.4) * 10) / 10, at: at(k, 7).getTime(), created: 1, updated: 1 });
  }
  await S.saveMany('sessions', sessions); await S.saveMany('meals', meals); await S.saveMany('days', water); await S.saveMany('weights', weights);
  S.setKV('body', { sex: 'm', age: 33, height: 181, weight: 82, activity: 1.55, aim: 'gain', pkg: 1.8, fpct: 30 }); S.setKV('targets', { mode: 'typed', kcal: 2800, p: 150, c: 340, f: 90, fib: 35, water: 2500, extra: 0 }); S.setKV('weightGoal', { kg: 84, start: 80, from: U.plus(U.ymd(), -60) });
  await new Promise(r => setTimeout(r, 500)); const size = o => new Blob([JSON.stringify(o)]).size;
  return { sessions: sessions.length, sets: sessions.reduce((n, s) => n + s.items.reduce((m, i) => m + i.sets.length, 0), 0), meals: meals.length, water: water.length, weights: weights.length, MB: { sessions: +(size(sessions) / 1e6).toFixed(1), meals: +(size(meals) / 1e6).toFixed(1), weights: +(size(weights) / 1e6).toFixed(2) } };
};
