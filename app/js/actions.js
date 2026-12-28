// Things the app does from more than one screen.
import * as S from './store.js';
import * as T from './lib/train.js';
import * as G from './lib/gyms.js';
import * as nav from './nav.js';
import { clone, uid } from './lib/util.js';
import { nextColor } from './lib/plates.js';
import { unlockSound } from './lib/alerts.js';
import * as phone from './phone.js';

// Starts a workout. If one is already running, asks first. With more than one gym, asks which one it is.
export async function start(opts = {}) {
  unlockSound();
  if (S.active()) {
    const drop = await nav.ask({ title: 'A workout is already running', body: `“${S.active().name}” isn't finished yet. Go back to it, or throw it away and start the new one.`, ok: 'Throw it away', cancel: 'Go back to it', bad: true });
    if (!drop) { nav.go('log'); return; }
  }
  const go = at => { if (at) G.useGym(at); S.setActive(T.startSession({ ...opts, ...(at ? { at } : {}) })); nav.go('log'); };
  if (G.several()) nav.sheet('where', { name: opts.name || S.workout(opts.workoutId)?.name, onPick: go }); else go();
}
export const startPlanned = n => start({ workoutId: n.w, ref: T.refOf(n), deload: n.deload });
export const startWorkout = id => {
  const n = T.nextPlanned();                                        // Counts towards the program when it is this week's workout
  if (n && n.w === id && n.when !== 'later') return startPlanned(n);
  return start({ workoutId: id });
};

export const newWorkout = () => nav.go('workout-edit', { fresh: true });
export const blankWorkout = () => ({ id: uid('w'), name: '', color: nextColor([...S.workouts().values()].filter(x => !x.preset && (x.name || x.items.length)).length), note: '', items: [] });
export function copyWorkout(id, open = true) {
  const w = S.workout(id), taken = new Set([...S.workouts().values()].map(x => x.name));
  let name = `${w.name} (copy)`, n = 2; while (taken.has(name)) name = `${w.name} (copy ${n++})`;
  const { preset, edited, created, updated, sample, ...rest } = clone(w);
  const c = S.save('workouts', { ...rest, id: uid('w'), name, items: rest.items.map(i => ({ ...i, id: uid('i') })) });
  if (open) { nav.go('workout-edit', { id: c.id }); nav.toast('Copied. Changes here leave the original alone.'); }
  return c;
}
export async function deleteWorkout(w) {
  const used = [...S.programs().values()].filter(p => p.pattern.flat().some(d => d.w === w.id)).map(p => p.name); if (T.myWeek()?.weeks.flat().some(d => d.w === w.id)) used.push('your weekly plan');
  if (!await nav.ask({ title: `Delete “${w.name || 'Untitled'}”?`, body: `Workouts you've already logged stay in your history.${used.length ? ` It will also disappear from: ${used.join(', ')}.` : ''}`, ok: 'Delete', bad: true })) return false;
  S.removeOrHide('workouts', w.id);
  return true;
}

export function quickExercise(name, extra = {}) {
  return S.save('exercises', { id: uid('e'), name: name.trim(), type: 'wr', eq: null, main: [], help: [], steps: [], custom: true, ...extra });
}
// Opens the exercise list. onPick gets an array of exercise ids.
export const pickExercises = (onPick, { single = false, title } = {}) => nav.sheet('pick', { single, title: title || (single ? 'Choose an exercise' : 'Add exercises'), onPick: ids => nav.closeSheets(() => onPick(ids)) });

// ---------- Files that leave the app, only ever because you tapped a button ----------
export const isApple = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
// Saves a file: through Claude when the app runs as a preview there, through Android's own window in the Android app, otherwise as
// a normal download. Resolves to false when you changed your mind.
export async function saveFile(filename, content, type = 'application/json') {
  const data = content instanceof Blob ? content : new Blob([content], { type });
  if (window.claude?.use) {
    const viaClaude = await window.claude.use('downloads').catch(() => null);
    if (!viaClaude) throw Object.assign(new Error('no downloads'), { code: 'unavailable' });
    await viaClaude.save({ filename, data });
    return true;
  }
  if (phone.android) return phone.file(data, filename, 'save');
  const url = URL.createObjectURL(data), a = Object.assign(document.createElement('a'), { href: url, download: filename });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000);
  return true;
}
export const saveProblem = e => (phone.android ? e.message : e?.code === 'declined' ? 'Nothing was saved.' : e?.code === 'rate_limited' ? 'One moment, then try again.' : "This preview can't save files here. Try it on a computer. The installed app can do it.");
// Phones hand a file straight to WhatsApp, mail, a cloud drive and so on. Some only take it with a .txt name, and the app reads both.
const kinds = { json: 'application/json', csv: 'text/csv', txt: 'text/plain', png: 'image/png' };
export function sendsAs(name) {
  const own = name.split('.').pop(); if (window.GYMTRACKER?.preview) return null;                  // Claude's preview can't open the share sheet
  if (phone.android) return own;
  try { return (own === 'png' ? [own] : [own, 'txt']).find(x => navigator.canShare?.({ files: [new File(['{}'], 'a.' + x, { type: kinds[x] })] })) || null; } catch (e) { return null; }
}
// Resolves to true when it was sent, and to false when you changed your mind. Must run right after a tap.
export async function sendFile(filename, content, title) {
  const as = sendsAs(filename), name = filename.replace(/\w+$/, as);
  if (phone.android) return phone.file(content instanceof Blob ? content : new Blob([content], { type: kinds[as] }), name, 'send', title);
  try { await navigator.share({ title, files: [new File([content], name, { type: kinds[as] })] }); return true; }
  catch (e) { if (e.name === 'AbortError') return false; throw new Error("Your phone didn't take the file. Save it instead."); }
}
