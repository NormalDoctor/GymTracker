// Several gyms, each with its own bar, plates and machines. Kept as kv "gyms": { at: id, list: [{ id, name, bar, plates, eq, no }] }.
// eq: the kinds of equipment it has. no: exercises you marked as missing there. As long as there is no list, bar and plates in Settings count.
import * as S from '../store.js';
import { uid } from './util.js';

export const KINDS = ['bar', 'ez', 'trap', 'db', 'kb', 'cable', 'mach', 'smith', 'band', 'ball', 'plate', 'cardio'], HOME = ['bar', 'db', 'kb', 'band', 'ball', 'plate'];
export const gyms = () => (S.feature('gyms') && S.getKV('gyms')?.list) || [];
export const several = () => gyms().length > 1;
export const gym = () => { const l = gyms(); return l.find(g => g.id === S.getKV('gyms').at) || l[0] || null; };
export const gymName = id => gyms().find(g => g.id === id)?.name || '';
// Bar and plates of the gym you are in
export const gear = () => gym() || S.settings();
// Is there what an exercise needs? Your own body is always there.
export const hasGear = (ex, g = gym()) => !g || !ex || (!g.no?.includes(ex.id) && (!KINDS.includes(ex.eq) || g.eq.includes(ex.eq)));
export const missing = (ex, g = gym()) => several() && !hasGear(ex, g);

const save = f => { const k = S.getKV('gyms') || { at: null, list: [] }, n = { at: k.at, list: k.list.map(g => ({ ...g })) }; f(n); S.setKV('gyms', n); };
export const blankGym = (name = '') => { const s = S.settings(); return { id: uid('g'), name, bar: s.bar, plates: [...s.plates], eq: [...KINDS], no: [] }; };
// The first one you add turns the bar and plates from Settings into your first gym.
export function addGym(x = {}) {
  const g = { ...blankGym(), ...x };
  save(n => { if (!n.list.length) { const mine = blankGym('My gym'); n.list.push(mine); n.at = mine.id; } n.list.push(g); });
  return g.id;
}
export const editGym = (id, patch) => save(n => { const g = n.list.find(x => x.id === id); if (g) Object.assign(g, patch); });
export const useGym = id => save(n => { n.at = id; });
export const markMissing = (id, ex, gone) => save(n => { const g = n.list.find(x => x.id === id); if (g) g.no = gone ? [...new Set([...(g.no || []), ex])] : (g.no || []).filter(x => x !== ex); });
// The last one left hands its bar and plates back to Settings.
export function removeGym(id) {
  const left = gyms().filter(g => g.id !== id);
  if (!left.length) { S.setKV('gyms', null); return; }
  save(n => { n.list = left; if (n.at === id) n.at = left[0].id; });
}
// The gym of a past workout. Before you had several, you were in the first one.
export const gymOf = s => s.gym || gyms()[0]?.id || null;
// On machines and cables the same number weighs something else in every gym. Bars and dumbbells are the same everywhere.
export const byGym = ex => several() && ['mach', 'cable', 'smith'].includes(ex?.eq);
