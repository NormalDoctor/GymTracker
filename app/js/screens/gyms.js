// Several gyms: choosing where you train, and what each place has.
import { html } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as T from '../lib/train.js';
import * as G from '../lib/gyms.js';
import * as nav from '../nav.js';
import { Btn, Chip, Icon, IconBtn, Row, Sheet, Stepper } from '../ui.js';
import { EQUIPMENT } from '../data/exercises.js';
import { clone, plural, trim } from '../lib/util.js';

const PLATES = [25, 20, 15, 10, 5, 2.5, 2, 1.25, 1, 0.5], words = l => (l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}` : l[0]);
const what = k => ({ bar: 'barbell', db: 'dumbbells', mach: 'machines', cable: 'cables', cardio: 'cardio machines', band: 'bands', ball: 'balls', plate: 'loose plates', ez: 'EZ bar' }[k] || EQUIPMENT[k].toLowerCase());
const gymText = g => { const no = G.KINDS.filter(k => !g.eq.includes(k)), has = G.KINDS.filter(k => g.eq.includes(k)); return `${!no.length ? 'Has everything' : !has.length ? 'Body weight only' : no.length <= 4 ? `No ${words(no.map(what))}` : `Has ${words(has.map(what))}`}${g.eq.includes('bar') ? `. ${trim(g.bar)} kg bar` : ''}`; };

// Changing the gym in the middle of a workout: machines you haven't started yet get the numbers from there.
export function goTo(id) {
  G.useGym(id); if (!S.active()) return;
  S.editActive(a => { a.gym = id; });
  S.editActive(a => { for (const i of a.items) { const ex = S.exercise(i.ex); if (!G.byGym(ex) || i.fresh || i.sets.some(s => s.done)) continue; const prev = T.lastTime(i.ex, { workoutId: a.workoutId }) || T.lastTime(i.ex); i.hint = S.feature('suggestions') || a.deload ? T.suggest(ex, { workoutId: a.workoutId, deload: a.deload, plan: i.sets.filter(s => T.isWork(s) && s.k !== 'drop') }) : null; T.ghosts(i.sets, ex, prev?.item, i.hint); } });
}
const add = () => nav.sheet('gym-edit', { fresh: true });

// Where you are. Only there with more than one gym.
export function Place({ cls = '' }) {
  if (!G.several()) return null; const g = G.gym();
  return html`<button type="button" class=${`place ${cls}`} aria-label=${`Gym: ${g.name}. Change`} onClick=${() => nav.sheet('gyms')}><${Icon} n="pin" /><span>${g.name}</span><${Icon} n="down" /></button>`;
}
export function GymList({ pick }) {
  const at = G.gym();
  return html`<ul>${G.gyms().map(g => html`<li key=${g.id}><div class="rowx"><${Row} onClick=${() => pick(g.id)} aria-pressed=${g.id === at.id} left=${html`<span class="ok" style=${g.id === at.id ? 'background:var(--ink);color:var(--paper);box-shadow:none' : ''}>${g.id === at.id && html`<${Icon} n="check" />`}</span>`} title=${g.name || 'New gym'} sub=${gymText(g)} /><${IconBtn} n="edit" label=${`Edit ${g.name}`} onClick=${() => nav.sheet('gym-edit', { id: g.id })} /></div></li>`)}</ul>`;
}
export function GymSheet() {
  S.useData();
  return html`<${Sheet} title="Where are you training?"><${GymList} pick=${id => nav.back(() => { goTo(id); nav.toast(`Now in ${G.gymName(id)}.`); })} /><div class="gap2"><${Btn} kind="line" cls="full" icon="plus" onClick=${add}>Add a gym<//></div>
    <p class="small soft gap">Plates and exercises follow the gym. On machines and cables, “Last” and the suggestions come from the same gym, because the same number feels different on another machine.</p><//>`;
}
export function GymEdit({ id, fresh }) {
  S.useData();
  const saved = G.gyms().find(x => x.id === id), [g, change, my] = nav.useDraft(() => (saved ? clone(saved) : G.blankGym())), set = patch => change(x => { Object.assign(x, patch); }), n = G.gyms().length;
  if (!fresh && !saved) return null;
  const done = () => { const x = my.get(); x.name = x.name.trim() || `Gym ${fresh ? Math.max(1, n) + 1 : G.gyms().indexOf(saved) + 1}`; if (fresh) G.addGym(x); else if (my.dirty()) G.editGym(id, x); nav.back(); };
  const flip = (l, k) => (l.includes(k) ? l.filter(x => x !== k) : [...l, k]), bars = ['bar', 'ez', 'trap', 'smith'].some(k => g.eq.includes(k)), gone = (g.no || []).map(S.exercise).filter(Boolean);
  const remove = async () => { if (await nav.ask({ title: `Remove “${g.name || 'this gym'}”?`, body: n > 1 ? 'Workouts you logged there stay in your history.' : 'Its bar and plates go back to Settings.', ok: 'Remove', bad: true })) { const { bar, plates } = g; G.removeGym(id); if (!G.gyms().length) S.setSetting({ bar, plates }); nav.back(); } };
  return html`<${Sheet} title=${fresh ? 'A new gym' : 'Edit gym'} tall foot=${html`<${Btn} cls="full" onClick=${done}>Done<//>`}>
    <label class="f" style="margin-top:0"><span>Name</span><input type="text" id="gym-name" value=${g.name} maxlength="40" autocomplete="off" placeholder="City gym, Home, Hotel" onInput=${e => set({ name: e.target.value })} /></label>
    <div class="f"><span>What is there?</span><div class="chips wrap" style="margin:0;padding:0">${G.KINDS.map(k => html`<${Chip} key=${k} on=${g.eq.includes(k)} onClick=${() => set({ eq: flip(g.eq, k) })}>${EQUIPMENT[k]}<//>`)}</div><small>Similar exercises only shows what the gym has.</small></div>
    ${bars && html`<div class="f side"><span>Empty barbell</span><${Stepper} label="Empty barbell" value=${g.bar} min=${5} max=${30} step=${2.5} unit="kg" onChange=${v => set({ bar: v })} /></div>
      <div class="f"><span>Plates (kg)</span><div class="chips wrap" style="margin:0;padding:0">${PLATES.map(p => html`<${Chip} key=${p} on=${g.plates.includes(p)} onClick=${() => set({ plates: flip(g.plates, p) })}>${trim(p)}<//>`)}</div></div>`}
    ${gone.length > 0 && html`<div class="f"><span>Missing there</span><ul>${gone.map(e => html`<li key=${e.id} class="flex" style="border-bottom:1px solid var(--line)"><span class="grow">${e.name}</span><${IconBtn} n="close" label=${`${e.name} is there after all`} onClick=${() => set({ no: g.no.filter(x => x !== e.id) })} /></li>`)}</ul></div>`}
    ${!fresh && html`<div class="gap2"><button type="button" class="link small" onClick=${remove}>Remove this gym</button></div>`}<//>`;
}
// In Settings. With one gym its bar and plates are simply there; a second one turns them into a list.
export function GymSettings({ single }) {
  const list = G.gyms();
  if (!S.feature('gyms') || !list.length) return html`${single}${S.feature('gyms') && html`<div class="gap2"><${Btn} kind="mat" cls="sm" icon="plus" onClick=${add}>Add another gym<//><p class="small soft" style="margin-top:8px">Do you train in more than one place? Each gym has its own bar, plates and machines.</p></div>`}`;
  return html`<div class="f"><span>${plural(list.length, 'gym')}</span><${GymList} pick=${goTo} /></div><div class="gap"><${Btn} kind="mat" cls="sm" icon="plus" onClick=${add}>Add a gym<//></div>`;
}
// On the page of an exercise: in which of your gyms you can do it
export function Where({ ex }) {
  if (!G.several()) return null;
  return html`<div class="chips wrap" role="group" aria-label="Gyms where you can do it" style="margin:0;padding:0">${G.gyms().map(g => { const here = G.hasGear(ex, g), kind = !G.KINDS.includes(ex.eq) || g.eq.includes(ex.eq); return html`<${Chip} key=${g.id} on=${here} onClick=${() => (here ? G.markMissing(g.id, ex.id, true) : kind ? G.markMissing(g.id, ex.id, false) : nav.toast(`${g.name} has no ${what(ex.eq)}.`, ['Change', () => nav.sheet('gym-edit', { id: g.id })]))}>${g.name}<//>`; })}</div>`;
}
export { what };
