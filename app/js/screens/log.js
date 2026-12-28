// Logging a workout: the live screen, and the same table for correcting a finished one.
import { html, useEffect, useLayoutEffect, useRef, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as T from '../lib/train.js';
import * as nav from '../nav.js';
import { pickExercises } from '../actions.js';
import { Btn, Handle, Icon, IconBtn, LoadedBar, Sheet, Stepper, Thumb, Toggle, Top, moved, openMenu, useSort, useTick } from '../ui.js';
import { ago, clamp, clone, cx, digitsToSec, fmtKm, fmtShort, fmtTime, fmtW, parseNum, plural, secToDigits, toKg, toUnit, trim, uid } from '../lib/util.js';
import { KINDS as KNOWN, byGym, gear, groupOf, gym, gymName, gymOf, markMissing, markOwn, missing, placeName, placeOf, several } from '../lib/gyms.js';
import { Place, renew, what } from './gyms.js';
import { MachineLine, editMachine } from './machines.js';
import { settingsText } from '../lib/machines.js';
import { swapFor } from './similar.js';
import { keepAwake, restOver, unlockSound } from '../lib/alerts.js';
import { phoneRings } from '../android.js';
import { NotifyNote } from './android.js';
import { groupName, grouped } from './train.js';
import { KINDS, tidyGroups, toggleJoin } from './workout-edit.js';

const GHOST = { w: 'gw', r: 'gr', t: 'gt', d: 'gd' };
const head = (type, c, unit) => (c === 'w' ? { bw: `+${unit}`, as: `−${unit}` }[type] || unit : c === 'r' ? 'Reps' : c === 't' ? 'Time' : type === 'wd' ? 'Metres' : 'km');
const word = (type, c) => (c === 'w' ? { bw: 'Added weight', as: 'Help' }[type] || 'Weight' : c === 'r' ? 'Reps' : c === 't' ? 'Time' : 'Distance');
const show = (type, c, v, unit) => (v == null ? '' : c === 'w' ? fmtW(v, unit) : c === 't' ? fmtTime(v) : c === 'd' && type === 'dt' ? fmtKm(v) : trim(v));

// ---------- The live workout ----------
export function Log() {
  S.useData();
  const a = S.active(), awake = S.settings().awake;
  useEffect(() => { if (!awake) return; keepAwake(true); const v = () => !document.hidden && keepAwake(true); document.addEventListener('visibilitychange', v); return () => { document.removeEventListener('visibilitychange', v); keepAwake(false); }; }, [awake]);
  if (!a) return html`<div class="screen"><${Top} title="" /><p class="empty pad">No workout is running.</p></div>`;
  const left = a.items.flatMap(i => i.sets).filter(s => !s.done).length, done = a.items.flatMap(i => i.sets).filter(s => s.done).length;
  const discard = async () => { if (await nav.ask({ title: 'Throw this workout away?', body: done ? `The ${plural(done, 'set')} you ticked will be lost.` : 'Nothing has been logged yet.', ok: 'Throw away', bad: true })) { S.setActive(null); nav.back(); } };
  const menu = () => openMenu(a.name, [['edit', 'Rename', () => nav.sheet('text', { title: 'Workout name', value: a.name, onSave: v => v && S.editActive(x => { x.name = v; }) })], ['note', a.note ? 'Edit note' : 'Add a note', () => nav.sheet('text', { title: 'Note', value: a.note, placeholder: 'How did it go?', onSave: v => S.editActive(x => { x.note = v; }) })], a.items.length > 1 && ['grip', 'Change the order', () => nav.sheet('reorder', { items: a.items, onDone: l => S.editActive(x => { x.items = sorted(x.items, l); }) })], ['trash', 'Throw away', discard, true]]);
  return html`<div class="screen"><${Top} title=${a.name}><${Clock} a=${a} /><${IconBtn} n="more" label="More" onClick=${menu} /><${Btn} cls="sm" onClick=${() => (done ? nav.sheet('finish', { left }) : discard())} style="margin-right:8px">Finish<//><//>
    ${a.deload && html`<p class="note" style="margin-bottom:6px">Lighter week: fewer sets and less weight, on purpose.</p>`}
    ${several() && html`<div class="pad" style="padding-bottom:10px"><${Place} /></div>`}
    ${a.note && html`<p class="pad small soft" style="padding-bottom:8px">${a.note}</p>`}
    ${a.rest && html`<${NotifyNote} />`}
    <${Table} sess=${a} edit=${S.editActive} />
    <div class="pad gap2" style="display:grid;gap:10px"><${Btn} kind=${a.items.length ? 'line' : 'main'} cls="full" icon="plus" onClick=${() => pickExercises(ids => S.editActive(x => { ids.forEach(id => x.items.push(T.makeItem(id, null, { at: gymOf(x) }))); x.focus = x.focus && x.items.find(i => i.id === x.focus)?.sets.some(s => !s.done) ? x.focus : x.items[x.items.length - ids.length].id; }))}>Add exercises<//>${done > 0 && html`<${Btn} cls="full" onClick=${() => nav.sheet('finish', { left })}>Finish workout<//>`}</div></div>`;
}
const Clock = ({ a }) => { useTick(1000); return html`<span class="num soft" style="font-size:15px;padding:0 4px;font-weight:620">${fmtTime(T.duration(a))}</span>`; };

// ---------- Exercises and sets, for a live or a finished workout ----------
export function Table({ sess, edit, past }) {
  const [sel, setSel] = useState(null), [buf, setBuf] = useState(null), reveal = useRef(false), unit = S.settings().unit, C = { c: sess.color };
  const focus = past ? null : sess.focus || sess.items.find(i => i.sets.some(s => !s.done))?.id || null, find = (x, it, st) => { const i = x.items.find(q => q.id === it); return [i, i?.sets.find(s => s.id === st)]; };
  const cols = it => T.typeOf(S.exercise(it.ex)).cols, typeOf = it => S.exercise(it.ex)?.type || 'wr';
  const choose = s => { unlockSound(); setSel(s); setBuf(null); if (s && !past && sess.rest && Date.now() > sess.rest.at + sess.rest.s * 1000) edit(x => { x.rest = null; }); };
  const setFocus = id => edit(x => { x.focus = x.focus === id || (!x.focus && focus === id) ? '-' : id; });
  const [selItem, selSet] = sel ? find(sess, sel.it, sel.st) : [];

  // Write a value. A weight that differs from the plan carries over to the sets after it.
  const write = (f, v) => edit(x => { const [i, s] = find(x, sel.it, sel.st); if (!s) return; const was = s[f] ?? s[GHOST[f]]; s[f] = v; if (f === 'w' && v != null && !past) i.sets.slice(i.sets.indexOf(s) + 1).forEach(n => { if (!n.done && n.w == null && (n.k === 'warm') === (s.k === 'warm') && (n.gw === was || n.gw === s.gw || n.gw == null)) n.gw = v; }); });
  const tick = (itId, stId) => {
    unlockSound();
    const [i0, s0] = find(sess, itId, stId), ex = S.exercise(i0.ex), type = typeOf(i0);
    if (s0.done) { edit(x => { const s = find(x, itId, stId)[1]; s.done = false; x.focus = itId; }); return; }
    const need = { wr: ['w', 'r'], bw: ['r'], as: ['r'], t: ['t'], dt: [], wd: ['d'] }[type], miss = need.find(c => s0[c] == null && s0[GHOST[c]] == null) || (type === 'dt' && s0.d == null && s0.t == null && s0.gd == null && s0.gt == null ? 'd' : null);
    if (miss) { choose({ it: itId, st: stId, f: miss }); return; }
    navigator.vibrate?.(12);
    edit(x => {
      const [i, s] = find(x, itId, stId);
      for (const c of T.typeOf(ex).cols) if (s[c] == null && s[GHOST[c]] != null) s[c] = s[GHOST[c]];
      s.done = true; s.at = Date.now(); if (x.watch?.st === stId) x.watch = null;
      const next = advance(x, i, s); x.focus = next.id || (x.items.some(q => q.sets.some(z => !z.done)) ? null : '-');
      if (S.settings().autoRest && next.rest && i.rest > 0 && x.items.some(q => q.sets.some(z => !z.done))) x.rest = { at: Date.now(), s: s.k === 'warm' ? Math.min(60, i.rest) : i.rest, it: i.id }; else x.rest = null;
    });
    setSel(null); reveal.current = true;
  };
  // After a set is logged, bring the next one into view if it is hidden.
  useEffect(() => { if (!reveal.current) return; reveal.current = false; const s = S.active(), i = s?.items.find(q => q.id === s.focus) || s?.items.find(q => q.sets.some(z => !z.done)), n = i?.sets.find(z => !z.done), row = n && document.getElementById('set-' + n.id); if (!row) return; setTimeout(() => { const r = row.getBoundingClientRect(), low = innerHeight - 130; if (r.bottom > low || r.top < 60) window.scrollBy({ top: r.top < 60 ? r.top - 200 : r.bottom - low, behavior: 'smooth' }); }, 60); });
  const next = () => { const c = cols(selItem), k = c.indexOf(sel.f); if (k >= 0 && k < c.length - 1) { setSel({ ...sel, f: c[k + 1] }); setBuf(null); } else if (past || selSet.done) setSel(null); else tick(sel.it, sel.st); };
  const addSet = it => edit(x => { const i = x.items.find(q => q.id === it.id), l = i.sets[i.sets.length - 1]; i.sets.push({ id: uid('s'), k: l?.k === 'warm' ? 'work' : l?.k || 'work', min: l?.min ?? null, max: l?.max ?? null, w: past ? l?.w ?? null : null, r: past ? l?.r ?? null : null, t: past ? l?.t ?? null : null, d: past ? l?.d ?? null : null, rpe: null, done: !!past, gw: l?.w ?? l?.gw ?? null, gr: l?.r ?? l?.gr ?? null, gt: l?.t ?? l?.gt ?? null, gd: l?.d ?? l?.gd ?? null }); if (!past) x.focus = it.id; });
  // Another exercise in its place. Sets you have already done stay with the old one, and the new one takes over the rest.
  const swap = (it, e) => { const was = clone(sess); edit(x => {
    const k = x.items.findIndex(q => q.id === it.id), old = x.items[k], to = S.exercise(e), done = old.sets.filter(s => s.done), left = old.sets.filter(s => !s.done); if (past) { x.items[k] = { ...old, ex: e, name: to.name }; return; }
    const tpl = { sets: (left.length ? left : old.sets).map(s => ({ k: s.k, min: s.min, max: s.max })) }, fresh = { ...T.makeItem(e, to?.type === S.exercise(old.ex)?.type ? tpl : null, { at: gymOf(x) }), group: old.group, rest: old.rest };
    x.items[k] = fresh; if (done.length) x.items.splice(old.group ? x.items.findIndex(q => q.group === old.group) : k, 0, { ...old, sets: done, group: null }); x.focus = fresh.id;
  }); nav.toast(`Now ${S.exercise(e).name}.`, past ? null : ['Undo', () => S.active()?.id === was.id && S.setActive(was)]); };
  const instead = it => swapFor(it.ex, e => swap(it, e), sess.items.map(q => q.ex));
  const menu = (it, i) => { const ex = S.exercise(it.ex), here = gym(), name = gymName(here.id), group = !past && byGym(ex) && groupOf(here), own = here.own?.includes(it.ex), nx = sess.items[i + 1], joined = nx && it.group && it.group === nx.group; openMenu(it.name, [
    ['info', 'How to do it', () => nav.go('exercise', { id: it.ex })], ['history', 'History and records', () => nav.go('exercise', { id: it.ex, tab: 'history' })],
    !past && S.feature('machine') && ['filter', 'Setup', () => editMachine(it.ex, gymOf(sess)), false, settingsText(it.ex, gymOf(sess)) || 'Seat, pads, rack: noted once, shown every time'],
    ['note', it.note ? 'Edit note' : 'Add a note', () => nav.sheet('text', { title: it.name, value: it.note, placeholder: 'How it felt, what to try next', onSave: v => edit(x => { x.items.find(q => q.id === it.id).note = v; }) })],
    !past && ['timer', `Rest time: ${fmtTime(it.rest)}`, () => nav.sheet('rest-time', { it: it.id })],
    ['swap', 'Swap for another exercise', () => instead(it)], !past && several() && ['pin', missing(ex) ? `Is in ${name} after all` : `Not in ${name}`, () => (missing(ex) ? markMissing(here.id, it.ex, false) : (markMissing(here.id, it.ex, true), setTimeout(() => instead(it), 60)))],
    group && ['trophy', own ? `Same machine as in ${group.name} after all` : 'Different machine here', () => { markOwn(here.id, it.ex, !own); renew(it.ex); nav.toast(own ? `Counts with ${group.name} again.` : `${name} has its own records for it now.`); }, false, own ? '' : `Not the one ${group.name} has elsewhere. Gets its own records`],
    nx && ['link', joined ? 'Split the superset' : `Superset with ${nx.name}`, () => edit(x => { x.items = toggleJoin(x.items, i); })],
    sess.items.length > 1 && ['grip', 'Change the order', () => nav.sheet('reorder', { items: sess.items, onDone: l => edit(x => { x.items = sorted(x.items, l); }) })],
    ['trash', 'Remove exercise', async () => { if (!it.sets.some(s => s.done) || await nav.ask({ title: `Remove “${it.name}”?`, body: 'The sets you logged for it here will be lost.', ok: 'Remove', bad: true })) edit(x => { x.items = tidyGroups(x.items.filter(q => q.id !== it.id)); x.focus = null; }); }, true]]); };

  useEffect(() => { document.body.classList.toggle('keys-open', !!selSet); return () => document.body.classList.remove('keys-open'); }, [!!selSet]);
  useEffect(() => { document.body.classList.toggle('rest-open', !!sess.rest && !selSet); return () => document.body.classList.remove('rest-open'); }, [!!sess.rest && !selSet]);
  useLayoutEffect(() => { if (!sel) return; const id = requestAnimationFrame(() => { const row = document.querySelector('.cell.sel')?.closest('tr'), dock = document.querySelector('.dock'); if (!row || !dock) return; const r = row.getBoundingClientRect(), limit = innerHeight - dock.offsetHeight - 16; if (r.bottom > limit) window.scrollBy({ top: r.bottom - limit, behavior: 'smooth' }); else if (r.top < 110) window.scrollBy({ top: r.top - 110, behavior: 'smooth' }); }); return () => cancelAnimationFrame(id); }, [sel?.st, sel?.f]);

  const block = (it, i) => {
    const ex = S.exercise(it.ex), type = typeOf(it), open = past || focus === it.id || (it.group && sess.items.find(q => q.id === focus)?.group === it.group), done = it.sets.filter(s => s.done).length, all = done === it.sets.length && done > 0;
    return html`<section class=${cx('ex', open && 'open', all && 'done')} key=${it.id}><div class="hd"><button type="button" class="go" aria-expanded=${open} onClick=${() => (past ? nav.go('exercise', { id: it.ex }) : setFocus(it.id))}><${Thumb} ex=${ex} small=${!open} /><span class="grow"><h3 style=${open ? 'font-size:18px;font-stretch:108%' : ''}>${it.name}</h3><span class="small soft">${!open ? summaryLine(it, ex, unit) : it.sets.some(s => T.isWork(s) && s.min) && !past ? `${done} of ${it.sets.length} sets done, target ${targetText(it)}` : `${done} of ${plural(it.sets.length, 'set')} done`}</span></span>${!open && all && html`<${Icon} n="check" />`}</button>${open && !past && !all && S.feature('similar') && html`<${IconBtn} n="swap" label="Machine taken? Similar exercises" onClick=${() => instead(it)} />`}<${IconBtn} n="more" label=${`Options for ${it.name}`} onClick=${() => menu(it, i)} /></div>
      ${open && !past && missing(ex) && !all && html`<div class="hint"><p class="grow"><b style="color:var(--ink)">Not in ${gymName(gym().id)}</b><br />${KNOWN.includes(ex.eq) && !gym().eq.includes(ex.eq) ? `${gymName(gym().id)} has no ${what(ex.eq)}.` : 'You marked it as missing there.'}</p><${Btn} kind="line" cls="sm" onClick=${() => instead(it)}>Swap<//></div>`}
      ${open && html`<${Sets} it=${it} ex=${ex} type=${type} sess=${sess} past=${past} unit=${unit} sel=${sel} buf=${buf} choose=${choose} tick=${tick} edit=${edit} addSet=${addSet} />`}</section>`;
  };
  return html`<div data-c=${C.c}>${grouped(sess.items).map((g, k) => (g.items.length > 1 ? html`<div class="linked" key=${'g' + k}><div class="lab">${groupName(g.items.length)}${!past && html`<span class="soft small" style="font-weight:500">, rest after each round</span>`}</div>${g.items.map(([it, i]) => block(it, i))}</div>` : block(...g.items[0])))}
    ${selSet && html`<${Keypad} it=${selItem} s=${selSet} f=${sel.f} buf=${buf} setBuf=${setBuf} write=${write} next=${next} close=${() => setSel(null)} unit=${unit} past=${past} sess=${sess} edit=${edit} last=${cols(selItem).indexOf(sel.f) === cols(selItem).length - 1} />`}
    ${!selSet && !past && sess.rest && html`<${Rest} rest=${sess.rest} edit=${edit} next=${sess.items.find(i => i.id === focus)} gymId=${gymOf(sess)} />`}</div>`;
}
const targetText = it => { const l = T.repsOf(it.sets.filter(T.isWork)); return l ? `${l} reps` : ''; };
function summaryLine(it, ex, unit) { const d = it.sets.filter(s => s.done); return d.length ? d.filter(T.isWork).map(s => T.setText(ex, s, unit)).join(', ') || 'Warm-up done' : T.schemeText({ sets: it.sets.map(s => ({ ...s, w: null, t: s.t ?? s.tt ?? s.gt })) }); }

// Where to go after a set: round the superset, then the next set, then the next unfinished exercise.
function advance(x, i, s) {
  const open = q => q.sets.some(z => !z.done), n = i.sets.indexOf(s);
  if (i.group) {
    const g = x.items.filter(q => q.group === i.group), k = g.indexOf(i), after = g.slice(k + 1).find(q => q.sets[n] && !q.sets[n].done);
    if (after) return { id: after.id, rest: false };
    const again = g.find(open); if (again) return { id: again.id, rest: true };
  }
  if (open(i)) return { id: i.id, rest: true };
  const k = x.items.indexOf(i), nx = [...x.items.slice(k + 1), ...x.items.slice(0, k)].find(open);
  return { id: nx?.id || null, rest: true };
}

function Sets({ it, ex, type, sess, past, unit, sel, buf, choose, tick, edit, addSet }) {
  const set = S.settings(), [src, setSrc] = useState(set.prev), cols = T.typeOf(ex).cols, before = past ? sess.start : Infinity, at = gymOf(sess);
  const nth = sess.items.filter(q => q.ex === it.ex).indexOf(it), plan = sess.workoutId && T.lastTime(it.ex, { workoutId: sess.workoutId, nth, before, at }), any = T.lastTime(it.ex, { nth, before, at }), prev = src === 'plan' && plan ? plan : any, both = plan && any && plan.session !== any.session;
  // Before a set: what would make it a record. After it: whether it was one
  const won = T.trail(it.ex, it.sets, before, at), hints = !past && S.feature('reach'), near = hints && !sess.deload ? T.inReach(it.ex, it.sets, at) : null, bests = hints ? T.repBests(it.ex, it.sets, at) : [], away = prev && T.elsewhere(it.ex, prev.session, at);
  const useLast = () => edit(x => { const i = x.items.find(q => q.id === it.id); i.off = !i.off; T.ghosts(i.sets, ex, prev?.item, i.off ? null : i.hint, false); });
  const kind = (s, n) => openMenu(`Set ${n + 1}`, [...Object.entries(KINDS).map(([k, [, t]]) => [s.k === k ? 'check' : 'plus', t, () => edit(x => { x.items.find(q => q.id === it.id).sets[n].k = k; })]).map(m => (m[0] === 'check' ? m : [null, ...m.slice(1)])), ['trash', 'Remove set', () => edit(x => { const i = x.items.find(q => q.id === it.id); if (i.sets.length > 1) i.sets.splice(n, 1); else x.items = tidyGroups(x.items.filter(q => q.id !== it.id)); }), true]]);
  let work = 0;
  const first = it.sets.find(T.isWork), aim = first && (first.w ?? first.gw), canWarm = !past && type === 'wr' && aim > 0 && !it.sets.some(s => s.done || s.k === 'warm') && T.warmups(ex, aim).length > 0;
  return html`${!past && html`<${MachineLine} ex=${ex} at=${at} ask=${!it.sets.some(s => s.done)} />`}
    ${it.plan && html`<p class="small" style="margin:2px 0 6px">${it.plan}</p>`}${it.note && html`<p class="small" style="margin:2px 0 6px"><b>Note:</b> ${it.note}</p>`}
    ${it.hint && !past && !it.sets.every(s => s.done) && html`<div class="hint"><p class="grow"><b style="color:var(--ink)">${it.off ? 'Same as last time' : it.hint.title}</b><br />${it.off ? 'The suggestion is off for this exercise today.' : it.hint.why}</p>${!it.hint.far && html`<${Btn} kind="line" cls="sm" onClick=${useLast}>${it.off ? 'Suggest' : 'Use last'}<//>`}</div>`}
    ${away && !past && !it.hint?.far && html`<p class="small soft" style="margin-top:8px">“Last” is from ${placeName(placeOf(gymOf(prev.session), it.ex))}. The same number can feel different on this machine.</p>`}
    ${prev && (both || prev !== plan) && html`<p class="small soft" style="margin-top:8px">“Last” is ${prev === plan ? 'from this workout' : `from ${prev.session.name}`}.${both ? html` <button type="button" class="link small" style="min-height:28px;color:var(--ink)" onClick=${() => setSrc(prev === plan ? 'any' : 'plan')}>${prev === plan ? `Show ${any.session.name}, ${fmtShort(any.session.start)}` : `Show this workout, ${fmtShort(plan.session.start)}`}</button>` : ''}</p>`}
    ${it.fresh && !past && prev && !it.sets.some(s => s.done) && html`<p class="small soft" style="margin-top:6px">The grey numbers are the ones in your plan.</p>`}
    ${!prev && !past && !it.fresh && type === 'wr' && !it.sets.some(s => s.done) && html`<p class="small soft" style="margin-top:6px">First time with this one. Pick a weight you could lift for two or three more reps than planned.</p>`}
    <table class="sets"><thead><tr><th class="c-n">Set</th><th class="c-p">Last${prev && html`<span style="display:block;font-size:13px;line-height:1.1;font-weight:460">${fmtShort(prev.session.start)}</span>`}</th>${cols.map(c => html`<th key=${c}>${head(type, c, unit)}</th>`)}<th class="c-ok"><span class="sr">${past ? 'Remove' : 'Done'}</span>${!past && html`<${Icon} n="check" s=${18} />`}</th></tr></thead>
    <tbody>${it.sets.map((s, n) => {
      const p = T.prevSet(prev?.item, it.sets, n), no = T.isWork(s) ? ++work : 0, on = sel?.st === s.id, w = won[n], watching = sess.watch?.st === s.id;
      return html`<tr key=${s.id} id=${'set-' + s.id} class=${s.done ? 'done' : ''}><td><button type="button" class=${cx('kind', s.k !== 'work' && 'x')} aria-label=${`Set ${n + 1}, ${KINDS[s.k][1]}. Change or remove`} onClick=${() => kind(s, n)}>${KINDS[s.k][0] || no}</button></td>
        <td class="prev c-p">${p ? html`<button type="button" aria-label=${`Use last time: ${T.setText(ex, p, unit, true)}`} disabled=${s.done} style="opacity:1" onClick=${() => edit(x => { const q = x.items.find(z => z.id === it.id).sets[n]; for (const c of cols) if (p[c] != null) q[c] = p[c]; })}>${T.setText(ex, p, unit)}</button>` : '–'}</td>
        ${cols.map(c => { const v = s[c], g = s[GHOST[c]], here = on && sel.f === c; return html`<td key=${c}><button type="button" class=${cx('cell', v == null && !watching && 'ghost', here && 'sel', c === 't' && 'time')} aria-label=${`${word(type, c)}, set ${n + 1}: ${show(type, c, v ?? g, unit) || 'empty'}`} onClick=${() => choose({ it: it.id, st: s.id, f: c })}>${c === 't' && watching ? html`<${Watch} at=${sess.watch.at} goal=${s.gt} />` : show(type, c, v ?? (past ? null : g), unit) || html`<span aria-hidden="true">–</span>`}${c === 'r' && s.rpe ? html`<small style="font-size:12px;font-weight:600;vertical-align:super;margin-left:2px">@${trim(s.rpe)}</small>` : ''}</button></td>`; })}
        <td>${past ? html`<button type="button" class="ib" aria-label=${`Remove set ${n + 1}`} onClick=${() => edit(x => { const i = x.items.find(q => q.id === it.id); i.sets.splice(n, 1); if (!i.sets.length) x.items = x.items.filter(q => q !== i); })}><${Icon} n="close" s=${20} /></button>` : html`<button type="button" class="ok" aria-label=${s.done ? `Set ${n + 1} done. Tap to undo` : `Log set ${n + 1}`} aria-pressed=${s.done} onClick=${() => tick(it.id, s.id)}><${Icon} n="check" /></button>`}</td></tr>
        ${w.length > 0 && html`<tr class="pr" key=${s.id + 'p'}><td colspan=${3 + cols.length}><span class="pr-tag"><${Icon} n="trophy" />${w.includes('w') ? 'Heaviest yet' : w.includes('e') ? `Best one-rep max: ${T.recordValue('e', T.e1rm(s.w, s.r), unit)}` : w.includes('r') ? 'Most reps yet' : w.includes('t') ? 'Longest yet' : w.includes('d') ? 'Furthest yet' : 'Least help yet'}</span></td></tr>`}
        ${near?.i === n && html`<tr class="pr" key=${s.id + 'n'}><td colspan=${3 + cols.length}><span class=${cx('pr-tag', 'near', near.record && 'gold')}><${Icon} n=${near.record ? 'trophy' : 'trendUp'} />${near.text}</span></td></tr>`}
        ${!w.length && bests[n] && html`<tr class="pr" key=${s.id + 'b'}><td colspan=${3 + cols.length}><span class="pr-tag near"><${Icon} n="trendUp" />${bests[n]}</span></td></tr>`}`; })}</tbody></table>
    ${T.ormOn(ex) && html`<${MaxLine} it=${it} ex=${ex} unit=${unit} before=${before} at=${at} />`}
    <div class="under"><${Btn} kind="mat" cls="sm" icon="plus" onClick=${() => addSet(it)}>Add set<//>${canWarm && html`<${Btn} kind="mat" cls="sm" onClick=${() => edit(x => { const i = x.items.find(q => q.id === it.id); i.sets.unshift(...T.warmups(ex, aim)); })}>Add warm-ups<//>`}</div>`;
}
// Today's estimated one-rep max next to your best so far, for exercises where you have it switched on.
function MaxLine({ it, ex, unit, before, at }) {
  const now = Math.max(0, ...T.workSets(it).map(s => T.e1rm(s.w, s.r))), best = T.records(ex.id, before, at).e?.v || 0, f = v => T.recordValue('e', v, unit);
  if (!now && !best) return null;
  return html`<p class="small" style="margin-top:10px"><b>One-rep max</b> ${now ? html`today about <b class="num">${f(now)}</b>${best ? `, best so far ${f(best)}` : ''}` : html`best so far <b class="num">${f(best)}</b>`}</p>`;
}
const Watch = ({ at, goal }) => { useTick(250); const s = Math.floor((Date.now() - at) / 1000), rang = useRef(false); useEffect(() => { if (goal && s >= goal && !rang.current) { rang.current = true; if (s < goal + 3 && !phoneRings()) restOver(); } }); return fmtTime(s); };

// ---------- The number pad ----------
function Keypad({ it, s, f, buf, setBuf, write, next, close, unit, last, past, sess, edit }) {
  const ex = S.exercise(it.ex), type = ex?.type || 'wr', dec = f === 'w' || (f === 'd' && type === 'dt'), val = s[f] ?? s[GHOST[f]], n = it.sets.indexOf(s), watching = sess.watch?.st === s.id;
  const step = f === 'w' ? T.unitStep(ex || {}, unit) : f === 't' ? (type === 'dt' ? 60 : 5) : f === 'd' ? (type === 'dt' ? 0.5 : 5) : 1;
  const at = gymOf(sess), prev = T.prevSet((T.lastTime(it.ex, { workoutId: S.settings().prev === 'plan' ? sess.workoutId : null, before: past ? sess.start : Infinity, at }) || T.lastTime(it.ex, { before: past ? sess.start : Infinity, at }))?.item, it.sets, n)?.[f];
  const toStore = str => { if (f === 't') return str ? digitsToSec(str) : null; const v = parseNum(str); return v == null ? null : f === 'w' ? toKg(v, unit) : f === 'd' && type === 'dt' ? Math.round(v * 1000) : Math.round(v); };
  const now = () => (s[f] == null ? '' : f === 't' ? secToDigits(s[f]) : show(type, f, s[f], unit));
  const type1 = k => { let b = buf ?? ''; if (k === '<') b = (buf ?? now()).slice(0, -1); else if (k === '.') { if (!dec || b.includes('.')) return; b = (b || '0') + '.'; } else { b = b === '0' ? k : b + k; if (f === 'r' && b.length > 3) return; if (f === 't' && b.length > 6) return; if (/\.\d{3}/.test(b) || (f === 'w' && parseNum(b) > 1500) || (f === 'd' && parseNum(b) > (dec ? 1000 : 9999))) return; } setBuf(b); write(f, toStore(b)); };
  const bump = d => { const base = f === 'w' ? toUnit(val || 0, unit) : f === 'd' && type === 'dt' ? (val || 0) / 1000 : val || 0, v = Math.max(0, Math.round((base + d * step) * 100) / 100); setBuf(null); write(f, f === 'w' ? toKg(v, unit) : f === 'd' && type === 'dt' ? Math.round(v * 1000) : v); };
  const same = () => { if (prev != null) { setBuf(null); write(f, prev); } };
  const watch = () => edit(x => { if (watching) { const q = x.items.find(i => i.id === it.id).sets[n]; q.t = Math.round((Date.now() - x.watch.at) / 1000); x.watch = null; } else x.watch = { st: s.id, at: Date.now() }; });
  const keys = useRef(); keys.current = e => { if (e.target.closest?.('input,textarea,[role=dialog]')) return; if (/^\d$/.test(e.key)) type1(e.key); else if (e.key === '.' || e.key === ',') type1('.'); else if (e.key === 'Backspace') type1('<'); else if (e.key === 'Enter') { e.preventDefault(); next(); } else if (e.key === 'ArrowUp') { e.preventDefault(); bump(1); } else if (e.key === 'ArrowDown') { e.preventDefault(); bump(-1); } else if (e.key === 'Escape') close(); };
  useEffect(() => { const k = e => keys.current(e); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, []);
  const plates = f === 'w' && T.usesPlates(ex) && unit === 'kg' && val > 0 ? T.platesFor(val, T.barWeight(ex), gear().plates) : null, stepT = f === 't' ? (step === 60 ? '1 min' : `${step} s`) : trim(step);
  const K = (k, t = k) => html`<button type="button" onClick=${() => type1(k)} aria-label=${k === '<' ? 'Delete' : k === '.' ? 'Decimal point' : k}>${t}</button>`;
  return html`<div class="dock" role="group" aria-label="Number pad"><div>
    <div class="padtop"><span class="grow"><b>${word(type, f)}</b><span class="soft small"> set ${n + 1}${plates ? `. Per side: ${plates.plates.length ? plates.plates.map(p => trim(p)).join(' + ') : 'just the bar'}${plates.left ? `, ${trim(plates.left)} kg missing` : ''}` : f === 'w' && ex?.eq === 'db' ? '. Per dumbbell' : f === 'w' && T.usesPlates(ex) && val && val < T.barWeight(ex) ? `. Lighter than the ${trim(T.barWeight(ex))} kg bar` : ''}</span></span>${!past && sess.rest && html`<${RestPill} rest=${sess.rest} />`}<${IconBtn} n="down" label="Close number pad" onClick=${close} /></div>
    ${plates && html`<div style="padding:0 14px 2px"><${LoadedBar} plates=${plates.plates} h=${62} /></div>`}
    ${f === 'r' && S.feature('rpe') && html`<div class="chips" role="group" aria-label="Effort, RPE" style="margin:2px 0 0;padding:2px 10px 4px"><span class="small soft" style="align-self:center;flex:none">Effort</span>${[6, 7, 7.5, 8, 8.5, 9, 9.5, 10].map(v => html`<button type="button" class="chip" style="min-height:36px;padding:0 12px" aria-pressed=${s.rpe === v} key=${v} onClick=${() => write('rpe', s.rpe === v ? null : v)}>${v}</button>`)}</div>`}
    <div class="pad4">${K('1')}${K('2')}${K('3')}<button type="button" class="k" onClick=${() => bump(-1)} aria-label=${`Less by ${stepT}`}>− ${stepT}</button>${K('4')}${K('5')}${K('6')}<button type="button" class="k" onClick=${() => bump(1)} aria-label=${`More by ${stepT}`}>+ ${stepT}</button>${K('7')}${K('8')}${K('9')}<button type="button" class="k" disabled=${prev == null} onClick=${same}>${prev != null ? `Last: ${show(type, f, prev, unit)}` : 'No last'}</button>
      ${f === 't' && !past ? html`<button type="button" class="k" onClick=${watch} aria-label=${watching ? 'Stop the stopwatch' : 'Start the stopwatch'}>${watching ? 'Stop' : 'Timer'}</button>` : dec ? K('.') : html`<button type="button" disabled aria-hidden="true"></button>`}${K('0')}${K('<', html`<${Icon} n="backspace" />`)}<button type="button" class="k main" onClick=${next}>${!last ? 'Next' : past || s.done ? 'Done' : 'Log set'}</button></div></div></div>`;
}

// ---------- Rest ----------
const RestPill = ({ rest }) => { useTick(500); const left = rest.s - (Date.now() - rest.at) / 1000; return left > 0 ? html`<span class="num small" style="background:var(--mat);border-radius:8px;padding:5px 9px">Rest ${fmtTime(Math.ceil(left))}</span>` : null; };
function Rest({ rest, edit, next, gymId }) {
  useTick(250);
  const left = rest.s - (Date.now() - rest.at) / 1000, over = left <= 0, rang = useRef(over && left < -2), add = d => edit(x => { if (x.rest) x.rest.s = Math.max(5, x.rest.s + d); });
  useEffect(() => { if (over && !rang.current) { rang.current = true; if (!phoneRings()) restOver(); } if (!over) rang.current = false; if (left < -90) edit(x => { x.rest = null; }); });
  const s = next?.sets.find(z => !z.done), ex = next && S.exercise(next.ex), unit = S.settings().unit, machine = next && S.feature('machine') && !next.sets.some(z => z.done) && settingsText(next.ex, gymId);
  return html`<div class=${cx('dock rest', over && 'over')} role="timer"><div class="rail" aria-hidden="true"><i style=${{ transform: `scaleX(${clamp(left / rest.s, 0, 1)})` }}></i></div><span class="n">${over ? 'Go' : fmtTime(Math.ceil(left))}</span><span class="grow small" style="line-height:1.3">${next && s ? html`<span style="display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${next.name}</span>${s.gw != null || s.gr != null || s.w != null ? html`<b>${T.setText(ex, { w: s.w ?? s.gw, r: s.r ?? s.gr, t: s.t ?? s.gt, d: s.d ?? s.gd }, unit, true)}</b>` : ''}${machine && html`<span style="display:block">${machine}</span>`}` : 'Rest'}</span>
    ${over ? html`<${IconBtn} n="close" label="Close" onClick=${() => edit(x => { x.rest = null; })} />` : html`<button type="button" class="ib num" style="font-size:15px" aria-label="15 seconds less" onClick=${() => add(-15)}>−15</button><button type="button" class="ib num" style="font-size:15px" aria-label="15 seconds more" onClick=${() => add(15)}>+15</button><${Btn} kind="mat" cls="sm" onClick=${() => edit(x => { x.rest = null; })}>Skip<//>`}</div>`;
}
export function RestTime({ it }) {
  S.useData();
  const i = S.active()?.items.find(q => q.id === it), [v, set] = useState(i?.rest || 0); nav.useAsk(v); if (!i) return null;
  return html`<${Sheet} title="Rest time" foot=${html`<${Btn} cls="full" onClick=${() => nav.back(() => S.editActive(x => { x.items.find(q => q.id === it).rest = v; }))}>Save<//>`}><div class="flex" style="justify-content:space-between"><span>${i.name}</span><${Stepper} label="Rest" value=${v} min=${0} max=${600} step=${15} time onChange=${set} /></div><p class="small soft gap">Just for today. To change it for good, edit the workout.</p><//>`;
}
// The items in the order of a list of ids. Anything added in the meantime stays at the end.
const sorted = (items, ids) => { const at = new Map(ids.map((x, i) => [x, i])); return tidyGroups([...items].sort((a, b) => (at.get(a.id) ?? 999) - (at.get(b.id) ?? 999))); };
export function Reorder({ items, onDone }) {
  const [l, set] = useState(items), sort = useSort(l.length, (a, b) => set(x => moved(x, a, b))); nav.useAsk(l.map(i => i.id));
  return html`<${Sheet} title="Change the order" foot=${html`<${Btn} cls="full" onClick=${() => nav.back(() => onDone(l.map(i => i.id)))}>Done<//>`}><div ref=${sort.box}>${l.map((it, i) => html`<div data-sort key=${it.id} style=${{ ...sort.style(i), background: 'var(--paper)' }}><div class="row"><${Handle} label=${`Move ${it.name}. Use the up and down arrow keys.`} ...${sort.handle(i)} /><span class="grow"><b>${it.name}</b></span></div></div>`)}</div><//>`;
}

// ---------- Finishing ----------
export function FinishSheet() {
  S.useData();
  const a = S.active(), [count, setCount] = useState(true); if (!a) return null;
  const open = a.items.flatMap(i => i.sets.filter(s => !s.done).map(s => [i, s])), typed = open.filter(([i, s]) => T.typeOf(S.exercise(i.ex)).cols.some(c => c !== 'w' && s[c] != null));
  const go = () => nav.closeSheets(() => {
    const x = clone(a); if (count) x.items.forEach(i => i.sets.forEach(s => { if (!s.done && typed.some(([, t]) => t.id === s.id)) s.done = true; }));
    const s = T.finish(x); if (x.manual) s.end = s.start + T.estimate(s.items) * 1000;
    S.save('sessions', s); S.setActive(null); nav.replace('summary', { id: s.id });
  });
  return html`<${Sheet} title="Finish workout?" foot=${html`<${Btn} cls="full" onClick=${go}>Finish and save<//>`}>
    <p>${plural(a.items.flatMap(i => i.sets).filter(s => s.done).length, 'set')} logged${a.manual ? '' : ` in ${fmtTime(T.duration(a))}`}.${open.length - typed.length > 0 ? ` ${plural(open.length - typed.length, 'empty set')} won't be saved.` : ''}</p>
    ${typed.length > 0 && html`<${Toggle} on=${count} onChange=${setCount} title=${`Count ${plural(typed.length, 'set')} you filled in but didn't tick`} />`}<//>`;
}
export { fmtShort };
