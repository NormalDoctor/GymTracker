// The small form of something shared, for a QR code: without what the other phone fills in by itself, and with lists of values instead of
// names and values. What one version writes, every later one has to read. So new fields only ever go to the end of a list.
const LISTS = {
  workouts: ['id', 'name', 'color', 'note', 'items'], items: ['ex', 'rest', 'group', 'note', 'sets'], sets: ['min', 'max', 'k', 't', 'w', 'd'],
  programs: ['name', 'note', 'weeks', 'deload', 'pattern'], days: ['day', 'w', 'opt'],
  exercises: ['id', 'name', 'type', 'eq', 'main', 'help', 'steps', 'cue', 'pl', 'notes', 'link', 'step', 'bar', 'img'],
  recipes: ['id', 'name', 'color', 'serves', 'time', 'tags', 'items', 'steps', 'pl', 'notes', 'link', 'cooked'], parts: ['f', 'q', 'u', 'note', 'text', 'name'],
  foods: ['id', 'name', 'cat', 'u', 'n', 'por', 'brand', 'kind', 'codes', 'pl', 'notes'],
};
const TOP = ['name', 'workouts', 'programs', 'exercises', 'recipes', 'foods', 'week', 'plan', 'shopping'];
const nothing = v => v == null || v === '' || v === false || (Array.isArray(v) && !v.length);
// Values in the order of the fields. '' stands for one that isn't there, and there is none at the end.
const row = (kind, o, how = {}) => { const l = LISTS[kind].map(k => { const v = how[k] ? how[k](o[k], o) : o[k]; return nothing(v) ? '' : v; }); while (l.length && l[l.length - 1] === '') l.pop(); return l; };
const back = (kind, l, how = {}) => { const o = {}; LISTS[kind].forEach((k, i) => { const v = Array.isArray(l) ? l[i] : undefined; if (v !== undefined && v !== '') o[k] = how[k] ? how[k](v) : v; }); return o; };
const list = v => (Array.isArray(v) ? v : []);
// 593.1299999999999 is 593.13. Six figures are more than any weight or nutrient has.
const tidy = (k, v) => (typeof v === 'number' && !Number.isInteger(v) ? +v.toPrecision(6) : v);

// Equal sets in a row are one with a number in front
const sets = l => { const out = []; for (const s of l) { const r = row('sets', { ...s, k: s.k === 'work' ? '' : s.k }), last = out[out.length - 1]; if (last && JSON.stringify(last.slice(1)) === JSON.stringify(r)) last[0]++; else out.push([1, ...r]); } return out; };
const unsets = l => list(l).flatMap(([n, ...r]) => Array.from({ length: Math.min(30, Math.max(1, n | 0)) }, () => ({ k: 'work', ...back('sets', r) })));

export function pack(p) {
  // Long ids become short ones. Those of ready-made things stay, because the other phone knows them.
  const ids = new Map(); for (const k of ['workouts', 'exercises', 'recipes', 'foods']) for (const o of list(p[k])) ids.set(o.id, '~' + ids.size.toString(36)); const id = v => ids.get(v) || v;
  const days = l => l.map(d => row('days', d, { w: id, opt: v => (v ? 1 : '') })), out = {
    name: p.name, workouts: list(p.workouts).map(w => row('workouts', w, { id, items: l => l.map(i => row('items', i, { ex: id, sets })) })),
    programs: list(p.programs).map(g => row('programs', g, { pattern: l => l.map(days) })), exercises: list(p.exercises).map(e => row('exercises', e, { id })),
    recipes: list(p.recipes).map(r => row('recipes', r, { id, items: l => l.map(i => row('parts', i, { f: id, name: (v, x) => (ids.has(x.f) ? '' : v) })) })), foods: list(p.foods).map(f => row('foods', f, { id, kind: id })),
    week: p.week && { two: p.week.two, weeks: p.week.weeks.map(days) }, plan: p.plan && { from: p.plan.from, days: p.plan.days, list: p.plan.list.map(({ f, r, ...e }) => ({ ...e, ...(f ? { f: id(f) } : {}), ...(r ? { r: id(r) } : {}) })) }, shopping: list(p.shopping).map(x => ({ ...x, id: undefined, ...(x.f ? { f: id(x.f) } : {}) })),
  };
  const l = TOP.map(k => (nothing(out[k]) ? '' : out[k])); while (l[l.length - 1] === '') l.pop(); return JSON.stringify(l, tidy);
}
export function unpack(text) {
  const l = JSON.parse(text); if (!Array.isArray(l)) throw new Error('not a list'); const p = Object.fromEntries(TOP.map((k, i) => [k, l[i] === '' ? undefined : l[i]])), days = d => list(d).map(x => back('days', x, { opt: Boolean }));
  return { ...p, workouts: list(p.workouts).map(w => back('workouts', w, { items: x => list(x).map(i => back('items', i, { sets: unsets })) })), programs: list(p.programs).map(g => back('programs', g, { pattern: x => list(x).map(days) })), exercises: list(p.exercises).map(e => back('exercises', e)),
    recipes: list(p.recipes).map(r => back('recipes', r, { items: x => list(x).map(i => back('parts', i)) })), foods: list(p.foods).map(f => back('foods', f)), week: p.week && { two: !!p.week.two, weeks: list(p.week.weeks).map(days) } };
}
