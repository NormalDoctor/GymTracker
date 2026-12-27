// Things the app does from more than one screen.
import * as S from './store.js';
import * as T from './lib/train.js';
import * as nav from './nav.js';
import { clone, uid } from './lib/util.js';
import { unlockSound } from './lib/alerts.js';

// Starts a workout. If one is already running, asks first.
export async function start(opts = {}) {
  unlockSound();
  if (S.active()) {
    const drop = await nav.ask({ title: 'A workout is already running', body: `“${S.active().name}” isn't finished yet. Go back to it, or throw it away and start the new one.`, ok: 'Throw it away', cancel: 'Go back to it', bad: true });
    if (!drop) { nav.go('log'); return; }
  }
  S.setActive(T.startSession(opts));
  nav.go('log');
}
export const startPlanned = n => start({ workoutId: n.w, ref: T.refOf(n), deload: n.deload });
export const startWorkout = id => {
  const n = S.feature('programs') && T.nextPlanned();              // Counts towards the program when it is this week's workout
  if (n && n.w === id && n.when !== 'later') return startPlanned(n);
  return start({ workoutId: id });
};

export function newWorkout() {
  const w = S.save('workouts', { id: uid('w'), name: '', color: ['red', 'blue', 'yellow', 'green'][[...S.workouts().values()].filter(x => !x.preset).length % 4], note: '', items: [], draft: true });
  nav.go('workout-edit', { id: w.id, fresh: true });
}
export function copyWorkout(id, open = true) {
  const w = S.workout(id), taken = new Set([...S.workouts().values()].map(x => x.name));
  let name = `${w.name} (copy)`, n = 2; while (taken.has(name)) name = `${w.name} (copy ${n++})`;
  const { preset, edited, created, updated, sample, ...rest } = clone(w);
  const c = S.save('workouts', { ...rest, id: uid('w'), name, items: rest.items.map(i => ({ ...i, id: uid('i') })) });
  if (open) { nav.go('workout-edit', { id: c.id }); nav.toast('Copied. Changes here leave the original alone.'); }
  return c;
}
export async function deleteWorkout(w) {
  const used = [...S.programs().values()].filter(p => p.pattern.flat().some(d => d.w === w.id)).map(p => p.name);
  if (!await nav.ask({ title: `Delete “${w.name || 'Untitled'}”?`, body: `Workouts you've already logged stay in your history.${used.length ? ` It will also disappear from: ${used.join(', ')}.` : ''}`, ok: 'Delete', bad: true })) return false;
  S.removeOrHide('workouts', w.id);
  return true;
}

export function quickExercise(name, extra = {}) {
  return S.save('exercises', { id: uid('e'), name: name.trim(), type: 'wr', eq: null, main: [], help: [], steps: [], custom: true, ...extra });
}
// Opens the exercise list. onPick gets an array of exercise ids.
export const pickExercises = (onPick, { single = false, title } = {}) => nav.sheet('pick', { single, title: title || (single ? 'Choose an exercise' : 'Add exercises'), onPick: ids => nav.closeSheets(() => onPick(ids)) });

// Saves text as a file: through Claude when the app runs as a preview there, otherwise as a normal download.
export async function saveFile(filename, text, type = 'application/json') {
  const data = new Blob([text], { type });
  if (window.claude?.use) {
    const viaClaude = await window.claude.use('downloads').catch(() => null);
    if (!viaClaude) throw Object.assign(new Error('no downloads'), { code: 'unavailable' });
    await viaClaude.save({ filename, data });
    return;
  }
  const url = URL.createObjectURL(data), a = Object.assign(document.createElement('a'), { href: url, download: filename });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
}
export const saveProblem = e => (e?.code === 'declined' ? 'Nothing was saved.' : e?.code === 'rate_limited' ? 'One moment, then try again.' : "This preview can't save files here. Try it on a computer. The installed app can do it.");
