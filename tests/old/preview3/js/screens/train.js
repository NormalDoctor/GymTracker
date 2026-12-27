// Train: your workouts, programs and the exercise library. Also the page for one workout.
import { html, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as T from '../lib/train.js';
import * as nav from '../nav.js';
import { copyWorkout, deleteWorkout, newWorkout, quickExercise, start, startWorkout } from '../actions.js';
import { Bodies, Btn, Icon, IconBtn, Plate, Row, Sec, Thumb, Top, Words, openMenu } from '../ui.js';
import { ago, byName, fmtMin, plural } from '../lib/util.js';
import { MUSCLES } from '../data/exercises.js';
import { ExerciseBrowser } from './exercises.js';
import { Programs } from './programs.js';
import { SessionRow } from './today.js';

let lastTab = 'workouts';
export function Train({ show }) {
  S.useData();
  const [t, set] = useState(show || lastTab), progs = S.feature('programs'), cur = t === 'programs' && !progs ? 'workouts' : t;
  const pick = v => { lastTab = v; set(v); window.scrollTo(0, 0); };
  return html`<div class="screen"><div style="padding-top:calc(14px + env(safe-area-inset-top, 0px))"><${Words} label="Train" value=${cur} onChange=${pick} options=${[['workouts', 'Workouts'], progs && ['programs', 'Programs'], ['exercises', 'Exercises']].filter(Boolean)} /></div>
    ${cur === 'workouts' ? html`<${Workouts} />` : cur === 'programs' ? html`<${Programs} />` : html`<${Library} />`}</div>`;
}

const names = w => w.items.map(i => S.exercise(i.ex)?.name).filter(Boolean);
function WorkoutRow({ w }) {
  const n = names(w), done = T.lastDone(w.id);
  return html`<div class="rowx"><${Row} onClick=${() => nav.go('workout', { id: w.id })} left=${html`<${Plate} c=${w.color} />`} title=${w.name || 'Untitled workout'}
    sub=${`${n.length ? n.slice(0, 3).join(', ') + (n.length > 3 ? ` and ${n.length - 3} more` : '') : 'No exercises yet'}${done ? `. Last done: ${ago(done, true)}` : ''}`} /><${IconBtn} n="play" label=${`Start ${w.name}`} disabled=${!n.length} onClick=${() => startWorkout(w.id)} /></div>`;
}
function Workouts() {
  const all = [...S.workouts().values()], mine = all.filter(w => S.isMine(w) && (w.name || w.items.length)).sort((a, b) => (T.lastDone(b.id) || b.created) - (T.lastDone(a.id) || a.created)), ready = all.filter(w => !S.isMine(w));
  return html`<div class="pad" style="padding-top:14px"><${Btn} cls="full" icon="plus" onClick=${() => start({ name: 'Workout' })}>Start an empty workout<//><p class="small soft" style="margin-top:8px">Add exercises as you go, and save it as a plan at the end if you like it.</p></div>
    <${Sec} title="Your workouts" right=${html`<span class="flex" style="gap:8px"><${Btn} kind="mat" cls="sm" onClick=${() => nav.sheet('import')}>Import<//><${Btn} kind="line" cls="sm" icon="plus" onClick=${newWorkout}>New<//></span>`}>
      ${mine.length ? html`<ul>${mine.map(w => html`<li key=${w.id}><${WorkoutRow} w=${w} /></li>`)}</ul>` : html`<p class="empty">Build one from scratch, import one, or open a ready-made workout and copy it.</p>`}<//>
    <${ReadyMade} kind="workouts" list=${ready.map(w => html`<li key=${w.id}><${WorkoutRow} w=${w} /></li>`)} />`;
}
// The ready-made part of a list, which can be hidden here or in Settings.
export function ReadyMade({ kind, list }) {
  if (!S.showReady(kind)) return html`<div class="pad gap2"><button type="button" class="link small" onClick=${() => S.setReady(kind, true)}>Show the ready-made ${kind}</button></div>`;
  if (!list.length) return null;
  return html`<${Sec} title="Ready-made" right=${html`<button type="button" class="link small" onClick=${() => { S.setReady(kind, false); window.scrollTo({ top: 0 }); nav.toast(`Ready-made ${kind} hidden.`, ['Undo', () => S.setReady(kind, true)]); }}>Hide</button>`}><ul>${list}</ul><//>`;
}
function Library() {
  return html`<${ExerciseBrowser} onTap=${id => nav.go('exercise', { id })} onCreate=${name => (name ? nav.go('exercise', { id: quickExercise(name).id }) : nav.go('exercise-edit', {}))} />`;
}

// Consecutive items with the same letter belong to one superset.
export function grouped(items) {
  const out = [];
  items.forEach((it, i) => { const g = out[out.length - 1]; if (it.group && S.feature('supersets') && g?.group === it.group) g.items.push([it, i]); else out.push({ group: it.group, items: [[it, i]] }); });
  return out;
}
export const groupName = n => (n > 2 ? 'Circuit' : 'Superset');

export function WorkoutPage({ id }) {
  S.useData();
  const w = S.workout(id);
  if (!w) return html`<div class="screen"><${Top} title="" /><p class="empty pad">This workout has been deleted.</p></div>`;
  const past = S.sessions().filter(s => s.workoutId === id).slice(0, 3), n = names(w).length, sets = w.items.reduce((a, i) => a + i.sets.length, 0), unit = S.settings().unit;
  const load = T.planMuscles(w.items), topM = Object.entries(load).filter(([m]) => MUSCLES[m]).sort((a, b) => b[1] - a[1]), scale = Object.fromEntries(topM.map(([m, v]) => [m, v >= 6 ? 4 : v >= 3 ? 3 : v >= 1.5 ? 2 : 1]));
  const more = () => openMenu(w.name, [
    ['edit', 'Edit', () => nav.go('workout-edit', { id })], ['copy', 'Copy', () => copyWorkout(id)],
    w.edited && ['reset', 'Restore the original', async () => { if (await nav.ask({ title: 'Restore the original?', body: 'Your changes to this ready-made workout will be lost.', ok: 'Restore' })) { S.restore('workouts', id); nav.toast('Original restored.'); } }],
    ['trash', 'Delete', async () => { if (await deleteWorkout(w)) nav.back(); }, true]]);
  return html`<div class="screen"><div class="field" data-c=${w.color} style="padding-bottom:18px">
      <div class="top" style="background:none;position:static"><${IconBtn} n="back" label="Back" onClick=${() => nav.back()} /><span class="grow"></span><${IconBtn} n="edit" label="Edit" onClick=${() => nav.go('workout-edit', { id })} /><${IconBtn} n="copy" label="Copy" onClick=${() => copyWorkout(id)} /><${IconBtn} n="share" label="Share" disabled=${!n} onClick=${() => nav.sheet('share', { kind: 'workouts', id })} /><${IconBtn} n="more" label="More" onClick=${more} /></div>
      <h1 class="title">${w.name || 'Untitled workout'}</h1>
      <p class="pad">${w.note}</p><p class="pad" style="font-weight:640;margin:8px 0 16px">${plural(n, 'exercise')}, ${plural(sets, 'set')}, about ${fmtMin(T.estimate(w.items))}</p>
      <div class="pad"><${Btn} cls="full" icon="play" disabled=${!n} onClick=${() => startWorkout(id)}>Start workout<//></div></div>
    <${Sec} title="Exercises">${n ? grouped(w.items).map((g, k) => {
      const rows = html`<ul>${g.items.map(([it, i]) => { const ex = S.exercise(it.ex), prev = T.lastTime(it.ex, { workoutId: id }) || T.lastTime(it.ex), done = prev && T.workSets(prev.item); return ex && html`<li key=${it.id}><${Row} onClick=${() => nav.go('exercise', { id: ex.id })} left=${html`<${Thumb} ex=${ex} />`} title=${ex.name} sub=${`${T.schemeText(it)}${done?.length ? `. Last: ${same(ex, done, unit)}` : ''}`} /></li>`; })}</ul>`;
      return g.items.length > 1 ? html`<div class="linked" key=${k}><div class="lab">${groupName(g.items.length)}</div><div style="padding-left:16px">${rows}</div></div>` : html`<div key=${k} style=${k ? 'border-top:1px solid var(--line)' : ''}>${rows}</div>`; })
      : html`<p class="empty">No exercises yet.</p><${Btn} kind="line" icon="plus" onClick=${() => nav.go('workout-edit', { id })}>Add exercises<//>`}<//>
    ${S.feature('musclemap') && n > 0 && html`<${Sec} title="Muscles it works"><div style="padding:8px 0 10px"><${Bodies} values=${scale} label="Muscles worked in this workout" /></div><p class="small soft">Most work: ${topM.slice(0, 4).map(([m]) => MUSCLES[m].toLowerCase()).join(', ')}.</p><//>`}
    ${past.length > 0 && html`<${Sec} title="Last times"><ul>${past.map(s => html`<li key=${s.id}><${SessionRow} s=${s} /></li>`)}</ul><//>`}
  </div>`;
}
// "80 kg × 8, 8, 7" when the weight stayed the same, otherwise each set on its own.
export function same(ex, sets, unit) {
  const w = sets[0]?.w || 0;
  if (['wr', 'bw', 'as'].includes(ex.type) && sets.every(s => (s.w || 0) === w)) return T.setText(ex, { ...sets[0], r: sets.map(s => s.r).join(', ') }, unit, !!w);
  return sets.map(s => T.setText(ex, s, unit)).join(', ') + (['wr', 'bw', 'as', 'wd'].includes(ex.type) ? ` (${unit})` : '');
}
export { Icon, byName };
