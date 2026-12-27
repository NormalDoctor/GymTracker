// Keeps the themed plates moving: one clock for all of them, about 30 pictures a second, and only for plates that are in sight. The drawing itself is in
// lib/scenes.js. With "Moving plates" off, or when the phone is set to show less motion, they stand still.
import { FACES, SIDES, rounded } from './lib/scenes.js';

export const moves = c => c in FACES;
const dark = () => document.documentElement.dataset.mode === 'dark', TAU = Math.PI * 2, STILL = 1.2;
// One plate: 'face' with its rim and hub, 'art' without them for a header, 'side' as on the bar. In a box of 44 x 44 or 44 x 80, whatever the scale of g is.
export function drawScene(g, c, kind, t, night = dark()) {
  const ink = night ? '#fff' : '#000', paper = night ? '#000' : '#fff', side = kind === 'side', shape = () => { g.beginPath(); if (side) rounded(g, 1, 1, 42, 78, 5.5); else g.arc(22, 22, kind === 'art' ? 22 : 20.4, 0, TAU); };
  g.save(); shape(); g.clip(); if (kind === 'art') { g.translate(22, 22); g.scale(22 / 20.4, 22 / 20.4); g.translate(-22, -22); } (side ? SIDES : FACES)[c](g, t); g.restore();
  if (kind === 'art') return;
  shape(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke(); if (side) return;
  g.beginPath(); g.arc(22, 22, 6.4, 0, TAU); g.fillStyle = paper; g.fill(); g.lineWidth = 1.8; g.stroke(); g.beginPath(); g.arc(22, 22, 2.6, 0, TAU); g.fillStyle = ink; g.fill();
}

const all = new Map(), less = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false }; let on = true, timer = 0, frame = 0;
const seen = typeof IntersectionObserver === 'function' ? new IntersectionObserver(l => { for (const e of l) { const x = all.get(e.target); if (x) x.seen = e.isIntersecting; } run(); }, { rootMargin: '40px' }) : null;
const still = () => !on || less.matches, now = () => (still() ? STILL : performance.now() / 1000);
// Plates that look the same are drawn once and copied.
function paint(list) {
  const t = now(), done = new Map();
  for (const [el, x] of list) {
    const g = x.g, key = `${x.c} ${x.kind} ${el.width}`, same = done.get(key);
    if (same) { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, el.width, el.height); g.drawImage(same, 0, 0); continue; }
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, el.width, el.height); g.scale(el.width / 44, el.height / (x.kind === 'side' ? 80 : 44)); drawScene(g, x.c, x.kind, t); done.set(key, el);
  }
}
const visible = () => [...all].filter(([, x]) => x.seen);
function step() { frame = 0; const l = visible(); if (!l.length || still() || document.hidden) return; paint(l); run(); }
function run() { if (timer || frame || still() || document.hidden || !visible().length) return; timer = setTimeout(() => { timer = 0; frame = requestAnimationFrame(step); }, 22); }
const again = () => { if (all.size) paint(all); run(); };
// Puts a canvas on the clock. Returns what takes it off again.
export function join(el, c, kind) {
  const r = el.getBoundingClientRect(), d = kind === 'art' ? 1.5 : Math.min(3, devicePixelRatio || 1), w = Math.max(44, Math.round((r.width || 44) * d));
  if (el.width !== w) { el.width = w; el.height = Math.round(kind === 'side' ? (w * (r.height || 80)) / (r.width || 44) : w); }
  all.set(el, { c, kind, g: el.getContext('2d'), seen: true }); seen?.observe(el); paint([[el, all.get(el)]]); run();
  return () => { all.delete(el); seen?.unobserve(el); };
}
export function setMoving(v) { if (v === on) return; on = v; again(); }
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => { if (!document.hidden) again(); }); less.addEventListener?.('change', again);
  let was = dark(); new MutationObserver(() => { if (dark() !== was) { was = dark(); again(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode'] });
}
// One picture of a plate, for places that can't hold a canvas.
const kept = new Map();
export function picture(c, kind) { const key = `${c} ${kind} ${dark()}`; if (!kept.has(key)) { const el = document.createElement('canvas'), g = el.getContext('2d'); el.width = 132; el.height = kind === 'side' ? 240 : 132; g.scale(3, 3); drawScene(g, c, kind, STILL); kept.set(key, el.toDataURL()); } return kept.get(key); }
