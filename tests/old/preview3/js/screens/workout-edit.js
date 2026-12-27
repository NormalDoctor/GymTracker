// The workout builder. Every change is saved straight away; "Undo changes" goes back to how it was when you opened it.
import { html, useEffect, useRef, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as T from '../lib/train.js';
import * as nav from '../nav.js';
import { deleteWorkout, pickExercises } from '../actions.js';
import { Btn, Handle, Icon, IconBtn, PLATE_COLORS, Plate, Sheet, Stepper, Thumb, Top, moved, openMenu, useSort } from '../ui.js';
import { clone, fmtMin, fmtTime, fmtW, parseNum, toKg, uid } from '../lib/util.js';

const letters = items => { const used = new Set(items.map(i => i.group)); return 'abcdefghijklmnop'.split('').find(l => !used.has(l)); };
// A superset with only one exercise left is no longer a superset.
export function tidyGroups(items) { return items.map((it, i) => (it.group && items[i - 1]?.group !== it.group && items[i + 1]?.group !== it.group ? { ...it, group: null } : it)); }
export function toggleJoin(items, i) {                                  // Join or split item i and the one after it
  const a = items[i], b = items[i + 1], out = items.map(x => ({ ...x }));
  if (a.group && a.group === b.group) { const g = letters(items); for (let k = i + 1; k < out.length && out[k].group === a.group; k++) out[k].group = g; return tidyGroups(out); }
  const g = a.group || b.group || letters(items), old = b.group;
  out[i].group = g; for (let k = i + 1; k < out.length && (k === i + 1 || (old && out[k].group === old)); k++) out[k].group = g;
  return out;
}
const blankSets = (ex, n = 3) => Array.from({ length: n }, () => ({ id: uid('s'), k: 'work', ...(ex?.type === 't' ? { t: 30 } : ex?.type === 'dt' ? {} : ex?.type === 'wd' ? { d: 40 } : { min: 8, max: 12 }) }));

export function WorkoutEdit({ id, fresh }) {
  S.useData();
  const w = S.workout(id), before = useRef(clone(w)), nameRef = useRef(), [open, setOpen] = useState(null);
  useEffect(() => { if (fresh) setTimeout(() => nameRef.current?.focus(), 200); return () => { const x = S.workout(id); if (x && !x.preset && !x.name && !x.items.length) S.remove('workouts', id); }; }, []);
  const save = patch => { const { preset, edited, draft, ...rest } = S.workout(id); S.save('workouts', { ...rest, ...patch }); };
  const items = w?.items || [], setItems = f => save({ items: f(clone(S.workout(id).items)) }), edit = (i, f) => setItems(a => { f(a[i]); return a; });
  const sort = useSort(items.length, (a, b) => setItems(l => tidyGroups(moved(l, a, b))));
  if (!w) return html`<div class="screen"><${Top} title="" /></div>`;
  const add = () => pickExercises(ids => { const fresh = ids.map(ex => ({ id: uid('i'), ex, rest: S.settings().rest, group: null, note: '', sets: blankSets(S.exercise(ex), S.exercise(ex)?.eq === 'cardio' ? 1 : 3) })); setItems(a => [...a, ...fresh]); setOpen(fresh.length === 1 || !items.length ? fresh[0].id : null); });
  const undo = () => { const b = before.current; if (b.draft) S.save('workouts', { ...b, name: '', items: [] }); else if (b.preset && !b.edited) S.restore('workouts', id); else { const { preset, edited, ...r } = b; S.save('workouts', r); } nav.toast('Changes undone.'); };
  const menu = i => { const it = items[i], ex = S.exercise(it.ex); openMenu(ex?.name || 'Exercise', [
    ['filter', 'Edit each set', () => nav.sheet('set-details', { id, item: it.id }), false, 'Different reps per set, warm-ups, drop sets, target weights'],
    ['swap', 'Swap for another exercise', () => pickExercises(([e]) => edit(i, x => { if (S.exercise(e)?.type !== ex?.type) x.sets = blankSets(S.exercise(e), x.sets.length); x.ex = e; }), { single: true })],
    ['note', it.note ? 'Edit note' : 'Add a note', () => nav.sheet('text', { title: 'Note for this exercise', value: it.note, placeholder: 'Shown while you train', onSave: v => edit(i, x => { x.note = v; }) })],
    ['copy', 'Copy below', () => setItems(a => [...a.slice(0, i + 1), { ...clone(a[i]), id: uid('i'), group: null }, ...a.slice(i + 1)])],
    ['info', 'Open exercise page', () => nav.go('exercise', { id: it.ex })],
    ['trash', 'Remove', () => setItems(a => tidyGroups(a.filter((_, k) => k !== i))), true]]); };
  const sup = S.feature('supersets');
  return html`<div class="screen"><${Top} title=${w.preset ? 'Edit ready-made workout' : fresh ? 'New workout' : 'Edit workout'}><${IconBtn} n="more" label="More" onClick=${() => openMenu(w.name || 'Workout', [['reset', 'Undo changes', undo], ['trash', 'Delete workout', async () => { if (await deleteWorkout(w)) nav.back(); }, true]])} /><${Btn} cls="sm" onClick=${() => nav.back()} style="margin-right:8px">Done<//><//>
    <div class="pad"><label class="sr" for="w-name">Workout name</label><input class="name-in" type="text" id="w-name" ref=${nameRef} value=${w.name} placeholder="Workout name" autocomplete="off" onInput=${e => save({ name: e.target.value })} />
      <div class="flex wrap" style="margin-top:14px;justify-content:space-between"><div class="dots" role="radiogroup" aria-label="Plate colour">${PLATE_COLORS.map(([c, t]) => html`<button type="button" role="radio" key=${c} aria-checked=${w.color === c} aria-label=${t} onClick=${() => save({ color: c })}><${Plate} c=${c} s=${34} /></button>`)}</div></div>
      <label class="f"><span class="sr">Description</span><textarea id="w-note" rows="2" style="min-height:64px" value=${w.note || ''} placeholder="What is this workout for? (optional)" onInput=${e => save({ note: e.target.value })}></textarea></label></div>
    <div ref=${sort.box} style="margin-top:22px">${items.map((it, i) => { const ex = S.exercise(it.ex), next = items[i + 1], joined = next && it.group && it.group === next.group; return html`<div key=${it.id} data-sort class=${sort.drag?.i === i ? 'drag' : ''} style=${sort.style(i)}>
      <div class=${`edit-ex ${sort.drag?.i === i ? 'drag' : ''}`}><div class="hd"><${Handle} label=${`Move ${ex?.name}. Use the up and down arrow keys.`} ...${sort.handle(i)} /><button type="button" class="go" aria-expanded=${open === it.id} onClick=${() => setOpen(open === it.id ? null : it.id)}><${Thumb} ex=${ex} small /><span class="grow"><b style="font-weight:680;line-height:1.2;display:block">${ex?.name || 'Deleted exercise'}</b><span class="small soft">${T.schemeText(it)}, ${joined ? 'no rest' : `rest ${fmtTime(it.rest)}`}</span></span><${Icon} n=${open === it.id ? 'up' : 'down'} s=${20} /></button><${IconBtn} n="more" label=${`Options for ${ex?.name}`} onClick=${() => menu(i)} /></div>
        ${sort.drag == null && open === it.id && html`<${Quick} it=${it} ex=${ex} edit=${f => edit(i, f)} last=${!joined} />`}${it.note && html`<p class="small" style="margin-top:8px">${it.note}</p>`}</div>
      ${next && sup && sort.drag == null && html`<div class=${`join ${joined ? 'on' : ''}`}><button type="button" onClick=${() => setItems(a => toggleJoin(a, i))}><${Icon} n=${joined ? 'link' : 'unlink'} />${joined ? 'Superset. Tap to split' : 'Join as a superset'}</button></div>`}
      ${next && !(sup && sort.drag == null) && html`<div style="height:12px"></div>`}</div>`; })}</div>
    <div class="pad gap2">${!items.length && html`<p class="empty" style="padding-top:0">Add the exercises you want to do, in order. You can change sets, reps and rest afterwards.</p>`}<${Btn} kind=${items.length ? 'line' : 'main'} cls="full" icon="plus" onClick=${add}>Add exercises<//>${items.length > 0 && html`<p class="small soft" style="margin-top:12px;text-align:center;text-wrap:balance">About ${fmtMin(T.estimate(items))} in all. Changes are saved as you make them.</p>`}</div></div>`;
}

// Steppers for the common case: every working set has the same target.
function Quick({ it, ex, edit, last }) {
  const work = it.sets.filter(T.isWork), warm = it.sets.length - work.length, w = work[0] || {}, type = ex?.type || 'wr', reps = ['wr', 'bw', 'as'].includes(type);
  const uniform = work.every(s => s.min === w.min && s.max === w.max && s.t === w.t && s.d === w.d && s.k === 'work');
  const all = f => edit(x => x.sets.filter(T.isWork).forEach(f));
  const count = n => edit(x => { const ws = x.sets.filter(T.isWork), wm = x.sets.filter(s => !T.isWork(s)); while (ws.length < n) ws.push({ ...clone(ws[ws.length - 1] || blankSets(ex, 1)[0]), id: uid('s') }); x.sets = [...wm, ...ws.slice(0, n)]; });
  const warmups = n => edit(x => { const ws = x.sets.filter(T.isWork), wm = x.sets.filter(s => !T.isWork(s)); while (wm.length < n) wm.push({ id: uid('s'), k: 'warm', min: 10 }); x.sets = [...wm.slice(0, n), ...ws]; });
  const P = (t, c) => html`<div><span>${t}</span>${c}</div>`;
  return html`<div class="quick">${P('Sets', html`<${Stepper} label="Sets" value=${work.length} min=${1} max=${12} onChange=${count} />`)}
    ${!uniform ? P('Targets', html`<div class="step" style="padding:0 14px;min-height:46px;justify-content:flex-start"><span class="small">Different per set</span></div>`)
      : reps ? html`${P('Reps from', html`<${Stepper} label="Lowest reps" value=${w.min || 8} min=${1} max=${100} onChange=${v => all(s => { s.min = v; s.max = Math.max(s.max || v, v); })} />`)}${P('Reps to', html`<${Stepper} label="Highest reps" value=${w.max || w.min || 12} min=${1} max=${100} onChange=${v => all(s => { s.max = v; s.min = Math.min(s.min || v, v); })} />`)}`
      : type === 't' ? P('Time', html`<${Stepper} label="Time" value=${w.t || 30} min=${5} max=${3600} step=${5} time onChange=${v => all(s => { s.t = v; })} />`)
      : type === 'wd' ? P('Distance', html`<${Stepper} label="Distance" value=${w.d || 40} min=${5} max=${1000} step=${5} unit="m" onChange=${v => all(s => { s.d = v; })} />`) : null}
    ${last && P('Rest', html`<${Stepper} label="Rest" value=${it.rest} min=${0} max=${600} step=${15} time onChange=${v => edit(x => { x.rest = v; })} />`)}
    ${reps && ex?.eq !== 'body' && P('Warm-up sets', html`<${Stepper} label="Warm-up sets" value=${warm} min=${0} max=${5} onChange=${warmups} />`)}</div>`;
}

export const KINDS = { work: ['', 'Working'], warm: ['W', 'Warm-up'], drop: ['D', 'Drop set'], fail: ['F', 'To failure'] };
// Set by set: kind, reps and an optional target weight.
export function SetDetails({ id, item }) {
  S.useData();
  const w = S.workout(id), it = w?.items.find(i => i.id === item), ex = S.exercise(it?.ex), unit = S.settings().unit;
  if (!it) return null;
  const change = f => { const { preset, edited, draft, ...rest } = clone(S.workout(id)); f(rest.items.find(i => i.id === item)); S.save('workouts', rest); };
  const type = ex?.type || 'wr', reps = ['wr', 'bw', 'as'].includes(type);
  const num = (s, k, label, conv = x => x, show = x => x ?? '') => html`<input type="text" inputmode="decimal" aria-label=${label} style="min-height:44px;padding:6px 4px;text-align:center" value=${show(s[k])} onFocus=${e => e.target.select()} onChange=${e => { const v = parseNum(e.target.value); change(x => { x.sets.find(q => q.id === s.id)[k] = v == null ? null : conv(v); }); }} />`;
  return html`<${Sheet} title=${ex?.name || 'Sets'}><table class="sets"><thead><tr><th style="width:30px">Set</th><th style="width:108px">Kind</th>${reps && html`<th>From</th><th>To</th>`}${type === 't' && html`<th>Seconds</th>`}${type === 'wd' && html`<th>Metres</th>`}${type !== 't' && type !== 'dt' && html`<th>${unit}</th>`}<th style="width:44px"><span class="sr">Remove</span></th></tr></thead>
    <tbody>${it.sets.map((s, n) => html`<tr key=${s.id}><td class="num">${n + 1}</td><td><select aria-label=${`Kind of set ${n + 1}`} style="min-height:44px;padding:4px 6px;font-size:15px" value=${s.k} onChange=${e => change(x => { x.sets[n].k = e.target.value; })}>${Object.entries(KINDS).map(([k, [, t]]) => html`<option key=${k} value=${k}>${t}</option>`)}</select></td>
      ${reps && html`<td>${num(s, 'min', `Lowest reps, set ${n + 1}`)}</td><td>${num(s, 'max', `Highest reps, set ${n + 1}`)}</td>`}${type === 't' && html`<td>${num(s, 't', `Seconds, set ${n + 1}`)}</td>`}${type === 'wd' && html`<td>${num(s, 'd', `Metres, set ${n + 1}`)}</td>`}${type !== 't' && type !== 'dt' && html`<td>${num(s, 'w', `Target weight, set ${n + 1}`, v => toKg(v, unit), v => fmtW(v, unit))}</td>`}
      <td><button type="button" class="ib" aria-label=${`Remove set ${n + 1}`} disabled=${it.sets.length < 2} onClick=${() => change(x => { x.sets.splice(n, 1); })}><${Icon} n="close" s=${20} /></button></td></tr>`)}</tbody></table>
    <div class="under"><${Btn} kind="mat" cls="sm" icon="plus" onClick=${() => change(x => { x.sets.push({ ...clone(x.sets[x.sets.length - 1]), id: uid('s') }); })}>Add set<//></div>
    <p class="small soft gap">A target weight is optional. Without one, you'll see your last weight or a suggestion.</p><//>`;
}
// A one-field sheet for notes.
export function TextSheet({ title, value, placeholder, onSave }) {
  const [v, set] = useState(value || '');
  return html`<${Sheet} title=${title} foot=${html`<${Btn} cls="full" onClick=${() => nav.back(() => onSave(v.trim()))}>Save<//>`}><textarea id="note-text" rows="4" value=${v} placeholder=${placeholder} aria-label=${title} onInput=${e => set(e.target.value)}></textarea><//>`;
}
