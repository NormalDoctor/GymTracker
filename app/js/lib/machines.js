// The setup of an exercise: what you set before you start, such as "Seat 4, pad 2, wide grip". Noted once for each exercise, and for each gym, because
// the same exercise is another machine or another rack there. Kept as kv "machines": { exercise: { gym: [[name, value]] } }. The value can be empty.
// Before there was a first gym in every log, the gym was ''. That belongs to the first one. A line without a name was a note in your own words.
import * as S from '../store.js';
import { all, gym, gyms, matesOf } from './gyms.js';
import { fold } from './util.js';

const setups = () => S.getKV('machines') || {}, own = (ex, at) => { const m = setups()[ex], l = m && (m[at] || (at === all()[0].id && m[''])); return l ? l.map(([n, v]) => (n ? [n, v] : [v, ''])) : null; };
export const here = () => gym().id;
// Whose setup counts in a gym: its own, or the one from another gym of its group, as long as the machine is the same
export function sourceOf(ex, at = here()) { if (own(ex, at)) return at; const g = all().find(x => x.id === at); return (!g?.own?.includes(ex) && matesOf(g).find(x => !x.own?.includes(ex) && own(ex, x.id)?.length)?.id) || null; }
export function settingsOf(ex, at = here()) { const from = sourceOf(ex, at); return from ? own(ex, from) : []; }
export function keep(ex, list, at = here()) {
  const m = { ...setups()[ex] }, n = { ...setups() }; if (at === all()[0].id) delete m[''];
  delete m[at]; if (list.length) m[at] = list;
  if (Object.keys(m).length) n[ex] = m; else delete n[ex]; S.setKV('machines', Object.keys(n).length ? n : null);
  // Emptied here, but the group has one: then this gym has none, and that is written down as well
  if (!list.length && sourceOf(ex, at)) S.setKV('machines', { ...n, [ex]: { ...m, [at]: [] } });
}
// "Seat 4, pad 2, wide grip". Names keep a second capital, as in "ROM".
const low = t => t.replace(/^\p{Lu}(?!\p{Lu})/u, c => c.toLowerCase());
export const up = t => t.replace(/^\p{Ll}/u, c => c.toUpperCase());
export const inWords = list => up(list.map(([n, v], i) => [i ? low(n) : n, v].filter(Boolean).join(' ')).join(', '));
export const settingsText = (ex, at) => inWords(settingsOf(ex, at));

// ---------- Names to pick from ----------
export const isMachine = ex => ['mach', 'cable', 'smith', 'cardio'].includes(ex?.eq);
const NAMES = {
  mach: ['Seat', 'Back rest', 'Pad', 'Handles', 'Foot plate', 'Start position', 'Knee pad', 'Grip'], cable: ['Height', 'Handle', 'Seat', 'Knee pad', 'Bench', 'Distance'], smith: ['Bar height', 'Stops', 'Bench', 'Feet', 'Grip'],
  cardio: ['Level', 'Incline', 'Seat', 'Resistance', 'Program'], bar: ['Rack height', 'Safety bars', 'Bench', 'Grip', 'Stance', 'Belt'], db: ['Bench', 'Grip', 'Seat'],
}, namesFor = ex => NAMES[ex?.eq] || NAMES[{ ez: 'bar', trap: 'bar', kb: 'db' }[ex?.eq]] || ['Height', 'Grip', 'Bench', 'Seat', 'Band'];
// Names you made up yourself come first, those for the same equipment before the others. Whatever is taken is left out, and typing narrows it down.
export function proposals(ex, taken, typed = '') {
  const known = new Set(Object.values(NAMES).flat().map(fold)), mine = new Map(); for (const [id, m] of Object.entries(setups())) for (const l of Object.values(m)) for (const [n] of l) if (n && !known.has(fold(n))) mine.set(fold(n), { n, near: mine.get(fold(n))?.near || S.exercise(id)?.eq === ex?.eq });
  const off = new Set(taken.map(fold)), q = fold(typed.trim()), out = []; for (const n of [...[...mine.values()].filter(x => x.near).map(x => x.n), ...namesFor(ex), ...[...mine.values()].filter(x => !x.near).map(x => x.n)]) if (!off.has(fold(n)) && fold(n).includes(q)) { off.add(fold(n)); out.push(n); }
  return out.slice(0, 8);
}
// One step up or down for what stands in a field: numbers, also halves, and letters
export function step(v, by) {
  const t = String(v).trim(); if (/^[a-z]$/i.test(t)) { const c = String.fromCharCode(t.charCodeAt(0) + by); return /^[a-z]$/i.test(c) ? c : t; }
  const n = parseFloat(t.replace(',', '.')); if (Number.isNaN(n)) return t ? t : by > 0 ? '1' : ''; const x = n + by; return x < 0 ? '0' : String(Math.round(x * 100) / 100);
}
// The gyms outside of its group that have a setup for it, to take one over
export const elsewhere = (ex, at) => { const g = all().find(x => x.id === at), mates = matesOf(g).map(x => x.id); return gyms().filter(x => x.id !== at && !mates.includes(x.id) && own(ex, x.id)?.length).map(x => [x, own(ex, x.id)]); };
