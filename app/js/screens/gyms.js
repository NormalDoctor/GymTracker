// Your gyms: the question where you train, what each place has, and which of them have the same machines.
import { html } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as T from '../lib/train.js';
import * as G from '../lib/gyms.js';
import * as nav from '../nav.js';
import { Btn, Chip, Icon, IconBtn, Row, Sheet, Stepper } from '../ui.js';
import { EQUIPMENT } from '../data/exercises.js';
import { ago, clone, cx, plural, trim } from '../lib/util.js';

const PLATES = [25, 20, 15, 10, 5, 2.5, 2, 1.25, 1, 0.5], words = l => (l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}` : l[0]);
export const what = k => ({ bar: 'barbell', db: 'dumbbells', mach: 'machines', smith: 'Smith machine', cable: 'cables', cardio: 'cardio machines', band: 'bands', ball: 'balls', plate: 'loose plates', ez: 'EZ bar' }[k] || EQUIPMENT[k].toLowerCase());
const gymText = g => { const no = G.KINDS.filter(k => !g.eq.includes(k)), has = G.KINDS.filter(k => g.eq.includes(k)), mates = G.matesOf(g); return `${!no.length ? 'Has everything' : !has.length ? 'Body weight only' : no.length <= 4 ? `No ${words(no.map(what))}` : `Has ${words(has.map(what))}`}${g.eq.includes('bar') ? `. ${trim(g.bar)} kg bar` : ''}${mates.length ? `. Same machines as ${words(mates.map(m => G.gymName(m.id)))}` : ''}`; };
const edit = p => nav.sheet('gym-edit', p);

// ---------- Where you are ----------
// Machines you haven't started yet get the numbers that count there. only: just this exercise.
export function renew(only) {
  S.editActive(a => { for (const i of a.items) { const ex = S.exercise(i.ex); if (!G.byGym(ex) || (only && i.ex !== only) || i.fresh || i.sets.some(s => s.done)) continue; const at = G.gymOf(a), prev = T.lastTime(i.ex, { workoutId: a.workoutId, at }) || T.lastTime(i.ex, { at }); i.hint = S.feature('suggestions') || a.deload ? T.suggest(ex, { workoutId: a.workoutId, deload: a.deload, at, plan: i.sets.filter(s => T.isWork(s) && s.k !== 'drop') }) : null; T.ghosts(i.sets, ex, prev?.item, i.hint); } });
}
// Changing the gym in the middle of a workout. One that you add for an earlier day doesn't say where you are now.
export function goTo(id) {
  const a = S.active(); if (!a?.manual) G.useGym(id); if (!a) return;
  S.editActive(x => { x.gym = id; }); renew();
}
// Asked at every start, as soon as there is more than one gym. The tap on a gym starts the workout.
export function WhereSheet({ name, onPick }) {
  S.useData();
  return html`<${Sheet} title="Where are you training?">${name && html`<p class="soft" style="margin-bottom:14px">${name}</p>`}<div style="display:grid;gap:10px">${G.byUse().map((g, i) => html`<${Btn} key=${g.id} kind=${i ? 'line' : 'main'} cls="full called" icon="pin" onClick=${() => nav.back(() => onPick(g.id))}>${G.gymName(g.id)}<//>`)}</div>
    <button type="button" class="link small gap2" onClick=${() => edit({ fresh: true, onDone: id => nav.closeSheets(() => onPick(id)) })}>Somewhere else</button><//>`;
}
// The gym on a button: in a running workout, and on a finished one, where a tap corrects it
const Chosen = ({ id, onClick }) => html`<button type="button" class="place" aria-label=${`Gym: ${G.gymName(id)}. Change`} onClick=${onClick}><${Icon} n="pin" /><span>${G.gymName(id)}</span><${Icon} n="down" /></button>`;
export const Place = () => (G.several() ? html`<${Chosen} id=${G.gym().id} onClick=${() => nav.sheet('gyms')} />` : null);
export const PlaceOf = ({ s }) => (G.all().length > 1 ? html`<div class="pad" style="padding-top:8px"><${Chosen} id=${G.gymOf(s)} onClick=${() => nav.sheet('session-gym', { id: s.id })} /></div>` : null);
const Pick = ({ list, at, pick, sub, more }) => html`<ul>${list.map(g => html`<li key=${g.id}><div class="rowx"><${Row} onClick=${() => pick(g.id)} aria-pressed=${g.id === at} left=${html`<span class="ok" style=${g.id === at ? 'background:var(--ink);color:var(--paper);box-shadow:none' : ''}>${g.id === at && html`<${Icon} n="check" />`}</span>`} title=${G.gymName(g.id)} sub=${sub(g)} />${more?.(g)}</div></li>`)}</ul>`;
export function GymSheet() {
  S.useData();
  return html`<${Sheet} title="Where are you training?"><${Pick} list=${G.gyms()} at=${G.gym().id} sub=${gymText} pick=${id => nav.back(() => { goTo(id); nav.toast(`Now in ${G.gymName(id)}.`); })} more=${g => html`<${IconBtn} n="edit" label=${`Edit ${G.gymName(g.id)}`} onClick=${() => edit({ id: g.id })} />`} /><div class="gap2"><${Btn} kind="line" cls="full" icon="plus" onClick=${() => edit({ fresh: true })}>Add a gym<//></div>
    <p class="small soft gap">Plates, setups and exercises follow the gym. On machines and cables, “Last”, suggested weights and records do too, because the same number feels different on another machine.</p><//>`;
}
// A finished workout that was somewhere else. Gyms you left are there as well.
export function SessionGym({ id }) {
  S.useData();
  const s = S.session(id), was = clone(s), at = G.gymOf(s), put = g => nav.back(() => { if (g === at) return; S.save('sessions', { ...clone(s), gym: g }); nav.toast(`Moved to ${G.gymName(g)}.`, ['Undo', () => S.save('sessions', was)]); });
  return html`<${Sheet} title="Where was that?"><p class="soft" style="margin-bottom:4px">Records on machines go with the workout.</p><${Pick} list=${G.all()} at=${at} sub=${g => (g.gone ? 'No longer in use' : gymText(g))} pick=${put} /><//>`;
}

// ---------- One gym ----------
export function GymEdit({ id, fresh, onDone }) {
  S.useData();
  const saved = G.all().find(x => x.id === id), group = G.groupOf(saved), [g, change, my] = nav.useDraft(() => ({ ...(saved ? clone(saved) : G.blankGym()), same: group?.id || null, label: group?.name ?? null, before: '' })), set = patch => change(x => { Object.assign(x, patch); }), n = G.gyms().length;
  if (!fresh && !saved) return null;
  // Whom it can share its machines with: other groups, and gyms that aren't in one
  const home = fresh && n === 1 && !G.named(G.gyms()[0]) && G.gyms()[0], called = y => (y.id === home?.id && g.before.trim()) || G.gymName(y.id), rest = G.all().filter(x => x.id !== id && (!x.gone || x.group)), others = [...G.groups().filter(x => rest.some(y => y.group === x.id)).map(x => [x.id, x.name]), ...rest.filter(x => !x.group).map(x => [x.id, called(x)])];
  const mate = g.same && rest.find(x => x.id === g.same), label = mate && g.name.trim() ? G.together(called(mate), g.name.trim()) : '', joined = g.same && html`<label class="f"><span>Name for them together</span><input type="text" id="group-name" value=${g.label ?? label} maxlength="40" autocomplete="off" onInput=${e => set({ label: e.target.value })} /></label>`;
  const done = () => {
    const { same, label: typed, before, ...x } = my.get(), joint = (same && typed?.trim()) || ''; if (home && before.trim()) G.editGym(home.id, { name: before.trim() });
    const changed = same !== (group?.id || null) || (!!joint && joint !== group?.name); x.name = x.name.trim() || (saved ? G.gymName(id) : `Gym ${n + 1}`);
    let at = id; if (fresh) at = G.addGym(x); else if (my.dirty()) G.editGym(id, x); if (changed) G.join(at, same, joint);
    const now = () => { if (S.active()) renew(); }; now();
    nav.back(async () => {
      const twin = !same && x.name !== saved?.name && G.alike(x.name, at), as = twin && G.placeOf(twin.id);
      if (twin && await nav.ask({ title: `Same machines as ${G.placeName(as)}?`, body: 'Then these gyms share their records, “Last” and suggested weights on machines. You can change that any time, and nothing gets lost.', ok: 'Yes, the same', cancel: 'No' })) { G.join(at, as); now(); }
      onDone?.(at);
    });
  };
  const flip = (l, k) => (l.includes(k) ? l.filter(x => x !== k) : [...l, k]), bars = ['bar', 'ez', 'trap', 'smith'].some(k => g.eq.includes(k)), of = l => (l || []).map(S.exercise).filter(Boolean), gone = of(g.no), own = g.same ? of(g.own) : [];
  const remove = async () => { if (await nav.ask({ title: `Remove “${G.gymName(id)}”?`, body: S.sessions().some(s => G.gymOf(s) === id) ? 'You won’t be asked about it any more. The workouts you did there stay, with their records, and you can bring it back in Settings.' : 'You haven’t logged anything there.', ok: 'Remove', bad: true })) { G.removeGym(id); nav.back(); } };
  const list = (title, l, key, say) => l.length > 0 && html`<div class="f"><span>${title}</span><ul>${l.map(e => html`<li key=${e.id} class="flex" style="border-bottom:1px solid var(--line)"><span class="grow">${e.name}</span><${IconBtn} n="close" label=${`${e.name} ${say}`} onClick=${() => set({ [key]: g[key].filter(x => x !== e.id) })} /></li>`)}</ul></div>`;
  return html`<${Sheet} title=${fresh ? 'A new gym' : 'Edit gym'} tall foot=${html`<${Btn} cls="full" onClick=${done}>Done<//>`}>
    <label class="f" style="margin-top:0"><span>Name</span><input type="text" id="gym-name" value=${g.name} maxlength="40" autocomplete="off" placeholder="City gym, Home, Hotel" onInput=${e => set({ name: e.target.value })} /></label>
    ${home && html`<label class="f"><span>And the one you have so far</span><input type="text" id="first-name" value=${g.before} maxlength="40" autocomplete="off" placeholder=${G.gymName(home.id)} onInput=${e => set({ before: e.target.value })} /></label>`}
    ${others.length > 0 && html`<div class="f"><span>Same machines as</span><div class="chips wrap" role="group" aria-label="Same machines as" style="margin:0;padding:0"><${Chip} on=${!g.same} onClick=${() => set({ same: null, label: null })}>None<//>${others.map(([k, t]) => html`<${Chip} key=${k} on=${g.same === k} onClick=${() => set({ same: k, label: G.groups().find(x => x.id === k)?.name ?? null })}>${t}<//>`)}</div><small>For branches of one chain. They share records, “Last” and suggested weights on machines.</small></div>${joined}`}
    <div class="f"><span>What is there?</span><div class="chips wrap" style="margin:0;padding:0">${G.KINDS.map(k => html`<${Chip} key=${k} on=${g.eq.includes(k)} onClick=${() => set({ eq: flip(g.eq, k) })}>${EQUIPMENT[k]}<//>`)}</div><small>Similar exercises only shows what the gym has.</small></div>
    ${bars && html`<${Bar} g=${g} set=${set} />`}
    ${list('Missing there', gone, 'no', 'is there after all')}${list('Different machines there', own, 'own', 'is the same after all')}
    ${!fresh && n > 1 && !g.gone && html`<div class="gap2"><button type="button" class="link small" onClick=${remove}>Remove this gym</button></div>`}<//>`;
}
const Bar = ({ g, set }) => html`<div class="f side"><span>Empty barbell</span><${Stepper} label="Empty barbell" value=${g.bar} min=${5} max=${30} step=${2.5} unit="kg" onChange=${v => set({ bar: v })} /></div>
  <div class="f"><span>Plates (kg)</span><div class="chips wrap" style="margin:0;padding:0">${PLATES.map(p => html`<${Chip} key=${p} on=${g.plates.includes(p)} onClick=${() => set({ plates: g.plates.includes(p) ? g.plates.filter(x => x !== p) : [...g.plates, p] })}>${trim(p)}<//>`)}</div></div>`;

// ---------- In Settings ----------
export function GymSettings() {
  const list = G.gyms(), left = G.all().filter(g => g.gone), one = list.length === 1;
  return html`<div class="f"><span>${one ? 'Your gym' : plural(list.length, 'gym')}</span><ul>${list.map(g => html`<li key=${g.id}><${Row} onClick=${() => edit({ id: g.id })} left=${html`<${Icon} n="pin" />`} title=${G.gymName(g.id)} sub=${gymText(g)} chevron /></li>`)}</ul></div>
    ${left.length > 0 && html`<div class="f"><span>No longer in use</span><ul>${left.map(g => html`<li key=${g.id} class=${cx('flex')} style="border-bottom:1px solid var(--line);min-height:56px"><span class="grow"><b style="font-weight:660">${G.gymName(g.id)}</b>${G.lastIn(g.id) && html`<span class="small soft" style="display:block">Last there ${ago(G.lastIn(g.id), true)}</span>`}</span><${Btn} kind="mat" cls="sm" onClick=${() => G.bringBack(g.id)}>Use again<//></li>`)}</ul></div>`}
    <div class="gap2"><${Btn} kind="mat" cls="sm" icon="plus" onClick=${() => edit({ fresh: true })}>${one ? 'Add another gym' : 'Add a gym'}<//>${one && html`<p class="small soft" style="margin-top:8px">Do you train in more than one place? Then GymTracker asks where you are when you start, and each gym has its own plates, setups and records on machines.</p>`}</div>`;
}
// On the page of an exercise: in which of your gyms you can do it
export function Where({ ex }) {
  if (!G.several()) return null;
  return html`<div class="chips wrap" role="group" aria-label="Gyms where you can do it" style="margin:0;padding:0">${G.gyms().map(g => { const here = G.hasGear(ex, g), kind = !G.KINDS.includes(ex.eq) || g.eq.includes(ex.eq); return html`<${Chip} key=${g.id} on=${here} onClick=${() => (here ? G.markMissing(g.id, ex.id, true) : kind ? G.markMissing(g.id, ex.id, false) : nav.toast(`${G.gymName(g.id)} has no ${what(ex.eq)}.`, ['Change', () => edit({ id: g.id })]))}>${G.gymName(g.id)}<//>`; })}</div>`;
}
