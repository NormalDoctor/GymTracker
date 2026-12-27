// Training maths: previous values, records, suggested weights, plates, weekly sets, programs.
import * as S from '../store.js';
import { TYPES } from '../data/exercises.js';
import { DAY, addDays, clone, dow, fmtKm, fmtTime, fmtW, fromYmd, last, midnight, plural, sum, trim, uid, weekStart, ymd } from './util.js';

export const typeOf = ex => TYPES[ex?.type] || TYPES.wr;
export const isWork = s => s.k !== 'warm';
export const doneSets = it => it.sets.filter(s => s.done);
export const workSets = it => it.sets.filter(s => s.done && isWork(s));

// Estimated one-rep max (Epley). Past 12 reps the estimate means little, so there is none.
export const e1rm = (w, r) => (!w || !r || r > 12 ? 0 : r === 1 ? w : w * (1 + r / 30));
export const repMax = (max, r) => (r === 1 ? max : max / (1 + r / 30));                // The other way round: what you could lift r times
// Shown per exercise. On from the start for the three big lifts, off for everything else until you switch it on.
const BIG3 = ['bench-press', 'deadlift', 'back-squat'];
export const ormOn = ex => !!ex && (ex.type || 'wr') === 'wr' && S.feature('orm') && (ex.orm ?? BIG3.includes(ex.id));
// Your best estimate from the last 12 weeks, with the set it comes from.
export function currentMax(exId) {
  const since = Date.now() - 84 * DAY; let best = null;
  for (const { session, item } of itemsOf(exId)) if (session.start > since) for (const s of workSets(item)) { const e = e1rm(s.w, s.r); if (e > (best?.e || 0)) best = { e, set: s, at: session.start }; }
  return best;
}

// "80 kg × 8", "+10 × 6", "12 reps", "1:30", "5.2 km in 27:30"
export function setText(ex, s, unit = 'kg', withUnit = false) {
  const type = ex?.type || 'wr', u = withUnit ? ' ' + unit : '';
  if (type === 'wr') return s.w == null && s.r == null ? '' : `${fmtW(s.w || 0, unit)}${u} × ${s.r ?? 0}`;
  if (type === 'bw') return s.r == null ? '' : s.w ? `+${fmtW(s.w, unit)}${u} × ${s.r}` : withUnit ? `${s.r} reps` : `${s.r}`;
  if (type === 'as') return s.r == null ? '' : s.w ? `−${fmtW(s.w, unit)}${u} × ${s.r}` : `${s.r}`;
  if (type === 't') return fmtTime(s.t);
  if (type === 'dt') return [s.d ? fmtKm(s.d) + ' km' : '', s.t ? fmtTime(s.t) : ''].filter(Boolean).join(withUnit ? ' in ' : ' / ');
  if (type === 'wd') return `${fmtW(s.w || 0, unit)}${u} × ${s.d || 0} m`;
  return '';
}

// ---------- Previous values ----------
// Finds the last time an exercise was done, in this workout or anywhere. nth: the 2nd time it appears in one session, and so on.
export function lastTime(exId, { workoutId = null, before = Infinity, nth = 0, skipDeload = false } = {}) {
  const hits = itemsOf(exId), first = hits.find(({ session: s }) => s.start < before && (!workoutId || s.workoutId === workoutId) && !(skipDeload && s.deload));
  if (!first) return null;
  const same = hits.filter(h => h.session === first.session);
  return same[Math.min(nth, same.length - 1)];
}
// The previous set that matches a set by its kind and position: warm-ups against warm-ups, work against work.
export function prevSet(prevItem, sets, index) {
  if (!prevItem) return null;
  const warm = sets[index].k === 'warm', pos = sets.slice(0, index).filter(s => (s.k === 'warm') === warm).length;
  return prevItem.sets.filter(s => s.done && (s.k === 'warm') === warm)[pos] || null;
}
export const itemsOf = exId => S.fromHistory('items ' + exId, () => S.sessions().flatMap(s => s.items.filter(i => i.ex === exId && i.sets.some(x => x.done)).map(item => ({ session: s, item }))));

// ---------- Records ----------
const better = { w: (a, b) => a > b, r: (a, b) => a > b, e: (a, b) => a >= b + 0.5, t: (a, b) => a > b, d: (a, b) => a > b, help: (a, b) => a < b };
export const records = (exId, before = Infinity) => (before === Infinity ? S.fromHistory('best ' + exId, () => findBest(exId, before)) : findBest(exId, before));
function findBest(exId, before) {
  const ex = S.exercise(exId), out = {};
  for (const { session, item } of itemsOf(exId)) {
    if (session.start >= before) continue;
    for (const s of workSets(item)) for (const [k, v] of Object.entries(metrics(ex, s))) if (v != null && (!out[k] || better[k](v, out[k].v))) out[k] = { v, set: s, at: session.start, session: session.id };
  }
  return out;
}
function metrics(ex, s) {
  switch (ex?.type) {
    case 'bw': return { w: s.w || null, r: s.r || null };
    case 'as': return { help: s.r ? s.w || 0 : null, r: null };
    case 't': return { t: s.t || null };
    case 'dt': return { d: s.d || null, t: null };
    case 'wd': return { w: s.w || null, d: s.d || null };
    default: return { w: s.w || null, e: ormOn(ex) ? e1rm(s.w, s.r) || null : null };
  }
}
const LABEL = { w: 'Heaviest', e: 'One-rep max', r: 'Most reps', t: 'Longest', d: 'Furthest', help: 'Least help' };
export const recordLabel = k => LABEL[k];
export const recordValue = (k, v, unit) => (k === 't' ? fmtTime(v) : k === 'd' ? (v >= 1000 ? fmtKm(v) + ' km' : trim(v) + ' m') : k === 'r' ? String(v) : `${fmtW(k === 'e' ? Math.round(v * 2) / 2 : v, unit)} ${unit}`);
// Which records a finished set breaks. A first-ever session sets a baseline and earns nothing.
export function beats(exId, s, before = Infinity, base) {
  if (!isWork(s)) return [];
  const old = base || records(exId, before);
  if (!Object.keys(old).length) return [];
  return Object.entries(metrics(S.exercise(exId), s)).filter(([k, v]) => v != null && old[k] && better[k](v, old[k].v)).map(([k]) => k);
}
// For the sets of one exercise in order: the records each one breaks, counting the sets before it.
export function trail(exId, sets, before = Infinity) {
  const ex = S.exercise(exId), base = { ...records(exId, before) }, any = Object.keys(base).length > 0;
  return sets.map(s => {
    if (!any || !s.done || !isWork(s)) return [];
    const won = [];
    for (const [k, v] of Object.entries(metrics(ex, s))) if (v != null && base[k] && better[k](v, base[k].v)) { won.push(k); base[k] = { v }; }
    return won;
  });
}
export const sessionRecords = sess => (S.session(sess.id) === sess ? S.fromHistory('records ' + sess.id, () => findRecords(sess)) : findRecords(sess));
function findRecords(sess) {
  const out = [];
  for (const it of sess.items) {
    const old = records(it.ex, sess.start), best = {};
    if (!Object.keys(old).length) continue;
    for (const s of workSets(it)) for (const k of beats(it.ex, s, sess.start, old)) { const v = metrics(S.exercise(it.ex), s)[k]; if (!best[k] || better[k](v, best[k].v)) best[k] = { v, old: old[k].v, set: s }; }
    // A heavier weight and a better estimate are usually the same set, so report the estimate only when it stands alone.
    if (best.w && best.e) delete best.e;
    for (const [k, b] of Object.entries(best)) out.push({ ex: it.ex, name: it.name, k, ...b });
  }
  return out;
}

// ---------- Suggested next weight ----------
export function stepFor(ex) {
  if (ex.step) return ex.step;
  if (ex.eq === 'db' || ex.eq === 'kb') return 2;
  return ex.id === 'leg-press' ? 10 : 2.5;
}
// Heavy leg and hip lifts can take a bigger jump than the rest.
const jump = (ex, top) => (!ex.step && top >= 100 && ['bar', 'trap', 'smith'].includes(ex.eq) && ['quads', 'glutes', 'hamstrings'].some(m => ex.main?.includes(m)) ? 5 : stepFor(ex));
export const unitStep = (ex, unit) => (unit === 'lb' ? (stepFor(ex) >= 5 ? 10 : 5) : stepFor(ex));
const roundTo = (w, step) => Math.max(0, Math.round(w / step) * step);
// Returns { w, r, title, why } for the working sets of an exercise, or null when there is nothing to go on.
// more: true means "same weight, one more rep than each set had last time".
export function suggest(ex, { min = null, max = null, workoutId = null, deload = false } = {}) {
  if (!ex || !['wr', 'bw', 'as', 't'].includes(ex.type)) return null;
  const prev = (workoutId && lastTime(ex.id, { workoutId, skipDeload: true })) || lastTime(ex.id, { skipDeload: true });
  if (!prev) return null;
  const sets = workSets(prev.item).filter(s => s.k !== 'drop');
  if (!sets.length) return null;
  const step = stepFor(ex), days = (Date.now() - prev.session.start) / DAY, unit = S.settings().unit, f = w => `${fmtW(w, unit)} ${unit}`;
  if (ex.type === 't') {
    const t = Math.max(...sets.map(s => s.t || 0)); if (!t) return null;
    const n = deload ? Math.round((t * 0.7) / 5) * 5 : t + 5;
    return { t: n, title: `${deload ? 'Lighter week: hold' : 'Hold for'} ${fmtTime(n)}`, why: deload ? `Your usual is ${fmtTime(t)}.` : `Five seconds more than last time.` };
  }
  const lo = min || 8, hi = max || (min ? min : 12), top = Math.max(...sets.map(s => s.w || 0)), at = sets.filter(s => (s.w || 0) === top), reps = at.map(s => s.r || 0), list = reps.join(', ');
  if (ex.type === 'bw' && !top) {
    if (deload) return { w: 0, r: lo, title: `Lighter week: stop at ${lo} reps`, why: 'Leave plenty in the tank on every set.' };
    if (reps.every(r => r >= hi)) return { w: 0, more: true, r: Math.max(...reps) + 1, title: 'Add a rep, or some weight', why: `You did ${list} last time, all at the top of your range.` };
    return { w: 0, more: true, hi, r: Math.min(hi, Math.min(...reps) + 1), title: 'Add a rep to each set', why: `Last time you did ${list}.` };
  }
  if (!top && ex.type === 'wr') return null;
  if (deload) { const w = roundTo(top * 0.85, step); return { w, r: lo, title: `Lighter week: ${f(w)} × ${lo}`, why: `About 15% under your usual ${f(top)}.` }; }
  if (days > 28) { const w = roundTo(top * 0.9, step); return { w, r: lo, title: `Ease back in at ${f(w)} × ${lo}`, why: `It has been ${Math.round(days / 7)} weeks. That's 10% under your last ${f(top)}.` }; }
  if (ex.type === 'as') {
    if (reps.every(r => r >= hi)) { const w = Math.max(0, top - step); return { w, r: lo, title: `Less help: ${f(w)} × ${lo}`, why: `Every set reached ${hi} reps last time.` }; }
    return { w: top, more: true, hi, r: Math.min(hi, Math.min(...reps) + 1), title: `Same ${f(top)} of help, add a rep`, why: `Last time you did ${list}.` };
  }
  if (reps.every(r => r >= hi) && at.length >= Math.min(2, sets.length)) {
    if (at.some(s => s.rpe >= 9.5)) return { w: top, r: hi, title: `Repeat ${f(top)} × ${hi}`, why: 'You got every rep, but it was close to your limit.' };
    const w = top + jump(ex, top); return { w, r: lo, title: `Go up to ${f(w)} × ${lo}`, why: `Every set reached ${hi} reps at ${f(top)}.` };
  }
  if (reps.length > 1 && reps.every(r => r < lo)) {
    const before = lastTime(ex.id, { before: prev.session.start, skipDeload: true }), b = before && workSets(before.item).filter(s => (s.w || 0) === top).map(s => s.r || 0);
    if (b?.length && b.every(r => r < lo)) { const w = roundTo(top * 0.9, step); return { w, r: hi, title: `Drop to ${f(w)} × ${hi}`, why: `Under ${lo} reps at ${f(top)} twice in a row. Build back up from here.` }; }
  }
  return { w: top, more: true, hi, r: Math.min(hi, Math.min(...reps) + 1), title: `Stay at ${f(top)}, add a rep`, why: `Last time ${list}. Once every set has ${hi}, you go up.` };
}

// ---------- Plates to put on each side ----------
export function platesFor(kg, bar, sizes) {
  let side = (kg - bar) / 2;
  if (side < 0 || side > 350) return null;
  const out = [];
  for (const p of [...sizes].sort((a, b) => b - a)) while (side >= p - 1e-6) { out.push(p); side -= p; }
  return { plates: out, left: Math.round(side * 2 * 100) / 100 };
}
export const usesPlates = ex => ['bar', 'ez', 'trap'].includes(ex?.eq) && ex.type === 'wr';
export const barWeight = ex => ex?.bar ?? (ex?.eq === 'ez' ? 10 : S.settings().bar);

// Two or three lighter sets that lead up to a working weight.
export function warmups(ex, w) {
  const step = stepFor(ex), bar = usesPlates(ex) ? barWeight(ex) : 0, at = p => Math.max(bar, Math.round((w * p) / step) * step);
  const list = bar && w >= bar * 2.5 ? [[bar, 10], [at(0.5), 6], [at(0.75), 3]] : [[at(0.5), 8], [at(0.75), 4]];
  return list.filter(([x], i, a) => x < w && x > 0 && (!i || x > a[i - 1][0])).map(([x, r]) => ({ ...blank({ k: 'warm' }), gw: x, gr: r }));
}

// ---------- Starting and finishing a workout ----------
const blank = s => ({ id: uid('s'), k: s?.k || 'work', min: s?.min ?? null, max: s?.max ?? null, tt: s?.t ?? null, w: null, r: null, t: null, d: null, rpe: null, done: false, gw: s?.w ?? null, gr: null, gt: null, gd: s?.d ?? null });
export function makeItem(exId, tpl, { workoutId = null, deload = false, nth = 0 } = {}) {
  const ex = S.exercise(exId), set = S.settings();
  let sets = tpl?.sets?.length ? tpl.sets.map(blank) : null;
  const prev = (workoutId && lastTime(exId, { workoutId, nth })) || lastTime(exId, { nth });
  if (!sets) sets = (prev ? prev.item.sets.filter(s => s.done).slice(0, 8) : Array(ex?.eq === 'cardio' ? 1 : 3).fill(null)).map(s => blank(s && { k: s.k }));
  if (deload && sets.filter(isWork).length > 2) { let drop = Math.ceil(sets.filter(isWork).length * 0.4); sets = sets.reverse().filter(s => !(isWork(s) && drop-- > 0)).reverse(); }
  const first = sets.find(isWork), hint = set.features.suggestions || deload ? suggest(ex, { min: first?.min, max: first?.max, workoutId, deload }) : null;
  sets.forEach((s, i) => fillGhost(s, ex, prevSet(prev?.item, sets, i), hint));
  return { id: uid('i'), ex: exId, name: ex?.name || 'Exercise', rest: tpl?.rest ?? ex?.rest ?? set.rest, group: tpl?.group || null, note: '', plan: tpl?.note || '', hint, sets };
}
// The grey numbers in an empty set: the suggestion first, then last time, then the plan's own target.
function fillGhost(s, ex, p, hint) {
  const type = ex?.type || 'wr';
  if (type === 't') { s.gt = (hint && isWork(s) && !s.tt ? hint.t : null) ?? s.tt ?? p?.t ?? null; return; }
  if (type === 'dt') { s.gd = p?.d ?? null; s.gt = p?.t ?? s.tt ?? null; return; }
  if (type === 'wd') { s.gw = p?.w ?? s.gw; s.gd = p?.d ?? s.gd; return; }
  if (hint && isWork(s)) { s.gw = hint.w ?? s.gw; s.gr = hint.more && p?.r ? Math.min(hint.hi || 99, p.r + 1) : hint.r; } else { s.gw = p?.w ?? s.gw; s.gr = p?.r ?? s.min; }
  if (s.gr == null) s.gr = s.min;
}
export function startSession({ workoutId = null, ref = null, deload = false, name, items, start } = {}) {
  const w = workoutId && S.workout(workoutId), seen = {};
  const tpl = items || w?.items || [];
  return {
    id: uid('se'), name: name || w?.name || 'Workout', color: w?.color || 'steel', workoutId, ref, deload, start: start || Date.now(), end: null, note: '',
    items: tpl.map(t => { const nth = seen[t.ex] = (seen[t.ex] ?? -1) + 1; return makeItem(t.ex, t, { workoutId, deload, nth }); }), rest: null,
  };
}
export const duration = s => Math.max(0, ((s.end || Date.now()) - s.start) / 1000);
export const setCount = s => sum(s.items.map(i => workSets(i).length));
export const volume = s => sum(s.items.flatMap(i => { const ex = S.exercise(i.ex), two = ex?.eq === 'db' && !/one-arm|goblet|pullover|plie|concentration|side-bend/.test(i.ex) ? 2 : 1; return (ex?.type || 'wr') === 'wr' ? workSets(i).map(x => (x.w || 0) * (x.r || 0) * two) : [0]; }));
export function finish(a) {
  const s = clone(a);
  s.end = s.end || Date.now(); delete s.rest; delete s.focus;
  s.items = s.items.map(i => { const { hint, plan, ...k } = i; return { ...k, sets: i.sets.filter(x => x.done).map(({ gw, gr, gt, gd, tt, min, max, at, ...x }) => x) }; }).filter(i => i.sets.length);
  return s;
}
// About how long a workout takes: 40 seconds a set plus the rests.
export function estimate(items) {
  return sum(items.map((it, i) => { const g = it.group && items[i + 1]?.group === it.group; return it.sets.length * ((it.sets[0]?.t || 40) + (g ? 10 : it.rest || 90)); }));
}
export function schemeText(it) {
  const n = it.sets.length, s = it.sets.find(isWork) || it.sets[0];
  if (!s) return 'No sets yet';
  const warm = it.sets.filter(x => !isWork(x)).length, target = s.t ? fmtTime(s.t) : s.min ? (s.max && s.max !== s.min ? `${s.min}–${s.max}` : `${s.min}`) : null;
  return `${target ? `${n - warm} × ${target}` : plural(n - warm, 'set')}${warm ? `, ${warm} warm-up` : ''}`;
}
// Did you add something to the plan? Skipped sets or exercises don't count: a short day is not a new plan.
export function differs(sess, w) {
  return sess.items.some(i => { const p = w.items.find(x => x.ex === i.ex); return !p || i.sets.filter(isWork).length > p.sets.filter(isWork).length; });
}
// Turns a logged session into a plan. With an existing plan, its rep ranges, longer set counts and skipped exercises are kept.
export function toPlan(sess, old) {
  const out = sess.items.map(i => {
    const was = old?.items.find(o => o.ex === i.ex), ref = was?.sets.find(isWork), reps = workSets(i).map(s => s.r).filter(Boolean);
    const lo = reps.length ? Math.min(...reps) : null, hi = reps.length ? Math.max(...reps) : null;
    let sets = i.sets.map(s => ({ id: uid('s'), k: s.k, ...(ref ? { min: ref.min, max: ref.max, t: ref.t } : s.t && !s.r ? { t: s.t } : { min: lo, max: hi }) }));
    if (was && was.sets.length > sets.length) sets = clone(was.sets);
    return { id: uid('i'), ex: i.ex, rest: i.rest, group: i.group, note: was?.note || '', sets };
  });
  old?.items.forEach((o, k) => { if (!out.some(i => i.ex === o.ex)) out.splice(Math.min(k, out.length), 0, clone(o)); });
  return out;
}

// ---------- Weekly numbers ----------
export const inWeek = start => { const a = +start, b = +addDays(start, 7); return S.sessions().filter(s => s.start >= a && s.start < b); };
// Hard sets per muscle: a full set for the main muscles, half a set for the helping ones.
export function muscleSets(list) {
  const out = {};
  for (const s of list) for (const i of s.items) {
    const ex = S.exercise(i.ex); if (!ex || ex.type === 'dt' || ex.eq === 'cardio') continue;
    const n = workSets(i).length;
    for (const m of ex.main || []) out[m] = (out[m] || 0) + n;
    for (const m of ex.help || []) out[m] = (out[m] || 0) + n / 2;
  }
  return out;
}
export function planMuscles(items) {
  return muscleSets([{ items: items.map(i => ({ ex: i.ex, sets: i.sets.map(s => ({ ...s, done: true })) })) }]);
}
export const lastDone = workoutId => S.sessions().find(s => s.workoutId === workoutId)?.start || null;

// ---------- Programs ----------
export const weekPlan = (p, week) => (p.custom?.[week] || p.pattern[(week - 1) % p.pattern.length] || []);
export const isDeload = (p, week) => !!p.deload?.includes(week);
// Where you are in the running program. week 1 starts on run.start (a Monday).
export function current() {
  const run = S.getKV('activeProgram'); if (!run) return null;
  const p = S.program(run.id); if (!p) return null;
  const start = fromYmd(run.start), days = Math.round((midnight() - start) / DAY), week = Math.floor(days / 7) + 1;
  return { run, p, start, week, before: days < 0, over: week > p.weeks };
}
export const doneOn = (run, week, day) => S.sessions().find(s => s.ref && s.ref.p === run.id && s.ref.from === run.start && s.ref.week === week && s.ref.day === day);
// Everything planned from the program for one calendar day.
export function plannedOn(date) {
  const c = current(); if (!c) return null;
  const n = Math.round((midnight(date) - c.start) / DAY); if (n < 0) return null;
  const week = Math.floor(n / 7) + 1; if (week > c.p.weeks) return null;
  const slot = weekPlan(c.p, week).find(d => d.day === n % 7); if (!slot) return null;
  return { ...slot, week, p: c.p, run: c.run, deload: isDeload(c.p, week), done: doneOn(c.run, week, slot.day), workout: S.workout(slot.w), date: midnight(date) };
}
// The next workout to do: today's, else one missed earlier this week, else the next one coming up.
export function nextPlanned() {
  const t = plannedOn(new Date()); if (t && !t.done && t.workout) return { ...t, when: 'today' };
  const mon = weekStart();
  for (let i = dow(new Date()) - 1; i >= 0; i--) { const m = plannedOn(addDays(mon, i)); if (m && !m.done && m.workout && !t) return { ...m, when: 'missed' }; }
  for (let i = 1; i < 21; i++) { const n = plannedOn(addDays(new Date(), i)); if (n && !n.done && n.workout) return { ...n, when: 'later', doneToday: !!t?.done }; }
  return null;
}
export const refOf = n => ({ p: n.run.id, from: n.run.start, week: n.week, day: n.day });
// Without a program: of the workouts you used in the last month, the one you did longest ago.
export function rotation() {
  const since = Date.now() - 35 * DAY, seen = new Map();
  for (const s of S.sessions()) if (s.start > since && s.workoutId && S.workout(s.workoutId) && !seen.has(s.workoutId)) seen.set(s.workoutId, s.start);
  const id = last([...seen.keys()]);
  return id ? S.workout(id) : null;
}
export const goal = () => { const c = S.feature('programs') && current(); return c && !c.over && !c.before ? weekPlan(c.p, c.week).length : S.settings().goal; };
export { ymd };
