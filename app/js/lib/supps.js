// Supplements to tick off. Kept as kv "supps": [{ id, name, dose, times, when: 'all' | 'train' | 'days', days, n: { nutrient: amount per dose }, since }].
// What you took is in the day itself, day.supps = { id: [how often, nutrients per dose] }, so a later change leaves the past alone.
import * as S from '../store.js';
import * as T from './train.js';
import { trained } from './food.js';
import { addDays, dow, fromYmd, uid, ymd } from './util.js';

export const list = () => (S.feature('supps') && S.getKV('supps')) || [];
const training = date => trained(date) || (date >= ymd() && !!T.plannedOn(fromYmd(date))?.workout);
export const dueOn = date => list().filter(s => date >= s.since && (s.when === 'train' ? training(date) : s.when === 'days' ? s.days.includes(dow(fromYmd(date))) : true));
export const taken = (date, id) => S.day(date).supps?.[id]?.[0] || 0;
export const full = (date, s) => taken(date, s.id) >= s.times;
export function take(date, s, n) {
  const { supps, ...d } = S.day(date), all = { ...supps }; if (n > 0) all[s.id] = [n, s.n && Object.keys(s.n).length ? s.n : 0]; else delete all[s.id];
  S.save('days', { ...d, ...(Object.keys(all).length ? { supps: all } : {}) });
}
export const tap = (date, s) => take(date, s, full(date, s) ? 0 : taken(date, s.id) + 1);
export const save = s => { const l = S.getKV('supps') || [], id = s.id || uid('su'), x = { times: 1, when: 'all', days: [0, 1, 2, 3, 4, 5, 6], since: ymd(), ...s, id }; S.setKV('supps', l.some(y => y.id === id) ? l.map(y => (y.id === id ? x : y)) : [...l, x]); return x; };
export const remove = id => S.setKV('supps', (S.getKV('supps') || []).filter(s => s.id !== id));
// How regularly: of the last 30 days it was due, how many are ticked. Today only counts once it's done.
export function record(s, days = 30) {
  let due = 0, done = 0, run = 0, open = true; const dots = [];
  for (let i = 0; i < days; i++) { const d = ymd(addDays(new Date(), -i)); if (d < s.since && !taken(d, s.id)) continue; const is = d < s.since || dueOn(d).some(x => x.id === s.id), ok = full(d, s); if (!is || (i === 0 && !ok)) continue; due++; if (ok) { done++; if (open) run++; } else open = false; dots.unshift(ok); }
  return { due, done, run, dots };
}
