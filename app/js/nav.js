// Screens and sheets as one stack, tied to the browser's history so the phone's Back button works.
// stack[0] is always Today. The other tabs sit at stack[1], deeper screens and sheets on top.
import { createContext, useContext, useEffect, useState } from './vendor/preact-htm.js';
import * as phone from './phone.js';
import { clone, debounce } from './lib/util.js';

let n = 0;
const entry = (kind, name, params = {}) => ({ kind, name, params, key: ++n, scroll: 0 });
let stack = [entry('screen', 'today')];
let after = null, historyWorks = true;
const listeners = new Set();
const emit = () => { remember(); listeners.forEach(f => f({})); };

export const TABS = ['today', 'train', 'meals', 'progress'];
export const getStack = () => stack;
export const top = () => stack[stack.length - 1];
export const topScreen = () => [...stack].reverse().find(e => e.kind === 'screen');
export const currentTab = () => (stack[1] && TABS.includes(stack[1].name) ? stack[1].name : 'today');
export function useNav() { const [, set] = useState({}); useEffect(() => { listeners.add(set); return () => listeners.delete(set); }, []); return stack; }

function push(e) {
  const s = topScreen(); s.scroll = window.scrollY;
  stack = [...stack, e];
  try { history.pushState({ n: stack.length - 1 }, ''); } catch (x) { historyWorks = false; }
  emit();
}
// Take everything above a depth off the stack, telling closed sheets about it.
function drop(depth) {
  const gone = stack.slice(depth + 1);
  if (!gone.length) return;
  stack = stack.slice(0, depth + 1); emit();
  if (gone.some(onShelf)) { const all = { ...shelf.get() }; gone.filter(onShelf).forEach(e => delete all[keyOf(e)]); shelf.set(all); }
  gone.forEach(x => x.params.onClose?.());
}
// Go back to a given depth, then run a follow-up once the history has caught up.
function unwind(depth, then) {
  const steps = stack.length - 1 - depth;
  if (steps <= 0) { then?.(); return; }
  if (!historyWorks) { const g = changed(depth); if (g) { confirmLeave(g, depth, then); return; } drop(depth); then?.(); return; }
  const before = stack;
  after = then || null;
  history.go(-steps);
  setTimeout(() => { if (stack === before) { historyWorks = false; after = null; drop(depth); then?.(); } }, 350);
}
// ---------- Unsaved changes ----------
// Only Done and Save keep what you changed on a page or in a dialog. Every other way out (the arrow, the phone's back key, a swipe, a tap next to the
// dialog, another tab) asks first. guard says whether something was changed, done that it was saved or given up.
let shelf = { get: () => null, set: () => {} }; export const setShelf = x => { shelf = x; };
const keyOf = e => `${e.name}:${e.params.id || ''}`, onShelf = e => e.kind === 'screen' && e.draft;
const keepLater = debounce(() => { const all = { ...shelf.get() }; for (const e of stack) if (onShelf(e)) { if (!e.done && e.guard?.()) all[keyOf(e)] = e.draft; else delete all[keyOf(e)]; } shelf.set(all); }, 400);
export const Here = createContext(null);                                 // The page or dialog that a component is part of
const changed = depth => stack.slice(depth + 1).reverse().find(x => !x.done && x.guard?.());
async function confirmLeave(g, depth, then) {
  if (await ask({ title: 'Do you want to discard changes?', body: 'What you changed here will not be saved.', ok: 'Yes', cancel: 'No', bad: true })) { g.done = true; g.discard?.(); unwind(depth, then); }
}
export const setGuard = fn => { const e = topScreen(); e.guard = fn; return () => { e.guard = null; }; };
export const asks = () => { const e = top(); return !e.done && !!e.guard?.(); };
// For dialogs and pages that keep their fields themselves: hand over the values.
export function useAsk(values, discard) { const e = useContext(Here), now = JSON.stringify(values); if (!e) return; e.first ??= now; e.guard = () => now !== e.first; e.discard = discard && (() => discard(JSON.parse(e.first))); }
// For bigger editors: what you are working on belongs to the page, so it is still there after a look at another page. A copy waits on the shelf (kv
// "unfinished", see app.js) in case the phone closes the app in the middle, and comes back when the same page is opened again.
// change gets a function that edits a copy, or returns another one. undo goes back to how it was when you opened the page, get is what there is right now.
export function useDraft(start) {
  const e = useContext(Here), [, again] = useState(0);
  if (!e.draft) { const now = start(), first = JSON.stringify(now), old = e.kind === 'screen' && shelf.get()?.[keyOf(e)]; e.draft = old && (e.params.fresh || old.first === first) ? old : { now, first }; if (e.draft === old) setTimeout(() => toast('Your unfinished changes are back.'), 400); }
  e.guard = () => JSON.stringify(e.draft.now) !== e.draft.first;
  const change = f => { const x = clone(e.draft.now); e.draft.now = f(x) || x; again(k => k + 1); keepLater(); };
  return [e.draft.now, change, { undo: () => change(() => JSON.parse(e.draft.first)), dirty: e.guard, get: () => e.draft.now }];
}
// What belongs to a page without being a change: what you searched for, in which order. It is still there when you come back from a deeper page.
export function useKept(name, start) { const e = useContext(Here), [v, set] = useState(e?.kept?.[name] ?? start); return [v, x => { if (e) (e.kept ||= {})[name] = x; set(x); }]; }
addEventListener('popstate', e => {
  const depth = Math.max(0, Math.min(e.state?.n ?? 0, stack.length - 1)), g = changed(depth), f = after;
  after = null;
  if (g) { for (let i = depth + 1; i < stack.length; i++) history.pushState({ n: i }, ''); confirmLeave(g, depth, f); return; }
  drop(depth); f?.();
});

export const go = (name, params) => push(entry('screen', name, params));
export const sheet = (name, params) => push(entry('sheet', name, params));
// back is for buttons that have done something: Done, Save, Delete. leave is for the arrow, the cross and everything else that only goes away.
export const leave = then => unwind(stack.length - 2, typeof then === 'function' ? then : undefined);
export const back = then => { top().done = true; leave(then); };
// Close every sheet that is open, then continue. After a tap outside the app (widget, notification) with asking.
export function closeSheets(then, asking) { let d = stack.length - 1; while (d > 0 && stack[d].kind === 'sheet') { if (!asking) stack[d].done = true; d--; } unwind(d, then); }
export function replace(name, params) { stack = [...stack.slice(0, -1), entry('screen', name, params)]; emit(); }
export function tab(name) {
  if (name === 'today') { if (stack.length === 1) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; } unwind(0); return; }
  if (currentTab() === name && stack.length === 2) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  if (currentTab() === name) { unwind(1); return; }
  if (stack.length === 1) { push(entry('screen', name)); return; }
  unwind(1, () => { stack = [stack[0], entry('screen', name)]; emit(); });
}
// Reset to Today, then open a list of screens on top of it.
export function openPath(...path) { unwind(0, () => path.forEach(([name, params]) => push(entry('screen', name, params)))); }

// Asks a yes/no question. Resolves to true or false.
export const ask = params => new Promise(ok => { let value = false; sheet('confirm', { ...params, onClose: () => ok(value), answer: v => { value = v; back(); } }); });

// After a reload, open the same screen again.
function remember() {
  const text = JSON.stringify(stack.filter(e => e.kind === 'screen').map(e => [e.name, Object.fromEntries(Object.entries(e.params).filter(([, v]) => ['string', 'number', 'boolean'].includes(typeof v)))]));
  phone.remember(text);
  try { sessionStorage.setItem('gymtracker-nav', text); } catch (e) { /* storage is off */ }
}
export function revive(known) {
  try { history.replaceState({ n: 0 }, ''); } catch (e) { historyWorks = false; }
  try {
    const saved = JSON.parse(sessionStorage.getItem('gymtracker-nav') || phone.info.nav || '[]').slice(1).filter(([name]) => known(name));
    for (const [name, params] of saved) { stack.push(entry('screen', name, params)); if (historyWorks) history.pushState({ n: stack.length - 1 }, ''); }
  } catch (e) { /* start on Today */ }
}

// ---------- Short messages at the bottom ----------
let toastState = null, toastTimer;
const toastListeners = new Set();
export function toast(text, action) {
  toastState = { text, action, key: Math.random() }; toastListeners.forEach(f => f(toastState));
  clearTimeout(toastTimer); toastTimer = setTimeout(hideToast, Math.max(action ? 6000 : 2600, text.length * 60));
}
export function hideToast() { toastState = null; toastListeners.forEach(f => f(null)); }
export function useToast() { const [t, set] = useState(toastState); useEffect(() => { toastListeners.add(set); return () => toastListeners.delete(set); }, []); return t; }
