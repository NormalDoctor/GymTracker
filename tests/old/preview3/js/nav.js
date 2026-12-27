// Screens and sheets as one stack, tied to the browser's history so the phone's Back button works.
// stack[0] is always Today. The other tabs sit at stack[1], deeper screens and sheets on top.
import { useEffect, useState } from './vendor/preact-htm.js';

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
  gone.forEach(x => x.params.onClose?.());
}
// Go back to a given depth, then run a follow-up once the history has caught up.
function unwind(depth, then) {
  const steps = stack.length - 1 - depth;
  if (steps <= 0) { then?.(); return; }
  if (!historyWorks) { const g = guarded(depth); if (g) { confirmLeave(g, depth, then); return; } drop(depth); then?.(); return; }
  const before = stack;
  after = then || null;
  history.go(-steps);
  setTimeout(() => { if (stack === before) { historyWorks = false; after = null; drop(depth); then?.(); } }, 350);
}
// A screen with unsaved changes sets a guard, and leaving it asks first.
const guarded = depth => stack.slice(depth + 1).find(x => x.guard?.());
async function confirmLeave(g, depth, then) {
  if (await ask({ title: 'Leave without saving?', body: 'Your changes on this page will be lost.', ok: 'Leave', cancel: 'Keep editing', bad: true })) { g.guard = null; unwind(depth, then); }
}
export const setGuard = fn => { const e = topScreen(); e.guard = fn; return () => { e.guard = null; }; };
addEventListener('popstate', e => {
  const depth = Math.max(0, Math.min(e.state?.n ?? 0, stack.length - 1)), g = guarded(depth), f = after;
  after = null;
  if (g) { for (let i = depth + 1; i < stack.length; i++) history.pushState({ n: i }, ''); confirmLeave(g, depth, f); return; }
  drop(depth); f?.();
});

export const go = (name, params) => push(entry('screen', name, params));
export const sheet = (name, params) => push(entry('sheet', name, params));
export const back = (then) => unwind(stack.length - 2, typeof then === 'function' ? then : undefined);
// Close every sheet that is open, then continue.
export function closeSheets(then) { let d = stack.length - 1; while (d > 0 && stack[d].kind === 'sheet') d--; unwind(d, then); }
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
  try { sessionStorage.setItem('gryf-nav', JSON.stringify(stack.filter(e => e.kind === 'screen').map(e => [e.name, Object.fromEntries(Object.entries(e.params).filter(([, v]) => ['string', 'number', 'boolean'].includes(typeof v)))]))); } catch (e) { /* storage is off */ }
}
export function revive(known) {
  try { history.replaceState({ n: 0 }, ''); } catch (e) { historyWorks = false; }
  try {
    const saved = JSON.parse(sessionStorage.getItem('gryf-nav') || '[]').slice(1).filter(([name]) => known(name));
    for (const [name, params] of saved) { stack.push(entry('screen', name, params)); if (historyWorks) history.pushState({ n: stack.length - 1 }, ''); }
  } catch (e) { /* start on Today */ }
}

// ---------- Short messages at the bottom ----------
let toastState = null, toastTimer;
const toastListeners = new Set();
export function toast(text, action) {
  toastState = { text, action, key: Math.random() }; toastListeners.forEach(f => f(toastState));
  clearTimeout(toastTimer); toastTimer = setTimeout(hideToast, action ? 6000 : 2600);
}
export function hideToast() { toastState = null; toastListeners.forEach(f => f(null)); }
export function useToast() { const [t, set] = useState(toastState); useEffect(() => { toastListeners.add(set); return () => toastListeners.delete(set); }, []); return t; }
