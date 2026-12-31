// What you ate over days, weeks and months: averages, hits, patterns, sources and what stands out. No screens in here.
import * as S from '../store.js';
import * as F from './food.js';
import { NUTRIENTS } from '../data/nutrients.js';
import { DOW_LONG, big, dow, fmtShort, fromYmd, gap, plus, sum, trim, weekStart, ymd } from './util.js';

// ---------- Periods ----------
const FIRST = { day: d => d, week: d => ymd(weekStart(fromYmd(d))), month: d => d.slice(0, 8) + '01' }, long = d => fromYmd(d).toLocaleDateString('en-GB', { month: 'long' });
export function period(kind, date = ymd()) {
  const from = FIRST[kind](date), D = fromYmd(from), to = kind === 'day' ? from : kind === 'week' ? plus(from, 6) : ymd(new Date(D.getFullYear(), D.getMonth() + 1, 0)), now = FIRST[kind](ymd());
  return { kind, from, to, days: Array.from({ length: gap(from, to) + 1 }, (_, i) => plus(from, i)), now: from === now };
}
export const shift = (p, n) => { if (p.kind !== 'month') return period(p.kind, plus(p.from, n * (p.kind === 'week' ? 7 : 1))); const D = fromYmd(p.from); return period('month', ymd(new Date(D.getFullYear(), D.getMonth() + n, 1))); };
// "This week" with "21 to 27 December" under it.
export function title(p) {
  const n = { day: () => gap(ymd(), p.from), week: () => gap(period('week').from, p.from) / 7, month: () => { const a = fromYmd(p.from), b = new Date(); return (a.getFullYear() - b.getFullYear()) * 12 + a.getMonth() - b.getMonth(); } }[p.kind](), a = fromYmd(p.from), b = fromYmd(p.to), y = a.getFullYear() === new Date().getFullYear() ? '' : ` ${a.getFullYear()}`;
  const sub = p.kind === 'day' ? `${a.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}${y}` : p.kind === 'week' ? `${a.getDate()}${a.getMonth() === b.getMonth() ? '' : ` ${long(p.from)}`} to ${b.getDate()} ${long(p.to)}${y}` : `${long(p.from)} ${a.getFullYear()}`;
  const head = { day: { 0: 'Today', '-1': 'Yesterday' }, week: { 0: 'This week', '-1': 'Last week' }, month: { 0: 'This month', '-1': 'Last month' } }[p.kind][n];
  return head ? [head, sub] : p.kind === 'month' ? [sub, ''] : p.kind === 'week' ? [`${a.getDate()}${a.getMonth() === b.getMonth() ? '' : ` ${a.toLocaleDateString('en-GB', { month: 'short' })}`} to ${fmtShort(b)}${y}`, `${-n} weeks ago`] : [sub, ''];
}
// A short name for a column under a chart: "14 Dec", "Dec".
export const tick = p => (p.kind === 'month' ? fromYmd(p.from).toLocaleDateString('en-GB', { month: 'short' }) : p.kind === 'week' ? fmtShort(fromYmd(p.from)) : fromYmd(p.from).toLocaleDateString('en-GB', { weekday: 'short' }));

// ---------- Days and averages ----------
export const dayStat = d => S.fromDay(d, 'stat', () => { const t = F.dayTotals(d); return { d, n: t.n, miss: t.miss, list: t.eaten, logged: t.eaten.length > 0, skip: !!S.day(d).skip, parts: F.energyParts(t.n), planned: t.planned }; });
// The days that count: something is logged and you didn't leave them out. Today isn't over yet, so it only counts when there is nothing else.
export function counted(days) { const today = ymd(), l = days.filter(d => d <= today).map(dayStat).filter(x => x.logged && !x.skip), past = l.filter(x => x.d < today); return past.length ? past : l; }
export function average(list) {
  const n = {}, miss = {}, c = list.length || 1;
  for (const k of F.KEYS) { n[k] = sum(list.map(x => x.n[k] || 0)) / c; miss[k] = list.some(x => x.miss[k]?.length); }
  return { n, miss, count: list.length };
}
export const goalOver = (list, k) => { const g = list.map(x => F.goal(k, x.d)?.v).filter(v => v > 0); return g.length ? sum(g) / g.length : F.goal(k)?.v || 0; };
// Your own target for a period, as the average of its days. The running period goes by what holds today, an earlier one by what held then. 0 is none.
export const targetOver = (p, list, k = 'kcal') => { const now = F.targets()[k] || 0; if (p.now && !now) return 0; const l = list.map(x => F.targets(x.d)[k]).filter(v => v > 0); return l.length ? sum(l) / l.length : p.now ? now : 0; };
// On how many of the days that had a goal it was reached: [2, 6]. 97% counts as reached. Each day has its own goal, unless you name one for all.
export const hits = (list, k, all) => { const l = list.map(x => [x.n[k], all || F.goal(k, x.d)?.v]).filter(x => x[1] > 0); return [l.filter(([v, g]) => v >= g * 0.97).length, l.length]; };
export const firstDay = () => S.fromMeals('firstDay', () => { let a = null; for (const [date, day] of S.loggedDays()) if ((!a || date < a) && [...day.values()].some(e => !e.plan)) a = date; return a; });

// ---------- Patterns ----------
// Averages for the days you had that meal.
export function byMeal(list) {
  const m = new Map(); for (const x of list) for (const id of new Set(x.list.map(e => e.meal))) { const t = F.totals(x.list.filter(e => e.meal === id)).n; if (!m.has(id)) m.set(id, []); m.get(id).push(t); }
  const order = [...new Set(list.flatMap(x => F.mealsList(x.d).map(y => y.id)))];
  return [...m].map(([id, l]) => ({ id, name: F.mealName(id), days: l.length, n: Object.fromEntries(['kcal', 'p', 'c', 'f', 'fib', 'alc'].map(k => [k, sum(l.map(t => t[k] || 0)) / l.length])) })).filter(x => x.n.kcal > 0 || x.n.p > 0).sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
}
export const byWeekday = list => Array.from({ length: 7 }, (_, i) => { const l = list.filter(x => dow(fromYmd(x.d)) === i); return { i, count: l.length, ...average(l) }; });
export function sources(list, k) {
  const m = new Map(); let all = 0;
  for (const x of list) { for (const e of x.list) { const v = F.entryN(e)[k] || 0; if (v <= 0) continue; const id = e.f || e.r || F.entryName(e), y = m.get(id) || { id, e, v: 0, times: 0 }; y.v += v; y.times++; m.set(id, y); all += v; } if (k === 'wat') all += S.day(x.d).water || 0; }
  return { all, list: [...m.values()].sort((a, b) => b.v - a.v) };
}
export const series = (kind, n, last) => Array.from({ length: n }, (_, i) => { const p = shift(last, i - n + 1), list = counted(p.days); return { p, list, ...average(list) }; });

// ---------- Vitamins, minerals, limits ----------
export const MICROS = ['fib', 'epa', 'ala', 'va', 'vd', 've', 'vk', 'vc', 'b1', 'b2', 'b3', 'b5', 'b6', 'b9', 'b12', 'ca', 'fe', 'mg', 'ph', 'k', 'zn', 'cu', 'mn', 'se', 'io'].filter(k => NUTRIENTS[k]);
export const LIMITS = ['salt', 'sat'];
export const share = (x, k) => { const g = F.goal(k, x.d)?.v; return g ? (x.n[k] || 0) / g : null; };

// ---------- What stands out, in a few plain lines. Each has a figure, a text, and maybe something to open. ----------
export function standouts(p, list, before) {
  const out = [], n = list.length, a = average(list), per = sum(list.map(x => x.n.kcal)) / (n || 1), sign = v => (v > 0 ? '+' : '−') + big(Math.abs(v)); if (!n) return out;
  const many = n > 1, add = (v, text, o = {}) => out.push({ v, text, ...o });
  const pt = targetOver(p, list, 'p'); if (pt && many) { const [h, of] = hits(list, 'p'); if (of) add(`${h} of ${of}`, h === of ? 'days reached the protein target. All of them.' : `days reached the protein target. The average is ${Math.round(a.n.p)} of ${Math.round(pt)} g.`, { k: 'p' }); }
  if (many && targetOver(p, list)) { const l = list.map(x => [x.n.kcal, F.targets(x.d).kcal]).filter(x => x[1] > 0); if (l.length) add(`${l.filter(([v, t]) => Math.abs(v - t) <= t * 0.1).length} of ${l.length}`, 'days came within 10% of the calorie target.', { k: 'kcal' }); }
  const split = (f, more, less) => { const x = list.filter(f), y = list.filter(z => !f(z)); if (x.length < 2 || y.length < 2) return; const d = average(x).n.kcal - average(y).n.kcal; if (Math.abs(d) >= per * 0.07 && Math.abs(d) >= 120) add(sign(d), `kcal on ${more}, compared with ${less}.`); };
  if (n >= 5) { split(x => dow(fromYmd(x.d)) >= 5, 'Saturdays and Sundays', 'other days'); split(x => F.trained(x.d), 'training days', 'rest days'); }
  if (many) { const s = [...list].sort((x, y) => y.n.kcal - x.n.kcal), hi = s[0], lo = s[n - 1]; if (hi.n.kcal - lo.n.kcal > per * 0.25) add(big(hi.n.kcal), `kcal on ${name(hi.d, p)}, the highest. The lowest was ${name(lo.d, p)} with ${big(lo.n.kcal)}.`, { d: hi.d }); if (lo.n.kcal < per * 0.45 && lo.n.kcal < 1100) add(big(lo.n.kcal), `kcal is all that is logged on ${name(lo.d, p)}. If something is missing there, the averages come out too low.`, { d: lo.d, skip: lo.d }); }
  const low = MICROS.filter(k => k !== 'fib' && !a.miss[k]).map(k => [k, a.n[k] / (goalOver(list, k) || 1)]).filter(x => x[1] < 0.7).sort((x, y) => x[1] - y[1])[0];
  if (low) { const best = F.bestSources(low[0], 12).map(x => x.f.name.split(',')[0]); add(`${Math.round(low[1] * 100)}%`, `of the goal for ${lower(NUTRIENTS[low[0]].name)}, the lowest of all. ${[...new Set(best)].slice(0, 3).join(', ')} hold the most.`, { k: low[0] }); }
  const salt = a.n.salt, lim = F.goal('salt')?.v; if (salt > lim * 1.15) add(`${trim(salt, 1)} g`, `salt a day, over the ${trim(lim, 1)} g limit.`, { k: 'salt' });
  const dose = protein(), meals = byMeal(list).filter(m => m.id !== 'snacks' && m.days >= Math.max(2, n * 0.4) && m.n.kcal > 150).sort((x, y) => x.n.p - y.n.p)[0]; if (many && meals && meals.n.p < dose * 0.6) add(`${Math.round(meals.n.p)} g`, `protein in ${F.low(meals.name)} on average. Muscles use about ${dose} g at a time, so there is room.`, { k: 'p' });
  const gone = p.days.filter(d => d < ymd() && d >= (firstDay() || '9') && !dayStat(d).logged).length; if (gone && p.kind !== 'day') add(String(gone), `${gone === 1 ? 'day has' : 'days have'} nothing logged. ${gone === 1 ? 'It is' : 'They are'} left out of the averages.`);
  return out;
}
const lower = s => s.replace(/^[A-Z](?=[a-z])/, c => c.toLowerCase());
export const name = (d, p) => (p.kind === 'month' ? fmtShort(fromYmd(d)) : DOW_LONG[dow(fromYmd(d))]);
// A good dose of protein for one meal: 0.4 g per kg of body weight.
export const protein = () => { const kg = F.bodyKg(); return kg ? Math.round(kg * 0.4) : 30; };
