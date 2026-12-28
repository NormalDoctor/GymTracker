// What you set on a machine before you start, such as "Seat 4, pad 2": for each exercise, and for each gym, because the same exercise is
// another machine there. Kept as kv "machines": { exercise: { gym: [[name, value]] } }. A line without a name is a note in your own words.
// As long as there is no list of gyms, the gym is ''. That belongs to the first gym once you have several.
import * as S from '../store.js';
import { gym, gyms } from './gyms.js';

export const isMachine = ex => ['mach', 'cable', 'smith', 'cardio'].includes(ex?.eq);
const NAMES = { mach: ['Seat', 'Back rest', 'Pad', 'Handles', 'Foot plate', 'Start'], cable: ['Height', 'Seat', 'Handle', 'Pad'], smith: ['Bar height', 'Stops', 'Bench', 'Feet'], cardio: ['Level', 'Incline', 'Seat', 'Resistance'], bar: ['Rack height', 'Safety bars', 'Bench', 'Grip'], db: ['Bench', 'Grip'] };
export const namesFor = ex => NAMES[ex?.eq] || (['ez', 'trap'].includes(ex?.eq) ? NAMES.bar : ['Seat', 'Height', 'Bench', 'Grip']);
export const title = ex => (['bar', 'ez', 'trap', 'db'].includes(ex?.eq) ? 'Rack and bench' : 'Machine settings');

const all = () => S.getKV('machines') || {}, first = () => gyms()[0]?.id || '';
export const here = () => gym()?.id || '';
export function settingsOf(ex, at = here()) { const m = all()[ex]; return (m && (m[at] || (at === first() && m['']) || (!at && Object.values(m)[0]))) || []; }
export function keep(ex, list, at = here()) {
  const m = at ? { ...all()[ex] } : {}, n = { ...all() }; if (at === first()) delete m[''];
  if (list.length) m[at] = list; else delete m[at];
  if (Object.keys(m).length) n[ex] = m; else delete n[ex]; S.setKV('machines', Object.keys(n).length ? n : null);
}
// "Seat 4, pad 2, wide grip". Names keep a second capital, as in "ROM".
const low = t => t.replace(/^\p{Lu}(?!\p{Lu})/u, c => c.toLowerCase());
export const inWords = list => list.map(([n, v], i) => [i ? low(n) : n, v].filter(Boolean).join(' ')).join(', ');
export const settingsText = (ex, at) => inWords(settingsOf(ex, at));
// One step up or down for what stands in a field: numbers, also halves, and letters
export function step(v, by) {
  const t = String(v).trim(); if (/^[a-z]$/i.test(t)) { const c = String.fromCharCode(t.charCodeAt(0) + by); return /^[a-z]$/i.test(c) ? c : t; }
  const n = parseFloat(t.replace(',', '.')); if (Number.isNaN(n)) return t ? t : by > 0 ? '1' : ''; const x = n + by; return x < 0 ? '0' : String(Math.round(x * 100) / 100);
}
