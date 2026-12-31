// Foods that were added from a file before the app had them itself. An update can bring thousands of products, and whoever imported the same ones
// would have each of them twice. So an untouched copy is put together with the ready-made food: what was logged, planned, cooked, priced and starred
// points to that one from then on, and the copy goes. A copy that was changed in any way stays, and takes the place of the ready-made one in lists.
import { fold } from './lib/util.js';

const names = new WeakMap(), VALUES = ['kcal', 'p', 'c', 'sug', 'fib', 'f', 'sat', 'salt'];
// Brand, name and unit as one text, to compare foods by
export const sameName = o => { let t = names.get(o); if (!t) names.set(o, t = fold(`${(o.brand || '').trim()}|${o.name.trim()}|${o.u || 'g'}`)); return t; };
const fromFile = (o, p) => !o.notes || o.notes === p.about || o.notes.startsWith('From Open Food Facts (openfoodfacts.org)');
const equal = (o, p) => fromFile(o, p) && !o.photos?.length && (o.kind || '') === (p.kind || '') && JSON.stringify(o.por || []) === JSON.stringify(p.por) && Object.keys(o.n || {}).every(k => VALUES.includes(k)) && VALUES.every(k => Math.abs((o.n[k] ?? -1) - (p.n[k] ?? -1)) < 0.01);
// Your copies, as a map from their id to the ready-made food
export function copiesOf(own, ready) {
  const mine = own.filter(o => o.custom && o.brand && o.name && !o.hidden), out = new Map(); if (!mine.length) return out;
  const by = new Map(), want = new Set(mine.map(sameName)); for (const p of ready) if (p.brand) { const k = sameName(p); if (want.has(k)) by.set(k, [...(by.get(k) || []), p]); }
  for (const o of mine) { const l = (by.get(sameName(o)) || []).filter(p => equal(o, p)), p = l.find(x => x.codes.some(c => o.codes?.includes(c))) || l[0]; if (p) out.set(o.id, p); }
  return out;
}
