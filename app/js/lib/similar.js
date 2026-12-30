// Exercises that can stand in for another one: they work the same muscles in about the same way.
import * as S from '../store.js';
import * as T from './train.js';
import { hasGear } from './gyms.js';
import { byName } from './util.js';
import { isStretch } from '../data/exercises.js';

// Main muscles count fully, the first of them most, helping ones a little.
const load = ex => { const v = {}; (ex.main || []).forEach((m, i) => { v[m] = i ? 0.8 : 1; }); (ex.help || []).forEach(m => { v[m] ??= 0.35; }); return v; };
const alike = (a, b) => { let dot = 0, x = 0, y = 0; for (const k in a) { x += a[k] ** 2; if (b[k]) dot += a[k] * b[k]; } for (const k in b) y += b[k] ** 2; return x && y ? dot / Math.sqrt(x * y) : 0; };
const LEGS = ['quads', 'hamstrings', 'glutes', 'calves', 'adductors', 'abductors'], bare = (e, ex) => (e.eq === 'body' && ex.type === 'wr' && LEGS.includes(e.main[0]) ? 0.1 : 0);    // For legs, your own weight alone is a long way from a loaded bar
const way = t => (['wr', 'bw', 'as'].includes(t) ? 'reps' : t === 't' ? 'time' : 'far');

// { known: the ones you have logged before, more: the others, away: what this gym doesn't have }. The closest come first.
export function similar(ex, { skip = [] } = {}) {
  const mine = load(ex), out = { known: [], more: [], away: [] };
  if (!ex.main?.length) return out;
  for (const e of S.exercises().values()) {
    if (e.id === ex.id || skip.includes(e.id) || !e.main?.length || !e.main.some(m => ex.main.includes(m)) || isStretch(e) !== isStretch(ex)) continue;
    const last = T.lastTime(e.id); if (!last && !S.isMine(e) && !S.showReady('exercises')) continue;
    const at = alike(mine, load(e)) * (way(e.type) === way(ex.type) ? 1 : 0.7) + (e.main[0] === ex.main[0] ? 0.06 : 0) + (e.eq !== ex.eq ? 0.01 : 0) - bare(e, ex); if (at < 0.72) continue;
    (!hasGear(e) ? out.away : last ? out.known : out.more).push({ ex: e, at, last });
  }
  for (const k in out) out[k].sort((a, b) => (b.ex.star ? 0.05 : 0) - (a.ex.star ? 0.05 : 0) + (b.at - a.at) || byName(a.ex, b.ex));
  return out;
}
