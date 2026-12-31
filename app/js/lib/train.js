// Training maths: previous values, records, suggested weights, plates, weekly sets, programs.
import * as S from '../store.js';
import { TYPES, isStretch } from '../data/exercises.js';
import { DAY, addDays, clone, dow, fmtKm, fmtTime, fmtW, fromYmd, last, midnight, plural, sum, trim, uid, weekStart, ymd } from './util.js';
import { all as allGyms, byGym, gear, gym, gymOf, placeName, placeOf } from './gyms.js';

export const typeOf = ex => TYPES[ex?.type] || TYPES.wr;
export const isWork = s => s.k !== 'warm';
export const doneSets = it => it.sets.filter(s => s.done);
export const workSets = it => it.sets.filter(s => s.done && isWork(s));

// Estimated one-rep max (Epley). Past 12 reps the estimate means little, so there is none.
export const e1rm = (w, r) => (!w || !r || r > 12 ? 0 : r === 1 ? w : w * (1 + r / 30));
export const repMax = (max, r) => (r === 1 ? max : max / (1 + r / 30));                // The other way round: what you could lift r times
// Shown per exercise. On from the start for the three big lifts, off for everything else until you switch it on.
export const BIG3 = ['bench-press', 'deadlift', 'back-squat'];
export const ormOn = ex => !!ex && (ex.type || 'wr') === 'wr' && (ex.orm ?? BIG3.includes(ex.id));
// Your best estimate from the last 12 weeks, with the set it comes from.
export function currentMax(exId, at) {
  const since = Date.now() - 84 * DAY; let best = null;
  for (const { session, item } of itemsAt(exId, at)) if (session.start > since) for (const s of workSets(item)) { const e = e1rm(s.w, s.r); if (e > (best?.e || 0)) best = { e, set: s, at: session.start }; }
  return best;
}

// "80 kg × 8", "+10 × 6", "12 reps", "1:30", "5.2 km in 27:30"
export function setText(ex, s, unit = 'kg', withUnit = false) {
  const type = ex?.type || 'wr', u = withUnit ? ' ' + unit : '';
  if (type === 'wr' && withUnit && (s.w == null || s.r == null)) return s.r != null ? plural(s.r, 'rep') : s.w != null ? fmtW(s.w, unit) + u : '';      // Only half of it is known yet
  if (type === 'wr') return s.w == null && s.r == null ? '' : `${fmtW(s.w || 0, unit)}${u} × ${s.r ?? 0}`;
  if (type === 'bw') return s.r == null ? '' : s.w ? `+${fmtW(s.w, unit)}${u} × ${s.r}` : withUnit ? `${s.r} reps` : `${s.r}`;
  if (type === 'as') return s.r == null ? '' : s.w ? `−${fmtW(s.w, unit)}${u} × ${s.r}` : `${s.r}`;
  if (type === 't') return fmtTime(s.t);
  if (type === 'dt') return [s.d ? fmtKm(s.d) + ' km' : '', s.t ? fmtTime(s.t) : ''].filter(Boolean).join(withUnit ? ' in ' : ' / ');
  if (type === 'wd') return `${fmtW(s.w || 0, unit)}${u} × ${s.d || 0} m`;
  return '';
}

// ---------- Previous values ----------
// Finds the last time an exercise was done, in this workout or in any. nth: the 2nd time it appears in one session, and so on.
// On a machine it looks where you are, and anywhere else only if you never did it there. at: a gym, if it isn't the one you are in.
export function lastTime(exId, { workoutId = null, before = Infinity, nth = 0, skipDeload = false, at = null } = {}) {
  const near = itemsAt(exId, at), hits = near.some(h => h.session.start < before) ? near : itemsOf(exId);
  const first = hits.find(({ session: s }) => s.start < before && (!workoutId || s.workoutId === workoutId) && !(skipDeload && s.deload));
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
// What counts together: on machines the workouts in one gym or group, on everything else all of them. at: a gym or a group, or nothing for where you are.
const spot = (exId, at) => (byGym(S.exercise(exId)) ? placeOf(at || gym().id, exId) : '');
export function itemsAt(exId, at) { const p = spot(exId, at); return p ? S.fromHistory(`items ${exId} ${p}`, () => itemsOf(exId).filter(h => placeOf(gymOf(h.session), exId) === p)) : itemsOf(exId); }
// Whether a workout was at another machine than the one you are at
export const elsewhere = (exId, sess, at) => { const p = spot(exId, at); return !!p && placeOf(gymOf(sess), exId) !== p; };
// The gyms and groups with something logged on a machine: { id: how often }. Nothing for whatever counts everywhere.
export const placesOf = exId => { const out = new Map(); if (byGym(S.exercise(exId))) for (const { session } of itemsOf(exId)) { const p = placeOf(gymOf(session), exId); out.set(p, (out.get(p) || 0) + 1); } return out; };

// ---------- Records ----------
const better = { w: (a, b) => a > b, r: (a, b) => a > b, e: (a, b) => a >= b + 0.5, t: (a, b) => a > b, d: (a, b) => a > b, help: (a, b) => a < b };
// The records as they stood before each workout with an exercise. Worked out in one go, from the oldest to the newest.
const standing = (exId, at) => S.fromHistory(`best ${exId} ${spot(exId, at)}`, () => {
  const ex = S.exercise(exId), steps = []; let best = {};
  for (const { session, item } of [...itemsAt(exId, at)].reverse()) {
    steps.push([session.start, best]);
    for (const s of workSets(item)) for (const [k, v] of Object.entries(metrics(ex, s))) if (v != null && (!best[k] || (k === 'help' ? v <= best[k].v : v >= best[k].v))) best = { ...best, [k]: { v, set: s, at: session.start, session: session.id } };
  }
  return { steps, best };
});
export function records(exId, before = Infinity, at) {
  const { steps, best } = standing(exId, at); let out = best;
  for (let i = steps.length - 1; i >= 0 && steps[i][0] >= before; i--) [, out] = steps[i];
  return out;
}
function metrics(ex, s) {
  if (isStretch(ex)) return {};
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
// Which of the old records a finished set breaks. A first-ever session sets a baseline and earns nothing.
function beats(exId, s, old) {
  if (!isWork(s) || !Object.keys(old).length) return [];
  return Object.entries(metrics(S.exercise(exId), s)).filter(([k, v]) => v != null && old[k] && better[k](v, old[k].v)).map(([k]) => k);
}
// For the sets of one exercise in order: the records each one breaks, counting the sets before it.
export function trail(exId, sets, before = Infinity, at) {
  const ex = S.exercise(exId), base = { ...records(exId, before, at) }, any = Object.keys(base).length > 0;
  return sets.map(s => {
    if (!any || !s.done || !isWork(s)) return [];
    const won = [];
    for (const [k, v] of Object.entries(metrics(ex, s))) if (v != null && base[k] && better[k](v, base[k].v)) { won.push(k); base[k] = { v }; }
    return won;
  });
}
// ---------- A record in reach ----------
// The most reps you ever did with a weight or more, for weights you have used before. For assisted exercises: with that help or less.
const bests = (exId, at) => S.fromHistory(`bests ${exId} ${spot(exId, at)}`, () => {
  const help = S.exercise(exId)?.type === 'as', all = itemsAt(exId, at).flatMap(h => workSets(h.item)).filter(s => s.r).map(s => [s.w || 0, s.r]).sort((a, b) => (help ? a[0] - b[0] : b[0] - a[0])), out = [];
  for (const [w, r] of all) { const l = out[out.length - 1]; if (!l || r > l[1]) { if (l?.[0] === w) l[1] = r; else out.push([w, r]); } }
  return { help, out, used: new Set(all.map(x => x[0])) };
});
const mostReps = (exId, w, at) => { const { help, out, used } = bests(exId, at); let r = 0; if (!used.has(w)) return 0; for (const [v, n] of out) if (help ? v <= w + 1e-6 : v >= w - 1e-6) r = n; return r; };
const hasReps = ex => ['wr', 'bw', 'as'].includes(ex?.type || 'wr'), withWeight = (ex, w, unit) => (ex.type === 'as' ? (w ? `with ${fmtW(w, unit)} ${unit} of help` : 'without help') : ex.type === 'bw' ? (w ? `with +${fmtW(w, unit)} ${unit}` : '') : `with ${fmtW(w, unit)} ${unit}`);
// What the next working set needs for a record, as long as that isn't far from what is planned: { i: its place, record, text }, or nothing.
// record is true for what earns a trophy. Otherwise it is the most reps you have done with that weight, which is progress as well.
export function inReach(exId, sets, at) {
  const ex = S.exercise(exId), i = sets.findIndex(s => !s.done && isWork(s)), s = sets[i], old = records(exId, Infinity, at); if (!ex || !s || s.k === 'drop' || !Object.keys(old).length) return null;
  const type = ex.type || 'wr', unit = S.settings().unit, plan = k => s[k] ?? s['g' + k] ?? null, w = plan('w') || 0, r = plan('r') ?? s.min ?? 0, had = sets.slice(0, i).filter(x => x.done && isWork(x)), won = trail(exId, sets, Infinity, at).flat(), kg = v => `${fmtW(v, unit)} ${unit}`, hit = (text, record = true) => ({ i, record, text });
  if (type === 't') return plan('t') > (old.t?.v ?? Infinity) && !won.includes('t') ? hit(`Longer than ${fmtTime(old.t.v)} would be a record`) : null;
  if (type === 'dt') return plan('d') > (old.d?.v ?? Infinity) && !won.includes('d') ? hit(`Further than ${recordValue('d', old.d.v)} would be a record`) : null;
  if (type === 'as') { if (old.help && r && w < Math.min(old.help.v, ...had.filter(x => x.r).map(x => x.w || 0))) return hit(`${w ? `Only ${kg(w)} of help` : 'Doing it without help'} would be a record`); }
  else if (w && old.w && w > Math.max(old.w.v, ...had.map(x => x.w || 0))) return hit(`${type === 'bw' ? '+' : ''}${kg(w)} would be your heaviest yet`);
  if (!hasReps(ex) || (type === 'wr' && !w)) return null;
  // One rep more than planned is still in reach for a record. The best with one weight has to fit into the plan.
  if (type === 'wr' && old.e && !won.includes('e')) { const n = Array.from({ length: 12 }, (_, k) => k + 1).find(k => better.e(e1rm(w, k), old.e.v)); if (n && n <= r + 1) return hit(`${plural(n, 'rep')} would be a record: one-rep max ${recordValue('e', e1rm(w, n), unit)}`); }
  if (type === 'bw' && old.r && !won.includes('r') && old.r.v + 1 <= r + 1) return hit(`${plural(old.r.v + 1, 'rep')} would be a record`);
  const most = mostReps(exId, w, at); if (!most || most + 1 > (s.k === 'fail' ? r + 1 : Math.max(r, s.max || 0)) || had.some(x => atLeast(ex, x, w) && x.r > most)) return null;
  return hit(`${plural(most + 1, 'rep')} would be your best ${withWeight(ex, w, unit)}`.trim(), false);
}
const atLeast = (ex, s, w) => (ex.type === 'as' ? (s.w || 0) <= w + 1e-6 : (s.w || 0) >= w - 1e-6);
// For finished sets in order: the ones with more reps than ever before with that weight, in words. Whatever earns a trophy is in trail.
export function repBests(exId, sets, at) {
  const ex = S.exercise(exId), unit = S.settings().unit;
  return sets.map((s, i) => { if (!ex || !hasReps(ex) || !s.done || !isWork(s) || !s.r || (ex.type !== 'bw' && !s.w && ex.type !== 'as')) return ''; const w = s.w || 0, most = mostReps(exId, w, at); return most && s.r > most && !sets.slice(0, i).some(x => x.done && isWork(x) && atLeast(ex, x, w) && x.r >= s.r) ? `Your best ${withWeight(ex, w, unit)}`.trim() : ''; });
}
export const sessionRecords = sess => (S.session(sess.id) === sess ? S.fromHistory('records ' + sess.id, () => findRecords(sess)) : findRecords(sess));
function findRecords(sess) {
  const out = [];
  for (const it of sess.items) {
    const ex = S.exercise(it.ex), old = records(it.ex, sess.start, gymOf(sess)), best = {};
    if (!Object.keys(old).length) continue;
    for (const s of workSets(it)) for (const k of beats(it.ex, s, old)) { const v = metrics(ex, s)[k]; if (!best[k] || better[k](v, best[k].v)) best[k] = { v, old: old[k].v, set: s }; }
    // A heavier weight and a better estimate are usually the same set, so report the estimate only when it stands alone.
    if (best.w && best.e) delete best.e;
    for (const [k, b] of Object.entries(best)) out.push({ ex: it.ex, name: it.name, k, ...b, place: spot(it.ex, gymOf(sess)) });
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
// Returns { each, title, why }, or null when there is nothing to go on. each: one { w, r } for every working set.
// Every set goes by what it had last time and by its own planned reps. So a heavy set with lighter ones after it, or 12, 10 and 8
// reps with one weight, stay that way, and the sets move up together.
// plan: today's working sets with their planned reps. Without one, min and max count for all of them.
export function suggest(ex, { min = null, max = null, workoutId = null, deload = false, plan = null, nth = 0, at = null } = {}) {
  if (!ex || isStretch(ex) || !['wr', 'bw', 'as', 't'].includes(ex.type)) return null;
  const prev = (workoutId && lastTime(ex.id, { workoutId, nth, skipDeload: true, at })) || lastTime(ex.id, { nth, skipDeload: true, at });
  if (!prev) return null;
  const sets = workSets(prev.item).filter(s => s.k !== 'drop');
  if (!sets.length) return null;
  const step = stepFor(ex), days = (Date.now() - prev.session.start) / DAY, unit = S.settings().unit, f = w => `${fmtW(w, unit)} ${unit}`, far = elsewhere(ex.id, prev.session, at);
  if (ex.type === 't') {
    const t = Math.max(...sets.map(s => s.t || 0)); if (!t) return null;
    const n = deload ? Math.round((t * 0.7) / 5) * 5 : t + 5;
    return { t: n, title: `${deload ? 'Lighter week: hold' : 'Hold for'} ${fmtTime(n)}`, why: deload ? `Your usual is ${fmtTime(t)}.` : `Five seconds more than last time.` };
  }
  const goals = plan?.length ? plan : [{ min, max }], goal = i => { const g = goals[i] || goals[goals.length - 1]; return { lo: g.min || 8, hi: g.max || g.min || 12 }; };
  const aims = sets.map((s, i) => ({ ...goal(i), w: s.w || 0, r: s.r || 0 })), top = Math.max(...aims.map(a => a.w)), help = ex.type === 'as';
  if (!top && ex.type === 'wr') return null;
  const fixed = aims.every(a => a.lo === a.hi), mixed = aims.some(a => a.w !== top), even = goals.every((g, i) => goal(i).lo === aims[0].lo && goal(i).hi === aims[0].hi), { lo, hi } = aims[0], one = !mixed && even;
  const reps = aims.map(a => a.r).join(', '), last = mixed ? sets.map(s => setText(ex, s, unit)).join(', ') : reps, los = even ? lo : goals.map((g, i) => goal(i).lo).join(', ');
  // More sets planned than last time? The extra ones go like the last one.
  const each = (w, r) => Array.from({ length: Math.max(aims.length, plan?.length || 0) }, (_, i) => { const a = aims[i] || { ...aims[aims.length - 1], ...goal(i) }; return { w: w(a), r: r(a) }; });
  const same = a => a.w, low = a => a.lo, more = a => Math.min(Math.max(a.hi, a.r), a.r + 1), lighter = p => a => (help ? a.w + step : roundTo(a.w * p, step));
  // Never on this machine: what it was on another one is a guide, and nothing to build on
  if (far && !deload) return { far, each: each(same, a => a.r), title: 'First time on this machine', why: `In ${placeName(placeOf(gymOf(prev.session), ex.id))} it was ${!top ? `${reps} reps` : mixed ? last : `${f(top)}${help ? ' of help' : ''} × ${reps}`}. The same number can feel different here.` };
  if (!top) {
    if (deload) return { each: each(same, low), title: `Lighter week: stop at ${los} reps`, why: 'Leave plenty in the tank on every set.' };
    if (aims.every(a => a.r >= a.hi)) return { each: each(same, a => a.r + 1), title: help ? 'You did it without help' : 'Add a rep, or some weight', why: fixed ? `You got every rep last time: ${reps}.` : `You did ${reps} last time, all at the top of your range.` };
    return { each: each(same, more), title: 'Add a rep to each set', why: `Last time you did ${reps}.` };
  }
  if (deload) return { each: each(lighter(0.85), low), title: mixed ? 'Lighter week: less weight in every set' : `Lighter week: ${f(lighter(0.85)({ w: top }))}${help ? ' of help' : ''} × ${los}`, why: help ? `A little more help than your usual ${f(top)}.` : `About 15% under your usual ${mixed ? last : f(top)}.` };
  if (days > 28) return { each: each(lighter(0.9), low), title: mixed ? 'Ease back in, a bit lighter in every set' : `Ease back in at ${f(lighter(0.9)({ w: top }))}${help ? ' of help' : ''} × ${los}`, why: `It has been ${Math.round(days / 7)} weeks. ${help ? `That's a little more help than last time.` : `That's 10% under your last ${mixed ? 'weights' : f(top)}.`}` };
  if (aims.every(a => a.r >= a.hi)) {
    if (help) return { each: each(a => Math.max(0, a.w - step), low), title: mixed ? 'Less help in every set' : `Less help: ${f(Math.max(0, top - step))} × ${los}`, why: `Every set reached ${one ? `${hi} reps` : 'its reps'} last time.` };
    if (sets.some(s => s.rpe >= 9.5)) return { each: each(same, a => a.hi), title: one ? `Repeat ${f(top)} × ${hi}` : 'Repeat last time', why: 'You got every rep, but it was close to your limit.' };
    // With a range, going up costs a few reps, and there is room for that. With a fixed number of reps there is none: when the next
    // weight is a big step, as with light dumbbells, reps come first.
    const up = a => (a.w ? a.w + jump(ex, a.w) : 0), ready = a => !a.w || a.lo < a.hi || a.lo <= 6 || 30 * ((a.w * (1 + a.r / 30)) / up(a) - 1) >= a.lo - 2;
    if (!aims.every(ready)) return { each: each(same, a => a.r + 1), title: mixed ? 'Same weights, add a rep to each set' : `Stay at ${f(top)}, add a rep to each set`, why: `You got every rep last time, and ${f(step)} more is a big step here.` };
    return { each: each(up, low), title: mixed ? 'Go up a step in every set' : `Go up to ${f(up({ w: top }))}${even ? ` × ${lo}` : ''}`, why: one ? `Every set reached ${hi} reps at ${f(top)}.` : `You got every rep last time: ${last}.` };
  }
  if (!help && aims.length > 1 && aims.every(a => a.r < a.lo)) {
    const before = lastTime(ex.id, { before: prev.session.start, nth, skipDeload: true, at }), b = before && workSets(before.item).filter(s => s.k !== 'drop');
    if (b?.length > 1 && Math.max(...b.map(s => s.w || 0)) === top && b.every((s, i) => (s.r || 0) < goal(i).lo)) return { each: each(lighter(0.9), a => a.hi), title: mixed ? 'Drop about 10% in every set' : `Drop to ${f(roundTo(top * 0.9, step))}${even ? ` × ${hi}` : ''}`, why: one ? `Under ${lo} reps at ${f(top)} twice in a row. Build back up from here.` : 'Every set fell short twice in a row. Build back up from here.' };
  }
  return { each: each(same, more), title: `${mixed ? 'Same weights' : help ? `Same ${f(top)} of help` : `Stay at ${f(top)}`}, ${fixed ? 'get every rep' : 'add a rep'}`, why: help ? `Last time you did ${last}.` : `Last time ${last}. Once ${one ? `every set has ${hi}` : 'every set has its reps'}, you go up.` };
}
// The grey numbers of all sets that aren't done yet.
export function ghosts(sets, ex, prevItem, hint, all = true) {
  let n = 0;
  sets.forEach((s, i) => { const p = prevSet(prevItem, sets, i), main = isWork(s) && s.k !== 'drop', own = main && hint?.each ? hint.each[n] || hint.each[hint.each.length - 1] : null; if (main) n++; if (!s.done && (all || isWork(s))) fillGhost(s, ex, p, own, hint); });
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
export const barWeight = ex => ex?.bar ?? (ex?.eq === 'ez' ? 10 : gear().bar);

// Two or three lighter sets that lead up to a working weight.
export function warmups(ex, w) {
  const step = stepFor(ex), bar = usesPlates(ex) ? barWeight(ex) : 0, at = p => Math.max(bar, Math.round((w * p) / step) * step);
  const list = bar && w >= bar * 2.5 ? [[bar, 10], [at(0.5), 6], [at(0.75), 3]] : [[at(0.5), 8], [at(0.75), 4]];
  return list.filter(([x], i, a) => x < w && x > 0 && (!i || x > a[i - 1][0])).map(([x, r]) => ({ ...blank({ k: 'warm' }), gw: x, gr: r }));
}

// ---------- Starting and finishing a workout ----------
const blank = s => ({ id: uid('s'), k: s?.k || 'work', min: s?.min ?? null, max: s?.max ?? null, tt: s?.t ?? null, w: null, r: null, t: null, d: null, rpe: null, done: false, gw: s?.w ?? null, gr: null, gt: null, gd: s?.d ?? null });
// Weights written into a plan count until the workout has been done once, and again after they were changed there.
export function ownWeights(it, workoutId) {
  if (!it.sets?.some(s => s.w != null)) return false;
  const was = workoutId && itemsOf(it.ex).find(h => h.session.workoutId === workoutId); return !was || (it.set || 0) > was.session.start;
}
// What an exercise starts with when nothing says otherwise: how many sets, and how long to rest. A stretch has one for each side, with time to switch.
export const setsOf = ex => (ex?.eq === 'cardio' ? 1 : isStretch(ex) ? 2 : 3), restOf = ex => ex?.rest ?? (isStretch(ex) ? 15 : S.settings().rest), HOLD = 30;
export function makeItem(exId, tpl, { workoutId = null, deload = false, nth = 0, at = null } = {}) {
  const ex = S.exercise(exId), set = S.settings();
  let sets = tpl?.sets?.length ? tpl.sets.map(blank) : null;
  const prev = (workoutId && lastTime(exId, { workoutId, nth, at })) || lastTime(exId, { nth, at });
  if (!sets) sets = (prev ? prev.item.sets.filter(s => s.done).slice(0, 8) : Array(setsOf(ex)).fill(isStretch(ex) ? { t: HOLD, own: true } : null)).map(s => blank(s && { k: s.k, t: s.own ? s.t : null }));
  if (deload && sets.filter(isWork).length > 2) { let drop = Math.ceil(sets.filter(isWork).length * 0.4); sets = sets.reverse().filter(s => !(isWork(s) && drop-- > 0)).reverse(); }
  const fresh = !!tpl && ownWeights(tpl, workoutId);
  const hint = !fresh && (set.features.suggestions || deload) ? suggest(ex, { workoutId, deload, plan: sets.filter(s => isWork(s) && s.k !== 'drop'), nth, at }) : null;
  if (!fresh) ghosts(sets, ex, prev?.item, hint);
  else for (const s of sets) { if (deload && s.gw) s.gw = roundTo(s.gw * 0.85, stepFor(ex)); s.gr = s.min; s.gt = s.tt; }
  return { id: uid('i'), ex: exId, name: ex?.name || 'Exercise', rest: tpl?.rest ?? restOf(ex), group: tpl?.group || null, note: '', plan: tpl?.note || '', hint, sets, ...(fresh ? { fresh } : {}) };
}
// The grey numbers in an empty set: the suggestion first, then last time, then the plan's own target.
function fillGhost(s, ex, p, own, hint) {
  const type = ex?.type || 'wr';
  if (type === 't') { s.gt = (hint && isWork(s) && !s.tt ? hint.t : null) ?? s.tt ?? p?.t ?? null; return; }
  if (type === 'dt') { s.gd = p?.d ?? null; s.gt = p?.t ?? s.tt ?? null; return; }
  if (type === 'wd') { s.gw = p?.w ?? s.gw; s.gd = p?.d ?? s.gd; return; }
  if (own) { s.gw = own.w ?? s.gw; s.gr = own.r; } else { s.gw = p?.w ?? s.gw; s.gr = p?.r ?? s.min; }
  if (s.gr == null) s.gr = s.min;
}
// at: the gym. It is only written down once there is more than one, because everything else belongs to the first.
export function startSession({ workoutId = null, ref = null, deload = false, name, items, start, at = gym().id } = {}) {
  const w = workoutId && S.workout(workoutId), seen = {};
  const tpl = items || w?.items || [];
  return {
    id: uid('se'), name: name || w?.name || 'Workout', color: w?.color || 'steel', workoutId, ref, deload, start: start || Date.now(), end: null, note: '',
    items: tpl.map(t => { const nth = seen[t.ex] = (seen[t.ex] ?? -1) + 1; return makeItem(t.ex, t, { workoutId, deload, nth, at }); }), rest: null, ...(allGyms().length > 1 ? { gym: at } : {}),
  };
}
export const duration = s => Math.max(0, ((s.end || Date.now()) - s.start) / 1000);
// Stretches count only when there is nothing else in it
export const setCount = s => { const n = l => sum(l.map(i => workSets(i).length)); return n(s.items.filter(i => !isStretch(S.exercise(i.ex)))) || n(s.items); };
export const volume = s => sum(s.items.flatMap(i => { const ex = S.exercise(i.ex), two = ex?.eq === 'db' && !/one-arm|goblet|pullover|plie|concentration|side-bend/.test(i.ex) ? 2 : 1; return (ex?.type || 'wr') === 'wr' ? workSets(i).map(x => (x.w || 0) * (x.r || 0) * two) : [0]; }));
export function finish(a) {
  const s = clone(a);
  s.end = s.end || Date.now(); delete s.rest; delete s.focus;
  s.items = s.items.map(i => { const { hint, plan, fresh, off, ...k } = i; return { ...k, sets: i.sets.filter(x => x.done).map(({ gw, gr, gt, gd, tt, min, max, at, ...x }) => x) }; }).filter(i => i.sets.length);
  return s;
}
// About how long a workout takes: 40 seconds a set plus the rests.
export function estimate(items) {
  return sum(items.map((it, i) => { const g = it.group && items[i + 1]?.group === it.group; return it.sets.length * ((it.sets[0]?.t || 40) + (g ? 10 : it.rest || 90)); }));
}
// The planned reps: "8–12" when every set has the same, "12, 10, 8" when they differ. Nothing when there are none.
const repsText = s => (s.min ? (s.max && s.max !== s.min ? `${s.min}–${s.max}` : `${s.min}`) : s.k === 'fail' ? 'max' : '–');
export function repsOf(sets) { const l = sets.map(repsText); return !sets.some(s => s.min) ? '' : l.every(x => x === l[0]) ? l[0] : l.join(', '); }
// What a plan asks for: "3 × 8–12", "15, 12, 9 reps", and with weights "25 kg × 13, 11, 9" or "100 × 4, 95 × 4, 90 × 4 (kg)".
export function schemeText(it, unit = S.settings().unit) {
  const work = it.sets.filter(isWork), list = work.length ? work : it.sets, s = list[0];
  if (!s) return 'No sets yet';
  const warm = it.sets.length - work.length, n = work.length, reps = repsOf(list), tail = warm && n ? `, ${warm} warm-up` : '', w = list.map(x => x.w), kg = x => fmtW(x, unit);
  if (s.t) return `${n} × ${fmtTime(s.t)}${tail}`;
  if (reps && w.every(x => x)) {
    if (w.some(x => x !== w[0])) return `${list.map(x => `${kg(x.w)} × ${repsText(x)}`).join(', ')} (${unit})${tail}`;
    return `${reps.includes(',') ? '' : `${n} × `}${reps.includes(',') ? `${kg(w[0])} ${unit} × ${reps}` : `${reps} at ${kg(w[0])} ${unit}`}${tail}`;
  }
  if (list.every(x => x.k === 'fail' && !x.min)) return `${plural(n, 'set')} to failure${tail}`;
  return `${!reps ? plural(n, 'set') : reps.includes(',') ? `${reps} reps` : `${n} × ${reps}`}${tail}`;
}
// Did you add something to the plan? Skipped sets or exercises don't count: a short day is not a new plan.
export function differs(sess, w) {
  return sess.items.some(i => { const p = w.items.find(x => x.ex === i.ex); return !p || i.sets.filter(isWork).length > p.sets.filter(isWork).length; });
}
// Turns a logged session into a plan. With an existing plan, its rep ranges, longer set counts and skipped exercises are kept.
export function toPlan(sess, old) {
  const out = sess.items.map(i => {
    const was = old?.items.find(o => o.ex === i.ex), refs = was?.sets.filter(isWork) || [], own = refs.some(s => s.w != null), reps = workSets(i).map(s => s.r).filter(Boolean);
    const lo = reps.length ? Math.min(...reps) : null, hi = reps.length ? Math.max(...reps) : null; let n = 0;
    let sets = i.sets.map(s => { const ref = isWork(s) ? refs[n++] || refs[refs.length - 1] : refs[0]; return { id: uid('s'), k: s.k, ...(ref ? { min: ref.min, max: ref.max, t: ref.t, ...(own && s.w != null ? { w: s.w } : {}) } : s.t && !s.r ? { t: s.t } : { min: lo, max: hi }) }; });
    if (was && was.sets.length > sets.length) sets = clone(was.sets);
    return { id: uid('i'), ex: i.ex, rest: i.rest, group: i.group, note: was?.note || '', sets };
  });
  old?.items.forEach((o, k) => { if (!out.some(i => i.ex === o.ex)) out.splice(Math.min(k, out.length), 0, clone(o)); });
  return out;
}

// ---------- Weekly numbers ----------
export const inWeek = start => { const a = +start, b = +addDays(start, 7); return S.sessions().filter(s => s.start >= a && s.start < b); };
// Hard sets per muscle: a full set for the main muscles, half a set for the helping ones.
export const counts = i => { const ex = S.exercise(i.ex); return !!ex && ex.type !== 'dt' && ex.eq !== 'cardio' && !isStretch(ex); };
export function muscleSets(list) {
  const out = {};
  for (const s of list) for (const i of s.items) {
    if (!counts(i)) continue;
    const ex = S.exercise(i.ex), n = workSets(i).length;
    for (const m of ex.main || []) out[m] = (out[m] || 0) + n;
    for (const m of ex.help || []) out[m] = (out[m] || 0) + n / 2;
  }
  return out;
}
export function planMuscles(items) {
  return muscleSets([{ items: items.map(i => ({ ex: i.ex, sets: i.sets.map(s => ({ ...s, done: true })) })) }]);
}
// The same for days with workouts on them: { muscle: [sets, sets from optional workouts] }. draft is a workout as it is being edited.
export const workoutOf = (id, draft) => (draft?.id === id ? draft : S.workout(id));
export function weekSets(days, draft) {
  const out = {};
  for (const d of days) for (const [m, v] of Object.entries(planMuscles(workoutOf(d.w, draft)?.items || []))) (out[m] ||= [0, 0])[d.opt ? 1 : 0] += v;
  return out;
}
// Which exercises of those days train a muscle, and how much each of them adds, the most first
export function weekSources(days, muscle, draft) {
  const out = new Map();
  for (const d of days) for (const i of workoutOf(d.w, draft)?.items || []) { const v = planMuscles([i])[muscle]; if (v) out.set(i.ex, (out.get(i.ex) || 0) + v); }
  return [...out].sort((a, b) => b[1] - a[1]).map(([ex, v]) => [S.exercise(ex).name, v]);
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

// ---------- Your week: workouts on the days of the week, for as long as you like ----------
// One week that repeats, or two in turn. It counts whenever no program is running.
// { two, weeks: [[{ day, w, opt }], [...]], first: the Monday of a week A, since: days before that can't be missed }
export function myWeek() {
  const m = S.getKV('myWeek'); if (!m || !Array.isArray(m.weeks)) return null;
  const tidy = l => (Array.isArray(l) ? l : []).filter(d => d && d.day >= 0 && d.day <= 6 && typeof d.w === 'string').sort((x, y) => x.day - y.day);
  return { two: !!m.two, first: m.first || ymd(weekStart()), since: m.since || '', weeks: [tidy(m.weeks[0]), tidy(m.weeks[1])] };
}
export const EMPTY_WEEK = () => ({ two: false, first: ymd(weekStart()), since: ymd(), weeks: [[], []] });
export function saveWeek(f) { const m = myWeek() || EMPTY_WEEK(); f(m); m.since = ymd(); S.setKV('myWeek', m); }
// Which of the two weeks a date falls into: 0 is week A, 1 is week B.
export const weekSide = (date = new Date(), m = myWeek()) => (m?.two ? Math.abs(Math.round((weekStart(date) - fromYmd(m.first)) / (7 * DAY)) % 2) : 0);
export const hasWeek = () => { const m = myWeek(); return !!m && (m.weeks[0].some(d => S.workout(d.w)) || (m.two && m.weeks[1].some(d => S.workout(d.w)))); };

// Everything planned for the calendar week of a date, from the running program or else from your week, each with the workout that did it.
export const planOf = (date = new Date()) => { const mon = weekStart(date); return S.keep('plan:' + ymd(mon), ['sessions', 'workouts', 'programs', 'kv', 'settings'], () => makePlan(mon)); };
function makePlan(mon) {
  const c = S.feature('programs') ? current() : null, week = c ? Math.round((mon - c.start) / (7 * DAY)) + 1 : 0, date = d => addDays(mon, d.day);
  if (c && week >= 1 && week <= c.p.weeks) return weekPlan(c.p, week).map(d => ({ ...d, week, p: c.p, run: c.run, deload: isDeload(c.p, week), done: doneOn(c.run, week, d.day), workout: S.workout(d.w), date: date(d), early: ymd(date(d)) < (c.run.since || '') }));
  const m = myWeek(); if (!m || ymd(addDays(mon, 6)) < m.since) return [];                                        // Weeks before you had it
  const side = weekSide(mon, m), left = [...inWeek(mon)].reverse(), list = m.weeks[side].map(d => ({ ...d, mine: true, two: m.two, side, done: null, workout: S.workout(d.w), date: date(d), early: ymd(date(d)) < m.since }));
  // A workout counts on its own day first. Done on another day, it counts for the first day that is still open.
  const take = (x, i) => { if (i >= 0) [x.done] = left.splice(i, 1); };
  for (const x of list) take(x, left.findIndex(s => s.workoutId === x.w && dow(s.start) === x.day));
  for (const x of list) if (!x.done) take(x, left.findIndex(s => s.workoutId === x.w));
  return list;
}
export const plannedOn = date => planOf(date).find(d => d.day === dow(date)) || null;
// Is there a plan for the calendar week of a date, even one with nothing in it?
export function covered(date = new Date()) {
  const mon = weekStart(date), c = S.feature('programs') ? current() : null, week = c ? Math.round((mon - c.start) / (7 * DAY)) + 1 : 0;
  return (!!c && week >= 1 && week <= c.p.weeks) || (hasWeek() && ymd(addDays(mon, 6)) >= myWeek().since);
}
export const hasPlan = () => covered() || (S.feature('programs') && !!current() && !current().over);
// The workouts of the plan that counts now, each with its days: from the running program, or else from your weekly plan. In the order of the week.
export const activePlan = () => S.keep('active', ['workouts', 'programs', 'kv', 'settings'], () => {
  const c = S.feature('programs') ? current() : null, run = c && !c.over ? c : null, m = run ? null : myWeek(), out = new Map();
  for (const week of run ? [...run.p.pattern, ...Object.values(run.p.custom || {})] : m ? m.weeks.slice(0, m.two ? 2 : 1) : []) for (const d of week) { const w = S.workout(d.w); if (!w) continue; const x = out.get(w.id) || { w, days: [], opt: true }; if (!x.days.includes(d.day)) x.days.push(d.day); if (!d.opt) x.opt = false; out.set(w.id, x); }
  const list = [...out.values()]; list.forEach(x => x.days.sort((a, b) => a - b)); return { name: run ? run.p.name : 'Weekly plan', list: list.sort((a, b) => a.days[0] - b.days[0]) };
});
// Your own order, once you have sorted by hand. What isn't in it yet, like a new workout, comes first.
export const inOrder = (list, key, id = w => w.id, order = S.getKV('order')) => { const o = order?.[key]; if (!o) return list; const at = new Map(o.map((x, i) => [x, i])); return [...list].sort((a, b) => (at.get(id(a)) ?? -1) - (at.get(id(b)) ?? -1)); };
// The next workout to do: today's, else one missed earlier this week, else the next one coming up. Optional ones are never missed.
export function nextPlanned() {
  const list = planOf().filter(d => d.workout), today = dow(new Date()), t = list.find(d => d.day === today), open = t && !t.done;
  if (open && !t.opt) return { ...t, when: 'today' };
  const late = !t || (open && t.opt) ? list.filter(d => d.day < today && !d.done && !d.opt && !d.early).pop() : null;
  if (late) return { ...late, when: 'missed' };
  if (open) return { ...t, when: 'today' };
  for (let i = 1; i < 21; i++) { const n = plannedOn(addDays(new Date(), i)); if (n && !n.done && n.workout) return { ...n, when: 'later', doneToday: !!t?.done }; }
  return null;
}
export const refOf = n => (n.run ? { p: n.run.id, from: n.run.start, week: n.week, day: n.day } : null);
// Without a plan: of the workouts you used in the last month, the one you did longest ago.
export function rotation() {
  const since = Date.now() - 35 * DAY, seen = new Map();
  for (const s of S.sessions()) if (s.start > since && s.workoutId && S.workout(s.workoutId) && !seen.has(s.workoutId)) seen.set(s.workoutId, s.start);
  const id = last([...seen.keys()]);
  return id ? S.workout(id) : null;
}
// How a week is going: what you did, what your plan still has for you, and the optional ones. Without a plan, your goal in Settings counts.
export function weekState(date = new Date()) {
  const done = [...inWeek(weekStart(date))].reverse(), list = planOf(date).filter(d => d.workout);
  if (!covered(date)) { const goal = S.settings().goal; return { done, goal, left: Math.max(0, goal - done.length), open: Array.from({ length: Math.max(0, goal - done.length) }, () => ({})), extra: [], planned: false }; }
  const must = list.filter(d => !d.opt && (d.done || !d.early)), open = must.filter(d => !d.done);
  return { done, goal: must.length, left: open.length, open, extra: list.filter(d => d.opt && !d.done), planned: true };
}
export const goal = () => weekState().goal;
export { ymd };
