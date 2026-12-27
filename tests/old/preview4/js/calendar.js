// A calendar for choosing days. Tap a day to pick it. Slide across several, drag the window to move it, or drag its ends to stretch it.
import { html, useEffect, useRef, useState } from './vendor/preact-htm.js';
import * as S from './store.js';
import { Icon, IconBtn } from './ui.js';
import { DOW_LONG, addDays, cx, daysBetween, dow, fmtLong, fmtShort, fromYmd, plural, weekStart, ymd } from './lib/util.js';

export const plus = (d, n) => ymd(addDays(fromYmd(d), n));
export const gap = (a, b) => daysBetween(fromYmd(a), fromYmd(b));
// The days of a window, without the weekdays you left out.
export const datesIn = ({ from, to, skip = [] }) => Array.from({ length: gap(from, to) + 1 }, (_, i) => plus(from, i)).filter(d => !skip.includes(dow(fromYmd(d))));
export const nextDays = n => ({ from: ymd(), to: plus(ymd(), n - 1) });
const near = d => ({ 0: 'Today', 1: 'Tomorrow', '-1': 'Yesterday' }[gap(ymd(), d)]);
export const dayText = d => near(d) || fmtLong(fromYmd(d));
export const spanText = ({ from, to }) => (from === to ? dayText(from) : `${fromYmd(from).toLocaleDateString('en-GB', { weekday: 'short' })} ${fmtShort(fromYmd(from))} to ${fromYmd(to).toLocaleDateString('en-GB', { weekday: 'short' })} ${fmtShort(fromYmd(to))}`);
const month = d => fromYmd(d).toLocaleDateString('en-GB', { month: 'long' }), first = d => d.slice(0, 8) + '01';

// value: { from, to, skip }. rows: how many weeks show before it is opened up. one: a single day only. min: the first day you can pick.
// mark(date) returns how full a day is: { eaten, plan }, as parts of its target.
export function RangeCal({ value, onChange, rows = 2, one, min, mark, label = 'Days', quick, hint }) {
  const { from, to, skip = [] } = value, today = ymd(), [open, setOpen] = useState(null), [start, setStart] = useState(() => ymd(weekStart(fromYmd(from)))), grid = useRef(), st = useRef(null), dragged = useRef(false), focus = useRef(null), [held, setHeld] = useState(null);
  const n = open ? 6 : rows, begin = open ? ymd(weekStart(fromYmd(open))) : start, end = plus(begin, n * 7 - 1), long = from !== to;          // open holds the first of the month that is shown
  const seen = d => d >= begin && d <= end, show = d => { if (seen(d)) return false; if (open) setOpen(first(d)); else setStart(ymd(weekStart(fromYmd(d)))); return true; }, spot = d => grid.current?.querySelector(`[data-d="${d}"]`);
  useEffect(() => { if (!st.current) { if (!seen(from) && !seen(to)) show(from); } }, [from, to]);
  useEffect(() => { if (focus.current) { spot(focus.current)?.focus(); focus.current = null; } }, [begin, n]);
  const put = (a, b, keep) => { if (min) { const by = Math.max(0, gap(a, min)); if (by) { a = min; b = keep ? plus(b, by) : b < min ? min : b; } } if (a !== from || b !== to) { onChange({ ...value, from: a, to: b }); if (st.current) navigator.vibrate?.(5); } };
  const turn = d => { if (open) { const m = fromYmd(open); setOpen(ymd(new Date(m.getFullYear(), m.getMonth() + d, 1))); } else setStart(plus(start, d * 7)); };
  const dayAt = e => { const r = grid.current.getBoundingClientRect(), c = Math.min(6, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * 7))), w = Math.min(n - 1, Math.max(0, Math.floor(((e.clientY - r.top) / r.height) * n))); return plus(begin, w * 7 + c); };
  const down = e => {
    if (one || (e.pointerType === 'mouse' && e.button)) return; dragged.current = false;
    const d = dayAt(e), side = e.target.closest?.('[data-end]')?.dataset.end; st.current = { id: e.pointerId, x: e.clientX, y: e.clientY, d, last: d, from, to, kind: side || (long && d >= from && d <= to ? 'move' : 'new'), on: false };
  };
  const move = e => {
    const s = st.current; if (!s || e.pointerId !== s.id) return;
    if (!s.on) { const dx = Math.abs(e.clientX - s.x), dy = Math.abs(e.clientY - s.y); if (Math.max(dx, dy) < 7) return; if (min && s.kind === 'new' && s.d < min) { st.current = null; return; } s.on = dragged.current = true; grid.current.setPointerCapture?.(s.id); setHeld(s.kind); }
    const d = dayAt(e); if (d === s.last) return; s.last = d;
    if (s.kind === 'move') { const by = gap(s.d, d); put(plus(s.from, by), plus(s.to, by), true); } else { const a = s.kind === 'new' ? s.d : s.kind === 'from' ? s.to : s.from; put(d < a ? d : a, d < a ? a : d); }
  };
  const up = () => { if (st.current?.on) { setHeld(null); if (!S.getKV('slid')) S.setKV('slid', true); if (!open && !(seen(from) && seen(to))) setStart(ymd(weekStart(fromYmd(from)))); } st.current = null; };
  const tap = d => { if (dragged.current) { dragged.current = false; return; } if (!(min && d < min)) put(d, d); };
  const key = (e, d) => { const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]; if (!by) return; e.preventDefault(); const x = plus(d, by); if (min && x < min) return; if (e.shiftKey && !one) { if (d === from && (d !== to || by < 0)) put(x < to ? x : to, x < to ? to : x); else put(x < from ? x : from, x < from ? from : x); } if (show(x)) focus.current = x; else spot(x)?.focus(); };
  const at = open || begin, name = open || month(begin) === month(end) ? `${month(at)} ${at.slice(0, 4)}` : `${month(begin)} and ${month(end)}`, inMonth = d => !open || first(d) === open, tabbable = seen(from) ? from : begin;
  const wk = r => { const a = plus(begin, r * 7), b = plus(a, 6), s = from > a ? from : a, t = to < b ? to : b; return s <= t && (s <= to && t >= from) ? { l: gap(a, s), w: gap(s, t) + 1, a: s === from, b: t === to } : null; };
  const WEEKEND = () => { const s = plus(ymd(weekStart()), 5), d = today > s ? today : s; return { from: d, to: plus(ymd(weekStart()), 6) }; }, picks = quick && !one ? [['Today', { from: today, to: today }], ['3 days', nextDays(3)], ['7 days', nextDays(7)], ['Weekend', WEEKEND()], ['Next week', { from: plus(ymd(weekStart()), 7), to: plus(ymd(weekStart()), 13) }]] : [];
  return html`<div class=${cx('rcal', held && 'held')} role="group" aria-label=${label}>
    <div class="flex rh"><button type="button" class="grow" aria-expanded=${!!open} aria-label=${`${name}. ${open ? 'Show fewer weeks' : 'Show the whole month'}`} onClick=${() => { if (open) { setStart(ymd(weekStart(fromYmd(seen(from) ? from : open)))); setOpen(null); } else setOpen(first(seen(from) ? from : plus(begin, 6))); }}><b>${name}</b><${Icon} n=${open ? 'up' : 'down'} s=${20} /></button><${IconBtn} n="left" label=${open ? 'Previous month' : 'Previous week'} onClick=${() => turn(-1)} /><${IconBtn} n="right" label=${open ? 'Next month' : 'Next week'} onClick=${() => turn(1)} /></div>
    <div class="wds" aria-hidden="true">${'MTWTFSS'.split('').map((x, i) => html`<span key=${i}>${x}</span>`)}</div>
    <div class="rows" ref=${grid} onPointerDown=${down} onPointerMove=${move} onPointerUp=${up} onPointerCancel=${up}>${Array.from({ length: n }, (_, r) => { const w = wk(r); return html`<div class="rw" key=${r}>${w && html`<i class=${cx('rwin', w.a && 'a', w.b && 'b', !long && 'one')} style=${{ left: (w.l / 7) * 100 + '%', width: (w.w / 7) * 100 + '%' }}>${long && w.a && html`<span class="end" data-end="from"></span>`}${long && w.b && html`<span class="end r" data-end="to"></span>`}</i>`}
      ${Array.from({ length: 7 }, (_, c) => { const d = plus(begin, r * 7 + c), D = fromYmd(d), on = d >= from && d <= to && !skip.includes(c), m = mark?.(d), full = m ? Math.min(1, m.eaten + m.plan) : 0; return html`<button type="button" key=${d} data-d=${d} disabled=${min && d < min} tabindex=${d === tabbable ? 0 : -1} aria-pressed=${on} aria-label=${`${fmtLong(D)}${m?.text ? `, ${m.text}` : ''}`} class=${cx(d >= from && d <= to && (long ? 'in' : 'only'), !on && d >= from && d <= to && 'skip', d === today && 'today', !inMonth(d) && 'other', d < today && 'gone')} onClick=${() => tap(d)} onKeyDown=${e => key(e, d)}><span class="n">${D.getDate()}${D.getDate() === 1 && html`<small> ${D.toLocaleDateString('en-GB', { month: 'short' })}</small>`}</span>${mark && html`<span class="m">${full > 0 && html`<i style=${{ width: full * 100 + '%' }}><i style=${{ width: (m.eaten / (m.eaten + m.plan)) * 100 + '%' }}></i></i>`}</span>`}</button>`; })}</div>`; })}</div>
    ${picks.length > 0 && html`<div class="chips" role="group" aria-label="Quick choices">${picks.map(([t, v]) => html`<button type="button" class="chip" key=${t} aria-pressed=${v.from === from && v.to === to} onClick=${() => { onChange({ ...value, ...v }); show(v.from); }}>${t}</button>`)}</div>`}
    ${!one && html`<p class="small soft rtext" role="status">${spanText(value)}${long ? `, ${plural(datesIn(value).length, 'day')}` : ''}${hint ? '. ' + hint : ''}</p>`}</div>`;
}
// Which weekdays of the window count, for "every Monday, Wednesday and Friday".
export function Weekdays({ value, onChange }) {
  const { skip = [] } = value, here = new Set(datesIn({ ...value, skip: [] }).map(d => dow(fromYmd(d)))); if (gap(value.from, value.to) < 4) return null;
  return html`<div class="wdays" role="group" aria-label="Weekdays">${DOW_LONG.map((n, i) => html`<button type="button" key=${i} aria-label=${n} aria-pressed=${here.has(i) && !skip.includes(i)} disabled=${!here.has(i)} onClick=${() => { const s = skip.includes(i) ? skip.filter(x => x !== i) : [...skip, i]; if ([...here].some(x => !s.includes(x))) onChange({ ...value, skip: s }); }}>${n[0]}</button>`)}</div>`;
}
