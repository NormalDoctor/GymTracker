// One month in figures: what you trained, lifted, ate and weighed. The picture of it is drawn in screens/recap.js.
import * as S from '../store.js';
import * as T from './train.js';
import * as W from './weight.js';
import { average, counted, period, shift } from './stats.js';
import { addDays, dow, fromYmd, plus, sum, ymd } from './util.js';

export const thisMonth = () => ymd().slice(0, 7);
export const move = (m, n) => shift(period('month', m + '-01'), n).from.slice(0, 7);
export const name = (m, year) => fromYmd(m + '-01').toLocaleDateString('en-GB', { month: 'long', ...(year ? { year: 'numeric' } : {}) });
const done = m => { const a = +fromYmd(m + '-01'), b = +fromYmd(move(m, 1) + '-01'); return S.sessions().filter(s => s.start >= a && s.start < b).reverse(); };
export const count = m => S.fromHistory('count ' + m, () => done(m).length);
export const first = () => { const l = S.sessions(), a = l.length ? ymd(l[l.length - 1].start) : ymd(), b = S.weights()[0]?.id || a; return (a < b ? a : b).slice(0, 7); };

// What weighs about as much. The names are read as "about as heavy as 4 city buses".
const THINGS = [[450, 'a grand piano', 'grand pianos'], [1200, 'a small car', 'small cars'], [6000, 'an elephant', 'elephants'], [12000, 'a city bus', 'city buses'], [84000, 'a locomotive', 'locomotives'], [180000, 'a jumbo jet', 'jumbo jets']];
export const likeness = kg => { const [w, one, many] = [...THINGS].reverse().find(t => kg >= t[0] * 1.8) || THINGS[0], n = Math.round(kg / w); return kg < 400 ? '' : n > 1 ? `${n} ${many}` : one; };

// The plate used most
const most = list => { const n = {}; for (const s of list) n[s.color] = (n[s.color] || 0) + 1; return Object.entries(n).sort((a, b) => b[1] - a[1])[0]?.[0] || 'steel'; };
export const color = m => S.fromHistory('color ' + m, () => most(done(m)));

export const recap = m => S.keep(`recap ${m} ${ymd()}`, ['sessions', 'exercises', 'workouts', 'meals', 'days', 'weights', 'foods', 'recipes', 'kv', 'settings'], () => make(m));
function make(m) {
  const p = period('month', m + '-01'), list = done(m), old = done(move(m, -1)), today = ymd(), now = m === thisMonth(), upTo = p.to < today ? p.to : today, days = p.days.filter(d => d <= upTo).length;
  const weeks = []; for (let a = p.from; a <= upTo; a = plus(a, 7 - dow(fromYmd(a)))) { const b = plus(a, 6 - dow(fromYmd(a))), to = b < p.to ? b : p.to; weeks.push({ from: a, to, list: list.filter(s => ymd(s.start) >= a && ymd(s.start) <= to) }); }
  // Records: the best of every exercise, your favourites and the big lifts first
  const all = list.flatMap(s => T.sessionRecords(s)), best = new Map(); for (const r of all) { const o = best.get(r.ex); if (!o || (r.k !== 'e' && !(o.k === r.k && (r.k === 'help' ? r.v > o.v : r.v < o.v)))) best.set(r.ex, r); }
  const rank = r => { const e = S.exercise(r.ex); return (e?.star ? 4 : 0) + (T.BIG3.includes(r.ex) ? 3 : 0) + (r.old ? Math.min(1, Math.abs(r.v / r.old - 1)) : 0); };
  const sets = T.muscleSets(list), per = Math.max(1, days / 7), muscles = Object.fromEntries(Object.entries(sets).map(([k, v]) => [k, v / per]));
  const eaten = counted(p.days), food = eaten.length >= 3 ? { days: eaten.length, ...average(eaten).n } : null;
  const kg = W.trend().filter(x => x.d >= p.from && x.d <= p.to), weight = kg.length > 1 ? { from: W.trendOn(p.from) ?? kg[0].t, to: kg[kg.length - 1].t } : kg.length ? { to: kg[0].t } : null;
  return { m, now, days, list, weeks, before: old.length, volume: sum(list.map(T.volume)), sets: sum(list.map(T.setCount)), time: sum(list.map(T.duration)), records: all.length, best: [...best.values()].sort((a, b) => rank(b) - rank(a)), muscles, food, weight, color: most(list) };
}
// The last month is worth a line on Today for a week, until you have seen it.
export function fresh() {
  if (!S.feature('recap')) return null; const d = new Date(), last = addDays(d, 1).getDate() === 1, m = last ? thisMonth() : d.getDate() <= 7 ? move(thisMonth(), -1) : null;
  return m && S.getKV('recapSeen') !== m && count(m) > 1 ? m : null;
}
