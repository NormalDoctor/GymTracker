// Supplements: your stack. Kept as kv "supps":
// [{ id, name, dose, times, when: 'all' | 'train' | 'days', days, n: { nutrient: amount per dose }, since, off: [[from, to]], quiet }].
// off: the days it was paused, the last one without a "to" as long as nobody knows when it ends. quiet: true keeps it out of the reminder.
// What you took is in the day itself, day.supps = { id: [how often, nutrients per dose] }, so a later change leaves the past alone.
import * as S from '../store.js';
import * as T from './train.js';
import { trained } from './food.js';
import { addDays, dow, fromYmd, plus, uid, weekStart, ymd } from './util.js';

export const list = () => (S.feature('supps') && S.getKV('supps')) || [];
const training = date => trained(date) || (date >= ymd() && !!T.plannedOn(fromYmd(date))?.workout);
export const pauseOn = (s, date = ymd()) => (s.off || []).find(([from, to]) => date >= from && (!to || date <= to)) || null;
export const due = (s, date) => date >= s.since && !pauseOn(s, date) && (s.when === 'train' ? training(date) : s.when === 'days' ? s.days.includes(dow(fromYmd(date))) : true);
export const dueOn = date => list().filter(s => due(s, date));
export const taken = (date, id) => S.day(date).supps?.[id]?.[0] || 0;
export const full = (date, s) => taken(date, s.id) >= s.times;
// What a day shows: whatever is due, and what you took although it isn't, or isn't any more.
export const onDay = date => list().filter(s => due(s, date) || taken(date, s.id));
export function take(date, s, n) {
  const { supps, ...d } = S.day(date), all = { ...supps }; if (n > 0) all[s.id] = [n, s.n && Object.keys(s.n).length ? s.n : 0]; else delete all[s.id];
  S.save('days', { ...d, ...(Object.keys(all).length ? { supps: all } : {}) });
}
export const tap = (date, s) => take(date, s, full(date, s) ? 0 : taken(date, s.id) + 1);
export const save = s => { const l = S.getKV('supps') || [], id = s.id || uid('su'), x = { times: 1, when: 'all', days: [0, 1, 2, 3, 4, 5, 6], since: ymd(), ...s, id }; S.setKV('supps', l.some(y => y.id === id) ? l.map(y => (y.id === id ? x : y)) : [...l, x]); return x; };
export const remove = id => S.setKV('supps', (S.getKV('supps') || []).filter(s => s.id !== id));

// ---------- Pausing. It leaves your list, and its record stays ----------
// Gives the pauses as they are after a change: until is the first day it counts again, or nothing if you don't know yet.
export function pauses(s, on, until = '') {
  const today = ymd(), off = s.off || [], now = pauseOn(s, today), rest = off.filter(x => x !== now), to = until > today ? plus(until, -1) : null;
  if (on) return [...rest, [now ? now[0] : today, to]];
  return now && now[0] < today ? [...rest, [now[0], plus(today, -1)]] : rest;
}

// ---------- The reminder ----------
// Afternoon and evening are the wrong time for these, so they stay out of a reminder then, until you say otherwise.
export const wakes = name => /(ca|co|ko)ff?e[iïí]n|guaran|pre-?\s?workout|przedtrening/i.test(name || '');
const late = () => { const { at } = S.settings().remind.supps; return at >= 14 * 60 || at < 4 * 60; };
export const quiet = s => s.quiet ?? (wakes(s.name) && late());
export const openOn = date => dueOn(date).filter(s => !quiet(s) && !full(date, s));
export const takeThese = (date, ids) => list().forEach(s => ids.includes(s.id) && !full(date, s) && take(date, s, s.times));

// How regularly: of the last 30 days it was due, how many are ticked. Today only counts once it's done.
export function record(s, days = 30) {
  let count = 0, done = 0, run = 0, open = true; const dots = [];
  for (let i = 0; i < days; i++) { const d = ymd(addDays(new Date(), -i)); if (d < s.since && !taken(d, s.id)) continue; const is = d < s.since || due(s, d), ok = full(d, s); if (!is || (i === 0 && !ok)) continue; count++; if (ok) { done++; if (open) run++; } else open = false; dots.unshift(ok); }
  return { due: count, done, run, dots };
}
export const week = date => { const mon = weekStart(fromYmd(date)); return Array.from({ length: 7 }, (_, i) => ymd(addDays(mon, i))); };
