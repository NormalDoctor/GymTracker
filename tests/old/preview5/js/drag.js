// Dragging food between meals and days. A copy follows the finger, and a line or an outline shows where it will land.
// Targets carry data-day and data-meal, single things data-entry. Nothing is redrawn while dragging, so long plans stay smooth.
import { useEffect, useRef } from './vendor/preact-htm.js';

// onDrop(kind, id, { day, meal, index }). kind is 'entry' for one thing or 'meal' for everything in a meal.
export function useFoodDrag(box, onDrop) {
  const stop = useRef(null), drop = useRef(onDrop); drop.current = onDrop;
  useEffect(() => () => stop.current?.(), []);
  return (kind, id) => ({ onPointerDown: e => {
    if (e.button || stop.current) return; e.preventDefault();
    const grip = e.currentTarget, src = grip.closest(kind === 'entry' ? '[data-entry]' : '[data-meal]'), home = grip.closest('[data-meal]'), r = src.getBoundingClientRect(), ghost = document.createElement('div'), line = document.createElement('div'), tag = document.createElement('span'), p = { x: e.clientX, y: e.clientY }, from = { ...p }; let over = null, raf = 0, moved = false;
    ghost.className = 'dragcopy'; ghost.setAttribute('aria-hidden', 'true'); ghost.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px`; tag.className = 'tag'; ghost.append(tag, src.cloneNode(true)); line.className = 'insline'; line.hidden = true; document.body.append(ghost, line); src.classList.add('lifted'); document.body.classList.add('dragging');
    try { grip.setPointerCapture(e.pointerId); } catch (x) { /* already gone */ } navigator.vibrate?.(10);
    const mark = el => { if (over?.el !== el) { over?.el.classList.remove('over'); el?.classList.add('over'); if (el) navigator.vibrate?.(4); } };
    const look = () => {
      ghost.style.transform = `translate(${Math.max(-20, Math.min(20, (p.x - from.x) * 0.3))}px, ${p.y - from.y - (kind === 'entry' ? 44 : 30)}px)`;                    // Above the finger, so the place it lands stays in view
      let best = null, far = 160;                                                 // The nearest meal counts, so you don't have to be exact
      for (const el of box.current.querySelectorAll('[data-meal]')) { const q = el.getBoundingClientRect(); if (q.bottom < -80 || q.top > innerHeight + 80) continue; const dy = Math.max(q.top - p.y, p.y - q.bottom, 0), dx = Math.max(q.left - p.x, p.x - q.right, 0), d = dy * 3 + dx * (kind === 'entry' && q.width > 260 ? 0.2 : 1); if (d < far) { far = d; best = el; } }
      if (!best || (kind === 'meal' && best === home)) { mark(null); over = null; line.hidden = true; tag.textContent = ''; return; }
      mark(best); const rows = kind === 'entry' ? [...best.querySelectorAll('[data-entry]')].filter(x => x !== src) : [], q = best.getBoundingClientRect(), index = rows.filter(x => { const b = x.getBoundingClientRect(); return b.top + b.height / 2 < p.y; }).length;
      over = { el: best, day: best.dataset.day, meal: best.dataset.meal, index };
      if (kind === 'entry' && rows.length) { const a = rows[index]?.getBoundingClientRect(), b = rows[index - 1]?.getBoundingClientRect(); line.hidden = false; line.style.cssText = `left:${(a || b).left}px;width:${(a || b).width}px;top:${a ? (b ? (a.top + b.bottom) / 2 : a.top) : b.bottom}px`; } else line.hidden = true;
      const { name, when, day } = best.dataset, day0 = home.dataset.day; tag.textContent = `${kind === 'meal' && best.querySelector('[data-entry]') ? 'Swap with' : 'To'} ${name}${day !== day0 ? `, ${when}` : ''}`;
    };
    const roll = () => { const up = 96 - p.y, dn = p.y - (innerHeight - 124), by = up > 0 ? -Math.min(15, up / 5) : dn > 0 ? Math.min(15, dn / 5) : 0; if (by && moved) { const was = scrollY; scrollBy(0, by); if (scrollY !== was) look(); } raf = requestAnimationFrame(roll); };
    const move = x => { if (x.pointerId !== e.pointerId) return; p.x = x.clientX; p.y = x.clientY; if (Math.hypot(p.x - from.x, p.y - from.y) > 5) moved = true; if (moved) look(); };
    const end = done => () => { const to = done && moved && over; over?.el.classList.remove('over'); cancelAnimationFrame(raf); ghost.remove(); line.remove(); src.classList.remove('lifted'); document.body.classList.remove('dragging'); grip.removeEventListener('pointermove', move); grip.removeEventListener('pointerup', ok); grip.removeEventListener('pointercancel', no); removeEventListener('keydown', esc); stop.current = null; if (to) drop.current(kind, id, { day: to.day, meal: to.meal, index: to.index }); };
    const ok = end(true), no = end(false), esc = x => { if (x.key === 'Escape') { x.stopPropagation(); no(); } };
    stop.current = no; grip.addEventListener('pointermove', move); grip.addEventListener('pointerup', ok); grip.addEventListener('pointercancel', no); addEventListener('keydown', esc); raf = requestAnimationFrame(roll);
  } });
}
// Shows where something went after a move.
export const flash = sel => requestAnimationFrame(() => requestAnimationFrame(() => { const el = document.querySelector(sel); if (!el) return; el.classList.remove('landed'); void el.offsetWidth; el.classList.add('landed'); el.addEventListener('animationend', () => el.classList.remove('landed'), { once: true }); }));
