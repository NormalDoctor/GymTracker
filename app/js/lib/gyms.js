// Where you train. Everybody has at least one gym. Kept as kv "gyms": { at, list: [{ id, name, bar, plates, eq, no, group, own, gone }], groups: [{ id, name }] }.
// at: the one you were in last. eq: the kinds of equipment it has. no: exercises you marked as missing there. gone: you don't train there any more. It
// isn't offered then, but what you did there stays.
// group: gyms with the same machines share what counts on them. own: exercises whose machine is another one here than in the rest of the group.
// As long as you changed nothing about your first gym there is no list, and its bar and plates are the ones from the settings.
import * as S from '../store.js';
import { fold, uid } from './util.js';

export const KINDS = ['bar', 'ez', 'trap', 'db', 'kb', 'cable', 'mach', 'smith', 'band', 'ball', 'plate', 'cardio'], HOME = ['bar', 'db', 'kb', 'band', 'ball', 'plate'];
const FIRST = 'first', NAME = 'My gym', first = () => { const { bar, plates } = S.settings(); return { id: FIRST, name: NAME, bar, plates: [...plates], eq: [...KINDS], no: [] }; };
// Every gym you ever trained in. The first of them is where workouts belong that don't say. Up to 1.0.1 there was a switch for several gyms: whoever had it
// off trained with the bar and plates from the settings, and finds the other gyms under "No longer in use". The first change to a gym writes that down.
export const all = () => S.keep('gyms', ['gyms', 'settings'], () => { const k = S.getKV('gyms'), l = k?.list?.length ? k.list : [first()], at = l.find(g => g.id === k?.at) || l[0]; const { bar, plates, features } = S.settings(); return k?.list && features.gyms === false ? l.map(g => (g === at ? { ...g, bar, plates: [...plates], gone: undefined } : { ...g, gone: true })) : l; });
const byId = () => S.keep('gyms by id', ['gyms', 'settings'], () => new Map(all().map(g => [g.id, g])));
export const gyms = () => all().filter(g => !g.gone);                // The ones you train in now
export const several = () => gyms().length > 1;
// The gym of the running workout, or else the last one
export const gym = () => { const l = gyms(), at = S.getKV('gyms')?.at; return byId().get(S.active()?.gym) || l.find(g => g.id === at) || l[0]; };
export const gymName = id => { const g = byId().get(id); return g ? g.name.trim() || NAME : 'A gym you removed'; };
export const gear = () => gym();                                     // Its bar and plates
// The gym of a workout. Before you had several, you were in the first one.
export const gymOf = s => s?.gym || all()[0].id;
// Is there what an exercise needs? Your own body is always there.
export const hasGear = (ex, g = gym()) => !ex || (!g.no?.includes(ex.id) && (!KINDS.includes(ex.eq) || g.eq.includes(ex.eq)));
export const missing = (ex, g = gym()) => several() && !hasGear(ex, g);

// ---------- Changing them ----------
// A group needs two gyms. When one is left alone, its label goes.
const tidy = n => { const alone = n.list.filter(g => g.group && !n.list.some(x => x !== g && x.group === g.group)); for (const g of alone) { delete g.group; delete g.own; } n.groups = n.groups.filter(x => n.list.some(g => g.group === x.id)); };
const save = f => { const k = S.getKV('gyms'), n = { at: k?.at || all()[0].id, list: all().map(g => ({ ...g })), groups: (k?.groups || []).map(x => ({ ...x })) }; f(n, id => n.list.find(g => g.id === id)); tidy(n); if (!n.groups.length) delete n.groups; put(n); };
const put = n => { S.setKV('gyms', n); if (S.settings().features.gyms === false) S.setSetting({ features: { ...S.settings().features, gyms: true } }); };
export const blankGym = (name = '') => { const { bar, plates } = gym(); return { id: uid('g'), name, bar, plates: [...plates], eq: [...KINDS], no: [] }; };
export function addGym(x = {}) { const g = { ...blankGym(), ...x }; save(n => { n.list.push(g); }); return g.id; }
export const editGym = (id, patch) => save((n, of) => { const g = of(id); if (g) Object.assign(g, patch); });
export const useGym = id => { if ((S.getKV('gyms')?.at || all()[0].id) !== id) save(n => { n.at = id; }); };
const mark = (key, id, ex, on) => save((n, of) => { const g = of(id), l = g?.[key] || []; if (g) g[key] = on ? [...new Set([...l, ex])] : l.filter(x => x !== ex); });
export const markMissing = (id, ex, on) => mark('no', id, ex, on), markOwn = (id, ex, on) => mark('own', id, ex, on);
// One with workouts in it is only not offered any more, so its history and records stay. Says whether that is so.
export function removeGym(id) {
  const used = S.sessions().some(s => gymOf(s) === id) || S.active()?.gym === id;
  save((n, of) => { if (used) of(id).gone = true; else n.list = n.list.filter(g => g.id !== id); if (n.at === id) n.at = n.list.find(g => !g.gone).id; });
  return used;
}
export const bringBack = id => save((n, of) => { delete of(id).gone; });

// ---------- Records by gym ----------
// On machines and cables the same number weighs something else in every gym. Bars and dumbbells are the same everywhere.
export const byGym = ex => ['mach', 'cable', 'smith'].includes(ex?.eq) && all().length > 1;
export const groups = () => S.getKV('gyms')?.groups || [];
export const groupOf = g => (g?.group && groups().find(x => x.id === g.group)) || null, matesOf = g => all().filter(x => g?.group && x.id !== g.id && x.group === g.group);
// Where a set on an exercise counts: in its gym, or in the whole group as long as the machine is the same there. A group itself is a place, too.
export const placeOf = (id, ex) => { const g = byId().get(id); return g?.group && !g.own?.includes(ex) ? g.group : id; };
export const placeName = id => groups().find(x => x.id === id)?.name || gymName(id);
// Puts a gym together with another gym or a group, or on its own again. A group is only this label: nothing is moved.
export function join(id, to, name = '') {
  save((n, of) => {
    const g = of(id), mate = of(to); let at = mate ? mate.group : to;
    if (mate && !at) { at = uid('gr'); mate.group = at; n.groups.push({ id: at, name: name || together(mate.name.trim() || NAME, g.name.trim() || NAME) }); }
    if (g.group !== at) delete g.own; if (at) g.group = at; else delete g.group;
    if (name) n.groups.find(x => x.id === at).name = name;
  });
}
// What two names have in common at their start, whole words only, however they are written: "Iron-Club" for "Iron-Club North" and "iron club South"
const bare = t => fold(t).replace(/[^\p{L}\p{N}]/gu, ''), ends = t => { let n = 0; return t.trim().split(/\s+/).map(w => (n += bare(w).length)); };
export function common(a, b) {
  const x = bare(a), y = bare(b), at = ends(a), to = ends(b); let n = 0; while (n < x.length && x[n] === y[n]) n++;
  const i = at.reduce((best, len, k) => (len && len <= n && to.includes(len) ? k : best), -1); return i < 0 ? '' : a.trim().split(/\s+/).slice(0, i + 1).join(' ').replace(/[\s,–-]+$/, '');
}
export const together = (a, b) => common(a, b) || `${a} + ${b}`;
// A gym you have whose name starts like this one. Words that stand in front of any gym say nothing.
const ANY = ['my', 'the', 'gym', 'fit', 'fitness', 'club', 'studio', 'sport', 'sports', 'hotel', 'silownia', 'klub', 'moja', 'moj'];
export const alike = (name, not) => gyms().find(g => g.id !== not && (c => c.length > 1 && !ANY.includes(c))(bare(common(name, g.name)))) || null;

// ---------- Gyms from another log ----------
// A backup that is added, or workouts from a file. Which of your gyms is one of theirs? The one with the same id or name. The gym every log starts with has
// the same id everywhere, so there the name decides, and one without a name goes with their first. Returns { their id: your id }.
export const named = g => !!g.name?.trim() && g.name.trim() !== NAME;
const same = (a, b) => (a.id === b.id && (a.id !== FIRST || !named(a) || !named(b))) || (named(a) && named(b) && fold(a.name.trim()) === fold(b.name.trim()));
function match(list, theirs, add) {
  const to = {}; theirs.forEach((t, i) => { const m = list.find(g => same(g, t)) || (!i && !(named(list[0]) && named(t)) && list[0]) || add(t); to[t.id] = m.id; }); return to;
}
const freshId = (t, list) => (list.some(g => g.id === t.id) || t.id === FIRST ? uid('g') : t.id);
// From a backup of your own: everything about the gyms you don't have here, with their groups. Yours stay as they are.
export function merge(k) {
  const theirs = k?.list?.filter(g => g?.id && Array.isArray(g.eq) && Array.isArray(g.plates)) || []; if (!theirs.length) return { '': all()[0].id, [FIRST]: all()[0].id };
  if (!S.getKV('gyms')) { put({ at: k.at, list: theirs, ...(k.groups?.length ? { groups: k.groups } : {}) }); return { '': theirs[0].id }; }
  let to; save(n => {
    to = match(n.list, theirs, t => { const g = { ...t, id: freshId(t, n.list), no: t.no || [] }; delete g.group; n.list.push(g); return g; });
    for (const x of k.groups || []) if (!n.groups.some(y => y.id === x.id)) n.groups.push({ ...x });
    for (const t of theirs) { const g = n.list.find(x => x.id === to[t.id]); if (!named(g) && named(t)) g.name = t.name; if (!g.group && t.group && n.groups.some(x => x.id === t.group)) { g.group = t.group; if (t.own) g.own = [...t.own]; } }
  });
  return { ...to, '': to[theirs[0].id] };
}
// Workouts from a file only bring the names along. A gym you don't have is kept as one you no longer train in, so nobody is asked about it.
export function takeNames(theirs) {
  const n = all().map(g => ({ ...g })), more = [], to = match(n, theirs, t => { const g = { ...blankGym(t.name.trim() || 'Another gym'), id: freshId(t, n), gone: true }; n.push(g); more.push(g); return g; });
  if (more.length) save(k => { k.list.push(...more); }); return to;
}

// ---------- The question where you train ----------
// The last one first, then the others by when you were there
export const byUse = () => { const last = S.fromHistory('gyms by use', () => { const m = new Map(); for (const s of S.sessions()) if (!m.has(gymOf(s))) m.set(gymOf(s), s.start); return m; }), at = gym().id, when = g => (g.id === at ? Infinity : last.get(g.id) || 0); return [...gyms()].sort((a, b) => when(b) - when(a)); };
export const lastIn = id => S.sessions().find(s => gymOf(s) === id)?.start || null;
