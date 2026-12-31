// The exercise library: browsing, picking, one exercise's page, and making your own.
import { html, useEffect, useMemo, useRef, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as T from '../lib/train.js';
import * as nav from '../nav.js';
import { quickExercise, start } from '../actions.js';
import { Bodies, Btn, Chip, Icon, IconBtn, Ink, LineChart, Photo, Row, SearchBox, Sec, Seg, Sheet, Stepper, Thumb, Toggle, Top, Words, exSub, levels, openMenu, useGrow } from '../ui.js';
import { gym, gymName, gymOf, placeName, placeOf, several } from '../lib/gyms.js';
import { Where } from './gyms.js';
import { SimilarList } from './similar.js';
import { MachineSection, editMachine } from './machines.js';
import { EQUIPMENT, GROUPS, MUSCLES, TYPES, isStretch } from '../data/exercises.js';
import { ago, big, byName, cx, fmtFull, fmtKm, fmtShort, fmtTime, fmtW, find, trim, uid, vocabulary } from '../lib/util.js';

let remembered = { q: '', group: 'all', eq: [] };
// The searchable list. Tapping a row calls onTap. In picking mode the chosen rows are ticked.
export function ExerciseBrowser({ onTap, onCreate, picked, keep = true }) {
  const [f, setF] = useState(keep ? remembered : { q: '', group: 'all', eq: [] }), [showEq, setShowEq] = useState(f.eq.length > 0);
  const all = S.visible('exercises', S.exercises()), idx = S.searchIndex(), found = f.q.trim() ? find(all, e => ' ' + idx.get(e.id), f.q, () => S.keep('exWords', ['exercises'], () => vocabulary(idx.values()))) : null, g = GROUPS.find(x => x.id === f.group);
  const inGroup = e => (f.group === 'all' ? true : f.group === 'star' ? e.star : f.group === 'mine' ? S.isMine(e) : ['cardio', 'stretch'].includes(f.group) ? e.eq === f.group : !isStretch(e) && e.main?.some(m => g.m.includes(m)));
  const list = all.filter(e => inGroup(e) && (!f.eq.length || f.eq.includes(e.eq)) && (!found || found.has(e)));
  const recent = useMemo(() => { const n = {}; S.sessions().slice(0, 24).forEach(s => s.items.forEach(i => { n[i.ex] = (n[i.ex] || 0) + 1; })); return n; }, []);
  // With no search: the ones you use most come first, then A to Z. With a search: names that start with the words come first.
  const used = !f.q && f.group === 'all' && !f.eq.length ? list.filter(e => recent[e.id] || e.star).sort((a, b) => (b.star ? 1 : 0) - (a.star ? 1 : 0) || (recent[b.id] || 0) - (recent[a.id] || 0)).slice(0, 8) : [];
  const q = f.q.trim().toLowerCase(), rest = list.filter(e => !used.includes(e)).sort((a, b) => (q ? found.get(a).cut - found.get(b).cut || (b.name.toLowerCase().startsWith(q) ? 1 : 0) - (a.name.toLowerCase().startsWith(q) ? 1 : 0) || (recent[b.id] || 0) - (recent[a.id] || 0) : 0) || byName(a, b));
  const [shown, more, again] = useGrow(rest.length, { first: 36, from: keep && remembered.shown, keep: keep && (n => { remembered.shown = n; }) });
  const set = patch => { const n = { ...f, ...patch, shown: 36 }; setF(n); again(); if (keep) remembered = n; }, exact = all.some(e => e.name.toLowerCase() === q);
  const line = e => { const on = picked?.includes(e.id); return html`<li key=${e.id}><${Row} onClick=${() => onTap(e.id)} aria-pressed=${picked ? !!on : null} left=${html`<${Thumb} ex=${e} />`} title=${e.name} sub=${S.settings().showPl && e.pl && f.q && !idx.get(e.id).startsWith(q) ? e.pl : exSub(e) || 'Your exercise'}
    right=${picked ? html`<span class="ok" style=${on ? 'background:var(--ink);color:var(--paper);box-shadow:none;width:34px;height:34px' : 'width:34px;height:34px'}>${on && html`<${Icon} n="check" s=${20} />`}</span>` : e.star && html`<${Icon} n="star" fill s=${18} />`} /></li>`; };
  return html`<div class="pad" style="padding-top:12px">
    <div class="flex"><div class="grow"><${SearchBox} value=${f.q} onInput=${v => set({ q: v })} placeholder="Search in English or Polish" label="Search exercises" /></div><${IconBtn} n="filter" label="Filter by equipment" aria-expanded=${showEq} onClick=${() => { setShowEq(!showEq); if (showEq) set({ eq: [] }); }} style=${showEq ? 'background:var(--ink);color:var(--paper);height:50px' : 'height:50px'} /></div>
    <div class="chips" role="group" aria-label="Muscle group">${[['all', 'All'], ...GROUPS.map(x => [x.id, x.name]), ['cardio', 'Cardio'], ['stretch', 'Stretches'], ['star', 'Favourites'], ['mine', 'Your own']].map(([v, t]) => html`<${Chip} key=${v} on=${f.group === v} onClick=${() => set({ group: v })}>${t}<//>`)}</div>
    ${showEq && html`<div class="chips" role="group" aria-label="Equipment" style="margin-top:4px">${Object.entries(EQUIPMENT).filter(([k]) => !['cardio', 'stretch'].includes(k)).map(([k, t]) => html`<${Chip} key=${k} on=${f.eq.includes(k)} onClick=${() => set({ eq: f.eq.includes(k) ? f.eq.filter(x => x !== k) : [...f.eq, k] })}>${t}<//>`)}</div>`}
    ${f.q.trim() && !exact && html`<${Row} cls="last" onClick=${() => onCreate(f.q.trim())} left=${html`<span class="thumb" style="display:grid;place-items:center;background:var(--mat)"><${Icon} n="plus" /></span>`} title=${`Create “${f.q.trim()}”`} sub="A name is enough. You can add details later." />`}
    ${used.length > 0 && html`<h3 style="margin:14px 0 2px">Used most</h3><ul>${used.map(line)}</ul><h3 style="margin:20px 0 2px">All exercises</h3>`}
    <ul>${rest.slice(0, shown).map(line)}</ul><div ref=${more}></div>
    ${!list.length && !f.q && html`<p class="empty">${f.group === 'star' ? 'Tap the star on an exercise to keep it here.' : f.group === 'mine' ? 'Exercises you create show up here.' : 'Nothing matches these filters.'}</p>`}
    ${!f.q && html`<div class="gap"><${Btn} kind="line" cls="full" icon="plus" onClick=${() => onCreate('')}>New exercise<//></div>`}
    ${!S.showReady('exercises') && html`<button type="button" class="link small" style="margin-top:14px" onClick=${() => S.setReady('exercises', true)}>Show the ready-made exercises</button>`}
  </div>`;
}

// A sheet for adding exercises to a workout.
export function PickSheet({ title, single, onPick }) {
  S.useData();
  const [picked, set] = useState([]), [name, setName] = useState(null); nav.useAsk(picked);
  const tap = id => { if (single) onPick([id]); else set(picked.includes(id) ? picked.filter(x => x !== id) : [...picked, id]); };
  const create = n => { if (!n) { setName(''); return; } const e = quickExercise(n); if (single) onPick([e.id]); else { set([...picked, e.id]); nav.toast(`“${e.name}” created and selected.`); } };
  return html`<${Sheet} title=${title} tall foot=${!single && html`${picked.length > 1 && html`<p class="small soft" style="padding-bottom:8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${picked.map(x => S.exercise(x)?.name).join(', ')}</p>`}<${Btn} cls="full" disabled=${!picked.length} onClick=${() => onPick(picked)}>${picked.length ? `Add ${picked.length === 1 ? S.exercise(picked[0])?.name : `${picked.length} exercises`}` : 'Tap the exercises you want'}<//>`}>
    ${name !== null && html`<div class="flex" style="align-items:flex-end;margin-bottom:12px"><label class="f grow" style="margin:0"><span>Name of the new exercise</span><input type="text" id="new-ex" value=${name} onInput=${e => setName(e.target.value)} ref=${el => el && !el.value && el.focus()} /></label><${Btn} disabled=${!name.trim()} onClick=${() => { create(name.trim()); setName(null); }}>Create<//></div>`}
    <div style="margin:0 -16px"><${ExerciseBrowser} keep=${false} picked=${picked} onTap=${tap} onCreate=${create} /></div><//>`;
}

// ---------- One exercise ----------
export function ExercisePage({ id, tab: first, at }) {
  S.useData();
  const ex = S.exercise(id), hist = T.itemsOf(id), [t, setT] = useState(first || 'guide'), [still, setStill] = useState(false), unit = S.settings().unit;
  if (!ex) return html`<div class="screen"><${Top} title="" /><p class="empty pad">This exercise has been deleted.</p></div>`;
  const star = () => mark(ex, { star: !ex.star });
  const more = () => openMenu(ex.name, [
    ['edit', ex.preset ? 'Add photos and notes, or edit' : 'Edit', () => nav.go('exercise-edit', { id })],
    S.feature('machine') && ['filter', 'Setup', () => editMachine(id)], ['share', 'Share', () => nav.sheet('share', { kind: 'exercises', id })],
    ['copy', 'Copy as a new exercise', () => { const { preset, edited, created, updated, star: _, sample, ...r } = ex; const c = S.save('exercises', { ...r, id: uid('e'), name: `${ex.name} (copy)`, custom: true, photos: [] }); nav.go('exercise-edit', { id: c.id }); }],
    ex.edited && ['reset', 'Restore the original', () => { S.restore('exercises', id); nav.toast('Original restored.'); }],
    ['trash', ex.preset ? 'Hide from the library' : 'Delete', async () => { if (await nav.ask({ title: `${ex.preset ? 'Hide' : 'Delete'} “${ex.name}”?`, body: hist.length ? 'Workouts you logged with it stay in your history.' : 'You can bring hidden exercises back in Settings.', ok: ex.preset ? 'Hide' : 'Delete', bad: true })) { S.removeOrHide('exercises', id); nav.back(); } }, true]]);
  return html`<div class="screen"><${Top} title=""><${IconBtn} n="star" fill=${ex.star} label=${ex.star ? 'Remove from favourites' : 'Add to favourites'} aria-pressed=${!!ex.star} onClick=${star} /><${IconBtn} n="edit" label="Edit" onClick=${() => nav.go('exercise-edit', { id })} /><${IconBtn} n="more" label="More" onClick=${more} /><//>
    <h1 class="title">${ex.name}</h1>${ex.pl && S.settings().showPl && html`<p class="lead" lang="pl">${ex.pl}</p>`}
    <div class="pad" style="margin-top:6px"><${Words} small label="Exercise" value=${t} onChange=${setT} options=${[['guide', 'Guide'], ['history', `History${hist.length ? ` (${hist.length})` : ''}`]]} /></div>
    ${t === 'guide' ? html`
      ${ex.photos?.length > 0 && html`<div class="gallery">${ex.photos.map(p => html`<button type="button" key=${p} aria-label="Open photo" onClick=${() => nav.sheet('photo', { id: p, title: ex.name })}><${Photo} id=${p} alt=${`Photo of ${ex.name}`} /></button>`)}</div>`}
      ${(ex.img || ex.main?.length > 0 || ex.help?.length > 0) && html`<div class="stage">${ex.img ? html`<${Ink} img=${ex.img} mode="loop" cls=${still && 'still'} /><${IconBtn} n=${still ? 'play' : 'pause'} label=${still ? 'Play the movement' : 'Pause the movement'} onClick=${() => setStill(!still)} />` : html`<div class="bodies" style="grid-column:1/-1;width:100%"><${Bodies} h=${260} values=${levels(ex)} label=${isStretch(ex) ? 'Muscles stretched' : 'Muscles worked'} /></div>`}</div>`}
      ${ex.main?.length > 0 && html`<div class="pad flex" style="gap:18px;align-items:center">${ex.img && html`<${Bodies} h=${118} values=${levels(ex)} />`}<dl class="grow"><dt class="soft small">${isStretch(ex) ? 'Stretches' : 'Main muscles'}</dt><dd style="font-weight:660">${ex.main.map(m => MUSCLES[m]).join(', ')}</dd>${ex.help?.length > 0 && html`<dt class="soft small" style="margin-top:6px">${isStretch(ex) ? 'Also stretches' : 'Also works'}</dt><dd>${ex.help.map(m => MUSCLES[m]).join(', ')}</dd>`}</dl></div>`}
      ${ex.steps?.length > 0 && html`<${Sec} title="How to do it"><ol class="how">${ex.steps.map((s, i) => html`<li key=${i}><span>${s}</span></li>`)}</ol>${ex.cue && html`<p class="cue">${ex.cue}</p>`}<//>`}
      <${MachineSection} ex=${ex} />
      ${several() && !isStretch(ex) && html`<${Sec} title="Your gyms"><p class="small soft" style="margin-bottom:8px">Where you can do it. Tap a gym that doesn't have it.</p><${Where} ex=${ex} /><//>`}
      ${S.feature('similar') && ex.main?.length > 0 && html`<${Sec} title=${isStretch(ex) ? 'Similar stretches' : 'Similar exercises'}><${SimilarList} ex=${ex} /><//>`}
      ${(ex.notes || ex.link) && html`<${Sec} title="Your notes">${ex.notes && html`<p style="white-space:pre-wrap;padding:4px 0">${ex.notes}</p>`}${ex.link && /^https?:/.test(ex.link) && html`<a class="link" href=${ex.link} target="_blank" rel="noopener">Open link <${Icon} n="external" s=${18} /></a>`}<//>`}
      ${!ex.steps?.length && !ex.notes && !ex.photos?.length && html`<div class="pad"><p class="empty">Only the name so far. Add photos, muscles or instructions whenever you like.</p><${Btn} kind="line" icon="edit" onClick=${() => nav.go('exercise-edit', { id })}>Add details<//></div>`}`
    : html`<${HistoryTab} ex=${ex} hist=${hist} unit=${unit} from=${at} />`}
  </div>`;
}
// Sets a mark (favourite, one-rep max) without turning a ready-made exercise into a changed one.
export const mark = (ex, patch) => S.save('exercises', { ...ownPart(ex), ...patch, id: ex.id });
export const ownPart = ex => { const own = {}; for (const k of ['star', 'orm', 'img', 'photos', 'notes', 'link', 'name', 'pl', 'type', 'eq', 'main', 'help', 'steps', 'cue', 'step', 'bar', 'rest', 'custom', 'created']) if (ex[k] !== undefined && (!ex.preset || ex.edited || k === 'star' || k === 'orm')) own[k] = ex[k]; return own; };

const METRICS = {
  wr: [['w', 'Heaviest set', s => s.w || 0], ['v', 'Volume', null]],
  bw: [['r', 'Most reps', s => s.r || 0], ['w', 'Added weight', s => s.w || 0]], as: [['w', 'Help used', s => s.w || 0], ['r', 'Most reps', s => s.r || 0]],
  t: [['t', 'Longest', s => s.t || 0]], dt: [['d', 'Distance', s => s.d || 0], ['p', 'Pace', null]], wd: [['w', 'Heaviest', s => s.w || 0], ['d', 'Distance', s => s.d || 0]],
};
const ORM = ['e', 'One-rep max', s => T.e1rm(s.w, s.r)];
// On a machine each gym or group has a history of its own. The one you are in comes first.
function HistoryTab({ ex, hist: every, unit, from }) {
  const places = T.placesOf(ex.id), [chosen, setAt] = useState(from), near = placeOf(gym().id, ex.id), at = places.has(chosen) ? chosen : places.has(near) ? near : places.keys().next().value, hist = places.size ? T.itemsAt(ex.id, at) : every;
  const orm = T.ormOn(ex), list = [...(orm ? [ORM] : []), ...(METRICS[ex.type] || METRICS.wr)], [pick, setM] = useState(null), m = list.some(x => x[0] === pick) ? pick : list[0][0], rec = T.records(ex.id, Infinity, at), mixed = places.size > 0 && new Set(hist.map(h => gymOf(h.session))).size > 1;
  const toggle = (ex.type || 'wr') === 'wr' && html`<div class="pad gap"><${Toggle} on=${orm} onChange=${v => mark(ex, { orm: v })} title="Show one-rep max" sub="An estimate of the most you could lift once, for this exercise only." /></div>`;
  if (!hist.length) return html`<div class="pad"><p class="empty">Nothing logged yet. After your first session you'll see your sets, records and progress here.</p><${Btn} kind="line" icon="play" onClick=${() => start({ name: 'Workout', items: [{ ex: ex.id }] })}>Start with this exercise<//></div>${toggle}`;
  const per = {};                                                        // One value per session: the best set, or the sum for volume
  for (const { session: s, item } of hist) {
    const sets = T.workSets(item); if (!sets.length || (s.deload && m !== 'v' && hist.length > 3)) continue;
    const v = m === 'v' ? sets.reduce((a, x) => a + (x.w || 0) * (x.r || 0), 0) : m === 'p' ? Math.min(...sets.filter(x => x.d && x.t).map(x => x.t / (x.d / 1000))) : (ex.type === 'as' && m === 'w' ? Math.min : Math.max)(...sets.map(list.find(x => x[0] === m)[2]));
    if (Number.isFinite(v) && (v > 0 || ex.type === 'as')) per[s.id] = { x: s.start, y: Math.max(v, per[s.id]?.y || 0), note: '' };
  }
  const pts = Object.values(per).sort((a, b) => a.x - b.x); let best = -Infinity;
  pts.forEach((p, i) => { if (m !== 'p' && ex.type !== 'as' && !isStretch(ex) && p.y > best + 0.01) { p.pr = i > 0; best = p.y; } });
  const F = { e: v => trim(Math.round((unit === 'lb' ? v / 0.45359237 : v) * 2) / 2, 1), w: v => fmtW(v, unit), v: v => big(unit === 'lb' ? v / 0.45359237 : v), r: v => trim(v, 0), t: fmtTime, d: v => (ex.type === 'dt' ? fmtKm(v) : trim(v, 0)), p: v => fmtTime(v) }[m];
  const U = { e: unit, w: unit, v: unit, r: 'reps', t: 'min:sec', d: ex.type === 'dt' ? 'km' : 'm', p: 'min per km' }[m];
  return html`${places.size > 1 ? html`<div class="pad" style="margin:4px 0 12px"><div class="chips wrap" role="group" aria-label="Gym" style="margin:0;padding:0">${[...places].sort((a, b) => (b[0] === near) - (a[0] === near) || b[1] - a[1]).map(([p, n]) => html`<${Chip} key=${p} on=${p === at} onClick=${() => setAt(p)}>${placeName(p)} (${n})<//>`)}</div><p class="small soft" style="margin-top:8px">Another gym is another machine, so each has its own records.</p></div>` : places.size === 1 && html`<p class="pad small soft" style="margin-bottom:8px">In ${placeName(at)}.</p>`}${orm && html`<${OneRep} ex=${ex} unit=${unit} at=${at} />`}<div class=${orm ? 'sec' : 'pad'}>${orm && html`<header><h2>Records and progress</h2></header>`}<dl class="facts" style="margin-top:4px">${Object.entries(rec).filter(([k]) => T.recordLabel(k) && k !== 'e').map(([k, r]) => html`<div key=${k}><dt>${T.recordLabel(k)}</dt><dd>${T.recordValue(k, r.v, unit)}<small>${T.setText(ex, r.set, unit)}, ${fmtShort(r.at)}</small></dd></div>`)}</dl>
    ${list.length > 1 && html`<div style="margin:8px 0 6px"><${Seg} label="What to chart" value=${m} onChange=${setM} options=${list.map(x => [x[0], x[1]])} /></div>`}
    <p class="small soft" style="margin:8px 0 2px">${U.charAt(0).toUpperCase() + U.slice(1)} per workout.${pts.some(p => p.pr) ? ' Red dots are records.' : ''}${m !== 'v' && hist.length > 3 && hist.some(h => h.session.deload) ? ' Lighter weeks are left out.' : ''}</p>
    <${LineChart} points=${pts} fmt=${F} dates=${fmtShort} label=${`${list.find(x => x[0] === m)[1]} over time`} /></div>${toggle}
    <${Sec} title="Every session"><ul>${hist.slice(0, 60).map(({ session: s, item }) => html`<li key=${item.id}><${Row} onClick=${() => nav.go('session', { id: s.id })} title=${item.sets.filter(x => x.k !== 'warm').map(x => T.setText(ex, x, unit)).join(',  ') || 'Warm-up only'} sub=${`${ago(s.start)}, ${s.name}${mixed ? `, ${gymName(gymOf(s))}` : ''}${item.note ? `. ${item.note}` : ''}`} chevron /></li>`)}</ul><//>`;
}

// The one-rep max panel: the estimate, where it comes from, and what it means for other rep counts.
const REPS = [1, 3, 5, 8, 10, 12];
function OneRep({ ex, unit, at }) {
  const now = T.currentMax(ex.id, at), best = T.records(ex.id, Infinity, at).e, show = v => trim(Math.round((unit === 'lb' ? v / 0.45359237 : v) * 2) / 2, 1);
  return html`<div class="orm"><div class="flex" style="align-items:flex-end;gap:14px"><p class="grow"><span class="small">One-rep max, estimated</span><b class="huge">${now ? show(now.e) : '–'}<small> ${unit}</small></b></p><${Btn} kind="line" cls="sm" onClick=${() => nav.sheet('one-rep', { id: ex.id, at })}>Calculator<//></div>
    <p class="small">${now ? html`From ${T.setText(ex, now.set, unit, true)} on ${fmtShort(now.at)}, your best set in 12 weeks.${best && best.v > now.e + 0.5 ? ` All-time best: ${show(best.v)} ${unit}.` : ''}` : 'Log a set of 12 reps or fewer to get an estimate.'}</p>
    ${now && html`<${RepTable} max=${now.e} show=${show} />`}</div>`;
}
const RepTable = ({ max, show }) => html`<table class="reps"><tbody><tr><th scope="row">Reps</th>${REPS.map(r => html`<td key=${r}>${r}</td>`)}</tr><tr><th scope="row">Weight</th>${REPS.map(r => html`<td key=${r}><b>${show(T.repMax(max, r))}</b></td>`)}</tr></tbody></table>`;
export function OneRepSheet({ id, at }) {
  const ex = S.exercise(id), unit = S.settings().unit, now = T.currentMax(id, at), u = v => (unit === 'lb' ? v / 0.45359237 : v), [w, setW] = useState(now ? Math.round(u(now.set.w) * 2) / 2 : unit === 'lb' ? 135 : 60), [r, setR] = useState(now?.set.r || 5), max = T.e1rm(w, r), show = v => trim(Math.round(v * 2) / 2, 1);
  return html`<${Sheet} title="One-rep max calculator"><p class="soft">${ex?.name}. Enter a set you did, or one you have in mind.</p>
    <div class="quick" style="padding-top:14px"><div><span>Weight</span><${Stepper} label="Weight" value=${w} min=${1} max=${1500} step=${2.5} unit=${unit} onChange=${setW} /></div><div><span>Reps</span><${Stepper} label="Reps" value=${r} min=${1} max=${12} onChange=${setR} /></div></div>
    <div class="orm" style="margin:16px 0 0;border-radius:12px"><span class="small">You could lift once</span><b class="huge">${show(max)}<small> ${unit}</small></b><${RepTable} max=${max} show=${show} /></div>
    <p class="small soft gap">Worked out with the Epley formula. It is most reliable up to about 10 reps, and it's an estimate: build up to a real maximum slowly, with a spotter or safety bars.</p><//>`;
}

// ---------- Create or edit ----------
export function ExerciseEdit({ id }) {
  S.useData();
  // An unsaved form survives a reload: it waits in session storage until it is saved or left.
  const old = id && S.exercise(id), draft = () => { try { const x = JSON.parse(sessionStorage.getItem('gymtracker-form')); return x && x.id === (id || null) ? x.d : null; } catch (e) { return null; } };
  const [d, set] = useState(() => draft() || (old ? { ...old, stepsText: (old.steps || []).join('\n') } : { name: '', type: 'wr', eq: null, main: [], help: [], photos: [], stepsText: '', notes: '', link: '' })), [busy, setBusy] = useState(false), added = useRef([]), done = useRef(false), first = useRef(draft() ? '' : JSON.stringify(d)), now = useRef(d), forget = () => { try { sessionStorage.removeItem('gymtracker-form'); } catch (e) { /* off */ } }, up = p => set(x => ({ ...x, ...p }));
  now.current = d;
  useEffect(() => { try { if (JSON.stringify(d) !== first.current) sessionStorage.setItem('gymtracker-form', JSON.stringify({ id: id || null, d })); } catch (e) { /* off */ } }, [d]);
  useEffect(() => { const off = nav.setGuard(() => !done.current && JSON.stringify(now.current) !== first.current); return () => { off(); forget(); if (!done.current) added.current.forEach(S.removePhoto); }; }, []);
  const cycle = m => (d.main.includes(m) ? up({ main: d.main.filter(x => x !== m), help: [...d.help, m] }) : d.help.includes(m) ? up({ help: d.help.filter(x => x !== m) }) : up({ main: [...d.main, m] }));
  const save = () => {
    done.current = true;
    const { stepsText, preset, edited, updated, ...rest } = d;
    const e = S.save('exercises', { ...rest, id: id || uid('e'), name: d.name.trim(), steps: stepsText.split('\n').map(x => x.trim()).filter(Boolean), link: d.link?.trim() || '', ...(preset ? {} : { custom: true }) });
    [...(old?.photos || []), ...added.current].filter(p => !d.photos?.includes(p)).forEach(S.removePhoto);
    nav.toast(id ? 'Saved.' : `“${e.name}” added to your exercises.`);
    if (id) nav.back(); else nav.replace('exercise', { id: e.id });
  };
  const files = async e => { const list = [...e.target.files]; e.target.value = ''; setBusy(true); for (const f of list) { try { const p = await S.addPhoto(f); added.current.push(p); set(x => ({ ...x, photos: [...(x.photos || []), p] })); } catch (err) { nav.toast(`Couldn't read ${f.name}. Try a JPG or PNG.`); } } setBusy(false); };
  const hasReps = ['wr', 'as', 'bw'].includes(d.type);
  return html`<div class="screen"><${Top} title=${id ? 'Edit exercise' : 'New exercise'}><${Btn} cls="sm" disabled=${!d.name.trim() || busy} onClick=${save} style="margin-right:8px">Save<//><//>
    <div class="pad"><label class="sr" for="ex-name">Name</label><input class="name-in" type="text" id="ex-name" value=${d.name} placeholder="Name" autocomplete="off" onInput=${e => up({ name: e.target.value })} />
      <p class="small soft" style="margin-top:8px">Only the name is needed. Everything below is optional.</p>
      <div class="f"><span>Photos</span><div class="photos">${(d.photos || []).map(p => html`<div key=${p}><${Photo} id=${p} /><button type="button" class="rm" aria-label="Remove photo" onClick=${() => up({ photos: d.photos.filter(x => x !== p) })}><${Icon} n="close" s=${20} /></button></div>`)}<label class="add"><${Icon} n="camera" />${busy ? 'Adding' : 'Add photo'}<input type="file" id="ex-photos" accept="image/*" multiple class="sr" onChange=${files} /></label></div></div>
      <fieldset class="f"><legend>What do you log?</legend><div class="chips wrap" style="margin:0;padding:0" role="radiogroup" aria-label="What do you log">${Object.entries(TYPES).map(([k, t]) => html`<button type="button" class="chip" role="radio" key=${k} aria-checked=${d.type === k} onClick=${() => up({ type: k })}>${t.name}</button>`)}</div></fieldset>
      <fieldset class="f"><legend>Equipment</legend><div class="chips wrap" style="margin:0;padding:0">${Object.entries(EQUIPMENT).map(([k, t]) => html`<${Chip} key=${k} on=${d.eq === k} onClick=${() => up({ eq: d.eq === k ? null : k, ...(k === 'stretch' && d.eq !== k ? { type: 't' } : {}) })}>${t}<//>`)}</div>${isStretch(d) && html`<p class="small soft gap">A stretch isn't training for the muscle, so it doesn't count as a set for it and has no records.</p>`}</fieldset>
      <fieldset class="f"><legend>Muscles</legend><p class="small soft" style="margin:-2px 0 8px">Tap once for a main muscle, twice for one that helps.</p><div class="chips wrap" style="margin:0;padding:0">${Object.entries(MUSCLES).map(([k, t]) => html`<button type="button" class=${cx('chip', 'help')} key=${k} aria-pressed=${d.main.includes(k) ? 'true' : d.help.includes(k) ? 'mixed' : 'false'} onClick=${() => cycle(k)}>${t}</button>`)}</div>${d.main.length + d.help.length > 0 && html`<div class="gap"><${Bodies} h=${170} values=${levels(d)} /></div>`}</fieldset>
      <label class="f"><span>How to do it</span><textarea id="ex-steps" value=${d.stepsText} rows="4" placeholder="One step per line" onInput=${e => up({ stepsText: e.target.value })}></textarea></label>
      <label class="f"><span>Your notes</span><textarea id="ex-notes" value=${d.notes || ''} rows="3" placeholder="Grip, cues that work for you" onInput=${e => up({ notes: e.target.value })}></textarea></label>
      <label class="f"><span>Link to a video or page</span><input type="url" id="ex-link" value=${d.link || ''} placeholder="https://" onInput=${e => up({ link: e.target.value })} /></label>
      ${hasReps && html`<div class="f"><span>Smallest weight step</span><${Stepper} label="Weight step" value=${d.step || T.stepFor({ ...d, main: d.main })} min=${0.5} max=${20} step=${0.5} unit="kg" onChange=${v => up({ step: v })} /><small>Used by the + and − keys and by weight suggestions.</small></div>`}
      ${T.usesPlates(d) && html`<div class="f"><span>Weight of the empty bar</span><${Stepper} label="Bar weight" value=${T.barWeight(d)} min=${0} max=${40} step=${2.5} unit="kg" onChange=${v => up({ bar: v })} /></div>`}
      <div class="gap2"><${Btn} cls="full" disabled=${!d.name.trim() || busy} onClick=${save}>${id ? 'Save changes' : 'Create exercise'}<//></div></div></div>`;
}
export { fmtFull };
