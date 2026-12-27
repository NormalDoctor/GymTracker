// Shared building blocks: icons, buttons, drawings, plates, body map, form parts, reordering.
import { html, useEffect, useLayoutEffect, useRef, useState } from './vendor/preact-htm.js';
import { ICONS } from './data/icons.js';
import { BODY } from './data/body.js';
import { EQUIPMENT, MUSCLES } from './data/exercises.js';
import * as S from './store.js';
import * as nav from './nav.js';
import { picture } from './pictures.js';
import { cx, digitsToSec, fmtTime, parseNum, sum, trim } from './lib/util.js';
import { GROUPS, METALS, plateCss, plateName, whiteOn } from './lib/plates.js';
import * as moving from './moving.js';

export const Icon = ({ n, fill, s }) => html`<svg class=${cx('i', fill && 'fill')} viewBox="0 0 24 24" aria-hidden="true" style=${s ? { width: s, height: s } : null} dangerouslySetInnerHTML=${{ __html: ICONS[n] || '' }}></svg>`;
export const IconBtn = ({ n, label, onClick, fill, cls, s, ...p }) => html`<button type="button" class=${cx('ib', cls)} aria-label=${label} title=${label} onClick=${onClick} ...${p}><${Icon} n=${n} fill=${fill} s=${s} /></button>`;
export const Btn = ({ kind = 'main', icon, children, cls, ...p }) => html`<button type="button" class=${cx('btn', kind, cls)} ...${p}>${icon && html`<${Icon} n=${icon} s=${22} />`}<span>${children}</span></button>`;

// ---------- Page parts ----------
export function Top({ title, children, noBack }) {
  return html`<div class="top">${noBack ? html`<span style="width:10px"></span>` : html`<${IconBtn} n="back" label="Back" onClick=${() => nav.leave()} />`}<div class="grow">${title}</div>${children}</div>`;
}
export const Sec = ({ title, right, children, id }) => html`<section class="sec" id=${id}><header><h2>${title}</h2>${right}</header>${children}</section>`;
export function Row({ onClick, left, title, sub, right, chevron, cls, ...p }) {
  return html`<button type="button" class=${cx('row', cls)} onClick=${onClick} ...${p}>${left}<span class="grow"><b>${title}</b>${sub && html`<span class="s">${sub}</span>`}</span>${right}${chevron && html`<${Icon} n="right" />`}</button>`;
}
export function Words({ value, options, onChange, small, label }) {
  const move = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const i = options.findIndex(o => o[0] === value), n = options[(i + d + options.length) % options.length][0]; onChange(n); const row = e.currentTarget; requestAnimationFrame(() => row.querySelector('[aria-selected=true]')?.focus()); };
  return html`<div class=${cx('words', small && 'sm')} role="tablist" aria-label=${label} onKeyDown=${move}>${options.map(([v, t]) => html`<button type="button" role="tab" key=${v} aria-selected=${v === value} tabindex=${v === value ? 0 : -1} onClick=${() => onChange(v)}>${t}</button>`)}</div>`;
}
export function Seg({ value, options, onChange, label }) {
  return html`<div class="seg" role="radiogroup" aria-label=${label}>${options.map(([v, t]) => html`<button type="button" role="radio" key=${v} aria-checked=${v === value} onClick=${() => onChange(v)}>${t}</button>`)}</div>`;
}
export const Toggle = ({ on, onChange, title, sub }) => html`<button type="button" class="toggle" role="switch" aria-checked=${!!on} onClick=${() => onChange(!on)}><span class="grow"><span class="t">${title}</span>${sub && html`<span class="s">${sub}</span>`}</span><span class="sw"></span></button>`;
// A number you can step with the buttons or type. time: true means minutes and seconds, typed as digits (130 is 1:30).
// With live, every keystroke counts at once, so results next to it follow while you type.
export function Stepper({ value, onChange, min = 0, max = 999, step = 1, unit = '', time, label, id, decimal, cls, live }) {
  const [txt, setTxt] = useState(null), ref = useRef(), dec = !time && (decimal || step % 1 !== 0), shown = txt ?? (time ? fmtTime(value) : trim(value));
  const set = v => onChange(Math.min(max, Math.max(min, Math.round(v * 100) / 100)));
  const commit = () => { if (txt == null) return; const v = time ? (/\d/.test(txt) ? digitsToSec(txt) : null) : parseNum(txt); setTxt(null); if (v != null && v !== value) set(dec ? v : Math.round(v)); };
  const type = e => { const t = e.target.value; setTxt(time ? (t.replace(/\D/g, '') ? fmtTime(digitsToSec(t)) : '') : t.replace(/[^\d.,]/g, '')); const v = live && parseNum(t); if (live && v != null && v !== value) set(dec ? v : Math.round(v)); };
  const key = e => { if (e.key === 'Enter') { e.preventDefault(); e.target.blur(); } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); setTxt(null); set(value + (e.key === 'ArrowUp' ? step : -step)); } else if (e.key === 'Escape') { e.stopPropagation(); setTxt(null); requestAnimationFrame(() => ref.current?.blur()); } };
  return html`<div class=${cx('step', cls)} role="group" aria-label=${label}><button type="button" aria-label=${`${label}: less`} disabled=${value <= min} onClick=${() => set(value - step)}><${Icon} n="minus" s=${20} /></button>
    <label class="val"><input ref=${ref} id=${id} type="text" inputmode=${dec ? 'decimal' : 'numeric'} enterkeyhint="done" autocomplete="off" aria-label=${label + (unit ? `, ${unit}` : time ? ', minutes and seconds' : '')} value=${shown} style=${{ width: Math.max(2, shown.length) + 0.6 + 'ch' }} onFocus=${e => { const t = e.target; setTimeout(() => document.activeElement === t && t.select(), 0); }} onInput=${type} onBlur=${commit} onKeyDown=${key} />${unit && html`<span>${unit}</span>`}</label>
    <button type="button" aria-label=${`${label}: more`} disabled=${value >= max} onClick=${() => set(value + step)}><${Icon} n="plus" s=${20} /></button></div>`;
}
export const Chip = ({ on, children, ...p }) => html`<button type="button" class="chip" aria-pressed=${on} ...${p}>${children}</button>`;
export function SearchBox({ value, onInput, placeholder, label, auto }) {
  const ref = useRef();
  useEffect(() => { if (auto) setTimeout(() => ref.current?.focus({ preventScroll: true }), 240); }, []);
  return html`<div class="search"><${Icon} n="search" /><input ref=${ref} type="search" id="search" value=${value} placeholder=${placeholder} aria-label=${label || placeholder} autocomplete="off" enterkeyhint="search" onInput=${e => onInput(e.target.value)} />${value && html`<${IconBtn} n="close" label="Clear search" onClick=${() => { onInput(''); ref.current.focus(); }} />`}</div>`;
}

// Long lists are drawn in steps as you scroll. Gives the number of rows to show, the mark to put after the last one, and a way
// to start over. It stops watching once every row is there, so the phone can rest.
export function useGrow(total, { first = 40, by = 60, from, keep } = {}) {
  const [n, set] = useState(from || first), mark = useRef(), more = n < total;
  useEffect(() => { if (!more || !mark.current) return; const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) set(x => { keep?.(x + by); return x + by; }); }, { rootMargin: '900px' }); io.observe(mark.current); return () => io.disconnect(); }, [n, more]);
  return [n, mark, () => set(first)];
}

// ---------- Drawings, photos, body map ----------
const LOWER = ['quads', 'hamstrings', 'glutes', 'adductors', 'abductors', 'calves'];
const BACK = ['lats', 'upper-back', 'traps', 'lower-back', 'rear-delts', 'triceps', 'glutes', 'hamstrings', 'abductors', 'calves'];
export function Photo({ id, alt = '' }) {
  const [url, set] = useState(null);
  useEffect(() => { let on = true; S.photoUrl(id).then(u => on && set(u)); return () => { on = false; }; }, [id]);
  return url ? html`<img class="photo" src=${url} alt=${alt} />` : html`<span class="photo"></span>`;
}
export const Ink = ({ img, mode = 'b', cls }) => html`<span class=${cx('ink', mode, cls)}><img src=${picture(img)} alt="" loading="lazy" decoding="async" draggable="false" /></span>`;
// The picture for an exercise in lists: your photo, the drawing, or the muscles it works.
export function Thumb({ ex, small }) {
  const cls = cx('thumb', small && 'sm');
  if (ex?.photos?.length) return html`<span class=${cls}><${Photo} id=${ex.photos[0]} /></span>`;
  if (ex?.img) return html`<${Ink} img=${ex.img} cls=${cls} />`;
  const m = [...(ex?.main || []), ...(ex?.help || [])];
  if (!m.length) return html`<span class=${cls} style="display:grid;place-items:center;background:var(--mat)"><${Icon} n="dumbbell" /></span>`;
  const back = BACK.includes(m[0]), low = LOWER.includes(m[0]), arms = ['biceps', 'forearms', 'triceps'].includes(m[0]);
  return html`<span class=${cls}><${Body} side=${back ? 'back' : 'front'} values=${levels(ex)} box=${low ? '170 610 384 384' : arms ? '110 270 510 510' : '165 265 394 394'} /></span>`;
}
export const levels = ex => ({ ...Object.fromEntries((ex?.help || []).map(m => [m, 1])), ...Object.fromEntries((ex?.main || []).map(m => [m, 3])) });
// values: muscle -> 0 (rest) to 5 (a lot). onPick makes the muscles tappable.
export function Body({ side = 'front', values = {}, box, onPick, label, sel }) {
  const x = side === 'back' ? 724 : 0, vb = box ? box.replace(/^\S+/, v => +v + x) : `${x + 40} 82 644 1276`, id = side[0];
  return html`<svg viewBox=${vb} role=${label ? 'img' : null} aria-label=${label} aria-hidden=${label ? null : 'true'}>
    ${side === 'front' && html`<defs><clipPath id="dl-i"><path d="M252 290L214 410H300V290Z" /></clipPath><clipPath id="dl-o"><path d="M250 290L212 410H180V290Z" /></clipPath><clipPath id="dr-i"><path d="M477 290L515 410H430V290Z" /></clipPath><clipPath id="dr-o"><path d="M479 290L517 410H550V290Z" /></clipPath></defs>`}
    ${BODY[side].map(([m, d, clip], i) => html`<path key=${id + i} d=${d} clip-path=${clip ? `url(#${clip})` : null} fill=${`var(--map${m ? Math.min(5, Math.round(values[m] || 0)) : 0})`} stroke=${m && sel === m ? 'var(--ink)' : 'none'} stroke-width="5" style=${onPick && m ? 'cursor:pointer' : null} onClick=${onPick && m ? () => onPick(m) : null} />`)}
  </svg>`;
}
export const Bodies = ({ values, h = 210, onPick, sel, label }) => html`<div class="bodies" style=${{ height: h + 'px' }}><${Body} side="front" values=${values} onPick=${onPick} sel=${sel} label=${label} /><${Body} side="back" values=${values} onPick=${onPick} sel=${sel} /></div>`;
export const muscleNames = ex => (ex?.main || []).map(m => MUSCLES[m]).join(', ');
export const exSub = ex => { const m = (ex?.main || []).map((x, i) => (i ? MUSCLES[x].toLowerCase() : MUSCLES[x])).join(', '), e = ex?.eq && ex.eq !== 'cardio' ? EQUIPMENT[ex.eq] : ''; return m ? `${m}${e ? ` (${e.toLowerCase()})` : ''}` : ex?.eq === 'cardio' ? 'Cardio' : e; };

// ---------- Plates ----------
// The styles of all plates and the shine of the metals, once for the whole page. The thematic ones are drawn by moving.js.
const stops = l => l.map(([at, c]) => `<stop offset="${at}" stop-color="${c}"/>`).join('');
const SHINE = Object.entries(METALS).flatMap(([m, [dim, lit, light, mid]]) => [['', '.12', '.05', '.88', '.95', [[0, lit], [0.24, mid], [0.4, light], [0.56, mid], [0.8, dim], [1, mid]]], ['-in', '.88', '.95', '.12', '.05', [[0, lit], [0.3, light], [0.55, mid], [1, dim]]], ['-side', 0, 0, 0, 1, [[0, lit], [0.18, mid], [0.3, light], [0.44, mid], [0.78, dim], [1, lit]]]]
  .map(([part, x1, y1, x2, y2, s]) => `<linearGradient id="pl-${m}${part}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops(s)}</linearGradient>`)).join('');
const PARTS = `<style>${plateCss()}</style><svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>${SHINE}</defs></svg>`;
export const PlateParts = () => html`<div dangerouslySetInnerHTML=${{ __html: PARTS }}></div>`;
const paint = (c, part = '') => (METALS[c] ? `url(#pl-${c}${part})` : 'var(--c)');
const Scene = ({ c, kind, cls, style }) => { const ref = useRef(); useLayoutEffect(() => moving.join(ref.current, c, kind), [c, kind]); return html`<canvas ref=${ref} class=${cls} data-c=${c} aria-hidden="true" style=${style}></canvas>`; };
// A plate seen from the front. Every workout has one of its own.
export const Plate = ({ c = 'steel', s = 44 }) => (moving.moves(c) ? html`<${Scene} key=${s} c=${c} kind="face" cls="plate" style=${{ flex: 'none', display: 'block', width: s + 'px', height: s + 'px' }} />` : html`<svg class="plate" data-c=${c} width=${s} height=${s} viewBox="0 0 44 44" aria-hidden="true" style="flex:none;display:block"><circle cx="22" cy="22" r="20.4" fill=${paint(c)} stroke="var(--ink)" stroke-width="2" /><circle cx="22" cy="22" r="13.4" fill=${METALS[c] ? paint(c, '-in') : 'none'} stroke="var(--on)" stroke-opacity=".5" stroke-width="1.5" />
  <circle cx="22" cy="22" r="6.4" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.8" /><circle cx="22" cy="22" r="2.6" fill="var(--ink)" /></svg>`);
// The same plate from the side, on a bar. Safari can't move a canvas inside a drawing, so there it is a picture.
const apple = /iP(hone|ad|od)|^((?!chrome|android).)*safari/i.test(navigator.userAgent);
export const SidePlate = ({ c, x, y, w, h = 80 }) => (!moving.moves(c) ? html`<rect x=${x} y=${y} width=${w} height=${h} rx="6" fill=${paint(c, '-side')} stroke="var(--ink)" stroke-width="2" /><path d=${`M${x + w * 0.3} ${y + 7}V${y + h - 7}M${x + w * 0.7} ${y + 7}V${y + h - 7}`} stroke="var(--on)" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round" />`
  : apple ? html`<image href=${moving.picture(c, 'side')} x=${x - 1} y=${y - 1} width=${w + 2} height=${h + 2} preserveAspectRatio="none" />` : html`<foreignObject x=${x - 1} y=${y - 1} width=${w + 2} height=${h + 2}><${Scene} key=${w} c=${c} kind="side" style="display:block;width:100%;height:100%" /></foreignObject>`);
// A themed plate also shows in the header of its workout, big and faint
export const Backdrop = ({ c }) => (moving.moves(c) ? html`<${Scene} c=${c} kind="art" cls=${cx('backdrop', whiteOn(c) && 'dim')} />` : null);
// Choosing one: the plate and its name, and a sheet that shows all of them at once
export const PlateBtn = ({ value, onPick }) => html`<button type="button" class="platebtn" aria-label=${`Plate: ${plateName(value)}. Choose another`} onClick=${() => nav.sheet('plates', { value, onPick })}><${Plate} c=${value} s=${46} /><span class="grow"><small>Plate</small><b>${plateName(value)}</b></span><span class="btn mat sm">Change</span></button>`;
export const PlateSheet = ({ value, onPick }) => html`<${Sheet} title="Choose a plate">${GROUPS.map(([title, list]) => html`<section key=${title} class="pgroup"><h3><span class="grow">${title}</span>${list.some(p => p[0] === value) && html`<span class="soft">${plateName(value)}</span>`}</h3><div role="radiogroup" aria-label=${title}>${list.map(([c, name]) => html`<button type="button" role="radio" key=${c} aria-label=${name} aria-checked=${value === c} onClick=${() => nav.back(() => onPick(c))}><${Plate} c=${c} s=${42} /></button>`)}</div></section>`)}<//>`;

export const Shaft = ({ w, sleeveEnd, y }) => html`<g>
  <defs><pattern id="kn" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H5M0 0V5" stroke="var(--ink)" stroke-width="1.1" /></pattern></defs>
  <rect x="-20" y=${y - 5} width="64" height="10" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.8" /><rect x="-20" y=${y - 5} width="50" height="10" fill="url(#kn)" />
  <rect x="50" y=${y - 8} width=${sleeveEnd - 50} height="16" rx="2" fill="var(--mat2)" stroke="var(--ink)" stroke-width="1.8" />
  <rect x="38" y=${y - 15} width="12" height="30" rx="3" fill="var(--steel)" stroke="var(--ink)" stroke-width="1.8" /></g>`;
// The week as a loaded bar: one plate per finished workout, dashed outlines up to your goal.
// What you did this week as plates on a bar, and what your plan still has for you as outlines. Optional workouts are small outlines.
export function WeekBar({ list, goal, open = [], extra = [], slideLast, onPick }) {
  const slots = [...list, ...open.map(x => ({ ...x, kind: 'open' })), ...extra.map(x => ({ ...x, kind: 'extra' }))], n = slots.length, W = 360, H = 104, y = 44, pw = Math.min(44, (W - 74) / Math.max(n, 1) - 5);
  const box = (p, i, h) => html`<rect x=${54 + i * (pw + 5)} y=${y - h / 2} width=${pw} height=${h} rx="6" fill="var(--paper)" stroke=${p.color ? 'var(--edge)' : 'var(--faint)'} stroke-width=${p.color ? 2.2 : 1.6} stroke-dasharray="4 4" />`;
  return html`<svg class="bar" viewBox=${`0 0 ${W} ${H}`} role="img" aria-label=${`${goal ? `${Math.max(0, goal - open.length)} of ${goal} workouts this week` : `${list.length} ${list.length === 1 ? 'workout' : 'workouts'} this week`}${extra.length ? `, ${extra.length} optional` : ''}`}>
    <${Shaft} y=${y} sleeveEnd=${W - 6} />
    ${slots.map((p, i) => { const x = 54 + i * (pw + 5), done = !p.kind; return html`<g key=${i} data-c=${p.color || 'steel'} class=${slideLast && i === list.length - 1 ? 'slide' : done ? null : 'todo'} style=${(done || p.color) && onPick ? 'cursor:pointer' : null} onClick=${(done || p.color) && onPick ? () => onPick(p) : null}>${done ? html`<${SidePlate} c=${p.color || 'steel'} x=${x} y=${y - 40} w=${pw} />` : box(p, i, p.kind === 'extra' ? 46 : 80)}<text x=${x + pw / 2} y="101" class=${done ? '' : 'soft'}>${(p.day || '').slice(0, pw < 26 ? 1 : 3)}</text></g>`; })}
  </svg>`;
}
const PL = { 25: ['red', 76, 25], 20: ['blue', 76, 22], 15: ['yellow', 76, 19], 10: ['green', 76, 16], 5: ['white', 46, 14], 2.5: ['red', 38, 11], 2: ['blue', 36, 10], 1.5: ['yellow', 34, 9], 1.25: ['chrome', 32, 8], 1: ['green', 31, 8], 0.5: ['white', 28, 7] };
// What to put on one side of the bar for a weight.
export function LoadedBar({ plates, h = 84 }) {
  const y = 42; let x = 53;
  return html`<svg class="bar" viewBox="0 0 330 84" style=${{ height: h + 'px' }} aria-hidden="true"><${Shaft} y=${y} sleeveEnd=${322} />${plates.map((p, i) => { const [c, ph, pw] = PL[p] || ['chrome', 40, 12], X = x; x += pw + 2; const fill = c === 'white' ? 'var(--paper)' : c === 'chrome' ? 'var(--steel)' : `var(--${c})`, dark = ['yellow', 'white', 'chrome'].includes(c); return html`<g key=${i + '-' + p}><rect x=${X} y=${y - ph / 2} width=${pw} height=${ph} rx="4" fill=${fill} stroke="var(--ink)" stroke-width="1.8" />${pw >= 14 && html`<text x=${X + pw / 2} y=${y + 5} style=${{ fontSize: '12px', fontWeight: 760, fill: c === 'white' ? 'var(--ink)' : dark ? '#000' : '#fff' }}>${p}</text>`}</g>`; })}</svg>`;
}

// ---------- Sheets ----------
export function Sheet({ title, children, foot, tall, right, onClose = () => nav.leave() }) {
  const ref = useRef(), drag = useRef(null);
  useEffect(() => { const el = ref.current, was = document.activeElement; el.focus({ preventScroll: true }); const k = e => { if (e.key !== 'Escape' || e.defaultPrevented || [...document.querySelectorAll('.sheet')].pop() !== el) return; e.preventDefault(); onClose(); }; document.addEventListener('keydown', k); return () => { document.removeEventListener('keydown', k); was?.focus?.({ preventScroll: true }); }; }, []);
  const down = e => { drag.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId); };
  const move = e => { if (drag.current != null) ref.current.style.transform = `translateY(${Math.max(0, e.clientY - drag.current)}px)`; };
  const up = e => { if (drag.current == null) return; const d = e.clientY - drag.current; drag.current = null; if (d <= 90 || nav.asks()) ref.current.style.transform = ''; if (d > 90) onClose(); };
  return html`<div class="veil" onClick=${onClose}></div><div class=${cx('sheet', tall && 'tall')} role="dialog" aria-modal="true" aria-label=${title} tabindex="-1" ref=${ref} style="outline:none">
    <div class="grab" onPointerDown=${down} onPointerMove=${move} onPointerUp=${up} onPointerCancel=${up}><span class="knurl"></span></div>
    <div class="hd"><h2>${title}</h2>${right}<${IconBtn} n="close" label="Close" onClick=${onClose} /></div>
    <div class="bd">${children}</div>${foot && html`<div class="ft">${foot}</div>`}</div>`;
}
export const Menu = ({ items }) => html`<ul class="menu">${items.filter(Boolean).map(([icon, text, run, bad, sub]) => html`<li key=${text}><button type="button" class=${cx('row', bad && 'bad')} onClick=${run}><${Icon} n=${icon} /><span class="grow">${text}${sub && html`<span class="s" style="font-weight:430">${sub}</span>`}</span></button></li>`)}</ul>`;
// Opens a list of actions. Each action runs after the menu has closed.
export const openMenu = (title, items) => nav.sheet('menu', { title, items: items.filter(Boolean).map(([icon, text, run, bad, sub]) => [icon, text, () => nav.back(run), bad, sub]) });

// ---------- Reordering by the handle, or with the arrow keys while the handle has focus ----------
export function useSort(count, onMove) {
  const box = useRef(), st = useRef(null), [drag, set] = useState(null);
  // Rows shrink while one is dragged and grow back after, so scroll to keep the dragged row under the finger.
  const hold = (el, was) => requestAnimationFrame(() => { if (!el.isConnected) return; window.scrollBy(0, el.getBoundingClientRect().top - was); const left = el.getBoundingClientRect().top - was; if (st.current && Math.abs(left) > 1) { st.current.y += left; set({ i: st.current.i, dy: st.current.at - st.current.y }); } });
  const end = e => { if (!st.current) return; const el = e.currentTarget, was = el.getBoundingClientRect().top; st.current = null; set(null); hold(el, was); };
  const handle = i => ({
    onPointerDown: e => {
      e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId);
      const el = e.currentTarget, was = el.getBoundingClientRect().top;
      st.current = { i, y: e.clientY, at: e.clientY }; set({ i, dy: 0 }); navigator.vibrate?.(8); hold(el, was);
    },
    onPointerMove: e => {
      const s = st.current; if (!s) return;
      s.at = e.clientY;
      const rows = [...box.current.querySelectorAll(':scope > [data-sort]')], me = rows[s.i]; if (!me) return;
      let dy = e.clientY - s.y; const next = rows[s.i + 1], prev = rows[s.i - 1];
      if (next && dy > next.offsetHeight / 2 + 6) { onMove(s.i, s.i + 1); s.y += next.offsetTop - me.offsetTop + next.offsetHeight - me.offsetHeight; s.i++; dy = e.clientY - s.y; }
      else if (prev && dy < -prev.offsetHeight / 2 - 6) { onMove(s.i, s.i - 1); s.y -= me.offsetTop - prev.offsetTop; s.i--; dy = e.clientY - s.y; }
      const by = e.clientY < 90 ? -10 : e.clientY > innerHeight - 110 ? 10 : 0, from = window.scrollY;
      if (by) { window.scrollBy(0, by); s.y -= window.scrollY - from; dy = e.clientY - s.y; }
      set({ i: s.i, dy });
    },
    onPointerUp: end, onPointerCancel: end,
    onKeyDown: e => { const d = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (d && i + d >= 0 && i + d < count) { e.preventDefault(); onMove(i, i + d); requestAnimationFrame(() => box.current?.querySelectorAll('.handle')[i + d]?.focus()); } },
  });
  return { box, drag, handle, style: i => (drag?.i === i ? { transform: `translateY(${drag.dy}px)`, position: 'relative', zIndex: 5 } : null) };
}
export const Handle = ({ label, ...p }) => html`<button type="button" class="handle" aria-label=${label} title="Drag to move" ...${p}><span class="knurl"></span></button>`;
export const moved = (a, from, to) => { a = [...a]; a.splice(to, 0, a.splice(from, 1)[0]); return a; };

// ---------- Time and size ----------
export function useTick(ms, on = true) { const [, set] = useState(0); useEffect(() => { if (!on) return; const t = setInterval(() => set(x => x + 1), ms); return () => clearInterval(t); }, [ms, on]); }
export function useWidth(ref) { const [w, set] = useState(0); useLayoutEffect(() => { const ro = new ResizeObserver(() => ref.current && set(ref.current.clientWidth)); ro.observe(ref.current); set(ref.current.clientWidth); return () => ro.disconnect(); }, []); return w; }

// ---------- Charts ----------
export const nice = (lo, hi, n = 3) => { const span = hi - lo || 1, raw = span / n, mag = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 2.5, 5, 10].map(k => k * mag).find(k => k >= raw), a = Math.floor(lo / step) * step, out = []; for (let v = a; v < hi + step * 0.999; v += step) out.push(+v.toFixed(6)); return out; };
// One line over time. points: { x: ms, y, pr, note }. Drag across it to read values.
export function LineChart({ points, fmt = String, dates, h = 180, label, zero }) {
  const ref = useRef(), w = useWidth(ref), [at, set] = useState(null);
  if (points.length < 2) return html`<div ref=${ref}><p class="empty">${points.length ? 'One session so far. The chart starts with the second.' : 'Nothing logged yet.'}</p></div>`;
  const ys = points.map(p => p.y), pad = (Math.max(...ys) - Math.min(...ys)) * 0.12 || Math.max(...ys) * 0.1 || 1, ticks = nice(zero ? 0 : Math.max(0, Math.min(...ys) - pad), Math.max(...ys) + pad), y0 = ticks[0], y1 = ticks[ticks.length - 1];
  const L = Math.max(...ticks.map(t => fmt(t).length)) * 7.4 + 8, R = 12, T = 18, B = 24, x0 = points[0].x, x1 = points[points.length - 1].x, X = x => L + ((x - x0) / (x1 - x0 || 1)) * (w - L - R), Y = y => T + (1 - (y - y0) / (y1 - y0 || 1)) * (h - T - B);
  const pick = e => { const r = ref.current.getBoundingClientRect(), px = e.clientX - r.left; let best = 0; points.forEach((p, i) => { if (Math.abs(X(p.x) - px) < Math.abs(X(points[best].x) - px)) best = i; }); set(best); };
  const p = at != null ? points[at] : null, end = points[points.length - 1];
  return html`<div class="chart" ref=${ref} onPointerMove=${pick} onPointerDown=${pick} onPointerLeave=${() => set(null)}>
    ${w > 0 && html`<svg height=${h} viewBox=${`0 0 ${w} ${h}`} role="img" aria-label=${label}>
      ${ticks.map(t => html`<g key=${t}><line x1=${L} x2=${w - R} y1=${Y(t)} y2=${Y(t)} stroke="var(--line)" /><text x=${L - 8} y=${Y(t) + 4.5} text-anchor="end">${fmt(t)}</text></g>`)}
      <text x=${L} y=${h - 4}>${dates(x0)}</text><text x=${w - R} y=${h - 4} text-anchor="end">${dates(x1)}</text>
      ${p && html`<line x1=${X(p.x)} x2=${X(p.x)} y1=${T} y2=${h - B} stroke="var(--faint)" />`}
      <path d=${points.map((q, i) => `${i ? 'L' : 'M'}${X(q.x).toFixed(1)} ${Y(q.y).toFixed(1)}`).join('')} fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" />
      ${points.map((q, i) => (q.pr || i === at || q === end) && html`<circle key=${i} cx=${X(q.x)} cy=${Y(q.y)} r=${i === at ? 6 : 4.6} fill=${q.pr ? 'var(--red)' : 'var(--ink)'} stroke="var(--paper)" stroke-width="2" />`)}
      ${!p && html`<text class="val" x=${w - R} y=${Y(end.y) - 11} text-anchor="end">${fmt(end.y)}</text>`}
    </svg>`}
    ${p && html`<div class="tip" style=${{ top: 0, left: Math.min(Math.max(X(p.x), 74), w - 74) + 'px', transform: 'translateX(-50%)' }}><b>${fmt(p.y)}</b>${p.note ? html` ${p.note}` : ''}<br />${dates(p.x)}${p.pr ? ', record' : ''}</div>`}
  </div>`;
}
export function Spark({ ys, w = 84, h = 34 }) {
  if (ys.length < 2) return html`<svg width=${w} height=${h} aria-hidden="true"></svg>`;
  const lo = Math.min(...ys), hi = Math.max(...ys), X = i => 3 + (i / (ys.length - 1)) * (w - 8), Y = y => h - 5 - ((y - lo) / (hi - lo || 1)) * (h - 10);
  return html`<svg width=${w} height=${h} viewBox=${`0 0 ${w} ${h}`} aria-hidden="true" style="flex:none"><path d=${ys.map((y, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(y).toFixed(1)}`).join('')} fill="none" stroke="var(--faint)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" /><circle cx=${X(ys.length - 1)} cy=${Y(ys[ys.length - 1])} r="3.8" fill="var(--ink)" /></svg>`;
}
export const total = sum;
