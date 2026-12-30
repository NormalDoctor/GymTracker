// The charts of the Progress tab. Energy is drawn as loaded columns, in the colours of the plates: red protein, blue carbs, yellow fat,
// green fibre, black alcohol. A dashed line is always a target. Every column and cell can be tapped, and says what it holds.
import { html, useRef, useState } from './vendor/preact-htm.js';
import * as F from './lib/food.js';
import { PART } from './food-ui.js';
import { nice, useWidth } from './ui.js';
import { big, cx, fmtLong, fromYmd, trim, ymd } from './lib/util.js';

const Load = ({ parts }) => PART.map(([k, , c]) => parts[k] > 4 && html`<i key=${k} data-c=${c} style=${{ flexGrow: parts[k] }}></i>`);
const said = x => (x.kcal || x.planned ? [x.kcal > 0 && `${big(x.kcal)} kcal`, x.planned > 0 && `${big(x.planned)} kcal planned`, x.goal > 0 && `target ${big(x.goal)}`].filter(Boolean).join(', ') : 'nothing logged');

// A week: one loaded column per day, its calories on top, its own target as a dashed line across.
// days: { d, label, sub, kcal, parts, planned, goal, skip }
export function DayColumns({ days, sel, onPick, h = 188 }) {
  const top = Math.max(1, ...days.map(x => Math.max((x.kcal || 0) + (x.planned || 0), x.goal || 0))) * 1.02, today = ymd();
  return html`<div class="cols" role="group" aria-label="Calories per day" style=${{ '--h': h + 'px' }}>${days.map(x => html`<button type="button" key=${x.d} class=${cx('cl', x.d === today && 'today', x.skip && 'skip', sel && sel !== x.d && 'dim')} aria-pressed=${sel === x.d} aria-label=${`${fmtLong(fromYmd(x.d))}: ${said(x)}`} onClick=${() => onPick(x.d)}>
    <span class="plot">${x.goal > 0 && html`<em style=${{ bottom: (x.goal / top) * 100 + '%' }}></em>`}<span class="v">${x.kcal > 0 ? big(x.kcal) : ''}</span>${x.planned > 0 && html`<span class="pl" style=${{ height: (x.planned / top) * 100 + '%' }}></span>`}${x.kcal > 0 && html`<span class="ld" style=${{ height: Math.max(2, (x.kcal / top) * 100) + '%' }}><${Load} parts=${x.parts} /></span>`}</span>
    <span class="xl1">${x.label}</span><span class="xl2">${x.sub}</span></button>`)}</div>`;
}
// A month as a page of the log: a small loaded column per day, the average of each week at the end of its row, and of each weekday below.
export function MonthGrid({ p, at, weekAvg, dayAvg, all, sel, onPick }) {
  const lead = (fromYmd(p.from).getDay() + 6) % 7, cells = [...Array(lead).fill(null), ...p.days], rows = []; for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7)); rows[rows.length - 1].push(...Array(7 - rows[rows.length - 1].length).fill(null));
  const x = p.days.map(at), top = Math.max(1, ...x.map(y => Math.max((y.kcal || 0) + (y.planned || 0), (y.goal || 0) * 1.12))), today = ymd(), Avg = ({ a, cls }) => html`<span class=${cx('av', cls)}>${a?.count ? html`<b>${big(a.n.kcal)}</b><small>${Math.round(a.n.p)} g</small>` : ''}</span>`;
  return html`<div class="mgrid" role="group" aria-label="Calories per day of the month"><div class="mr mhd" aria-hidden="true">${'MTWTFSS'.split('').map((t, i) => html`<span key=${i}>${t}</span>`)}<span class="av">Average</span></div>
    ${rows.map((r, i) => html`<div class="mr" key=${i}>${r.map((d, j) => { if (!d) return html`<span key=${j}></span>`; const y = at(d); return html`<button type="button" key=${j} class=${cx('mc', d === today && 'today', y.skip && 'skip', sel && sel !== d && 'dim')} aria-pressed=${sel === d} aria-label=${`${fmtLong(fromYmd(d))}: ${said(y)}`} onClick=${() => onPick(d)}><span class="plot">${y.goal > 0 && html`<em style=${{ bottom: (y.goal / top) * 100 + '%' }}></em>`}${y.planned > 0 && html`<span class="pl" style=${{ height: (y.planned / top) * 100 + '%' }}></span>`}${y.kcal > 0 && html`<span class="ld" style=${{ height: Math.max(4, (y.kcal / top) * 100) + '%' }}><${Load} parts=${y.parts} /></span>`}</span><span class="dn">${fromYmd(d).getDate()}</span></button>`; })}<${Avg} a=${weekAvg(r.filter(Boolean))} /></div>`)}
    <div class="mr mft">${Array.from({ length: 7 }, (_, i) => html`<${Avg} key=${i} a=${dayAvg[i]} />`)}<${Avg} a=${all} cls="tot" /></div></div>`;
}
// A day: one loaded bar per meal.
export function MealBars({ meals, dose }) {
  const top = Math.max(1, ...meals.map(m => m.n.kcal));
  return html`<ul class="mbars">${meals.map(m => { const e = F.energyParts(m.n); return html`<li key=${m.id}><span class="flex"><b class="grow">${m.name}${m.note && html`<small> ${m.note}</small>`}</b><span class="num">${big(m.n.kcal)}<small> kcal</small></span></span><span class="hb" style=${{ width: Math.max(3, (m.n.kcal / top) * 100) + '%' }}><${Load} parts=${e} /></span><span class="small soft">${Math.round(m.n.p)} g protein${dose && m.n.p >= dose * 0.9 ? ', a full dose' : ''}</span></li>`; })}</ul>`;
}
// One nutrient over a period: the bar is the average, each ring is a day, the line is the target.
export function DotStrip({ c, avg, days, goal, unit = 'g', label }) {
  const top = Math.max(goal * 1.45, avg * 1.1, ...days.map(d => d.v)) || 1, at = v => Math.min(100, (v / top) * 100) + '%', dot = v => Math.min(98.6, Math.max(1.4, (v / top) * 100)) + '%';
  return html`<span class="dots2" data-c=${c} role="img" aria-label=${`${label}: ${trim(avg, 0)} ${unit} on average${goal ? `, target ${trim(goal, 0)} ${unit}` : ''}. Days: ${days.map(d => trim(d.v, 0)).join(', ')}`}><i style=${{ width: at(avg) }}></i>${goal > 0 && html`<em style=${{ left: at(goal) }}></em>`}${days.length > 1 && days.map((d, i) => html`<u key=${i} style=${{ left: dot(d.v) }}></u>`)}</span>`;
}
// Vitamins and minerals against their goals. Rows are nutrients, columns are days or weeks, darker means closer to the goal.
export const heat = v => (v == null ? 'none' : v >= 1 ? 'h4' : v >= 0.75 ? 'h3' : v >= 0.5 ? 'h2' : v >= 0.25 ? 'h1' : 'h0');
export function Matrix({ rows, cols, corner = '', onPick }) {
  return html`<div class="matrix" style=${{ '--n': cols.length }}><div class="mx mxh" aria-hidden="true"><span>${corner}</span>${cols.map((c, i) => html`<span key=${i}>${c}</span>`)}<span>Average</span></div>
    ${rows.map(r => html`<button type="button" class="mx" key=${r.k} aria-label=${`${r.name}: ${Math.round(r.avg * 100)}% of the goal on average`} onClick=${() => onPick(r.k)}><span class="nm">${r.name}</span>${r.cells.map((v, i) => html`<i key=${i} class=${heat(v)}></i>`)}<b>${Math.round(r.avg * 100)}%${r.miss ? '+' : ''}</b></button>`)}
    <div class="mxk" aria-hidden="true"><span>0%</span>${['h0', 'h1', 'h2', 'h3', 'h4'].map(x => html`<i key=${x} class=${x}></i>`)}<span>100% of the goal, or more</span></div></div>`;
}
// The same figure over many periods. The open one stands out, a tap opens another.
export function PeriodBars({ list, c, goal, unit, sel, onPick, label }) {
  const top = Math.max(1, goal * 1.06, ...list.map(x => x.v)) * 1.05, n = list.length, step = n > 9 ? 3 : n > 6 ? 2 : 1;
  return html`<div class=${sel == null ? 'pbars all' : 'pbars'} role="group" aria-label=${label} data-c=${c}>${goal > 0 && html`<em style=${{ bottom: `calc(24px + (100% - 24px) * ${goal / top})` }}><span>Target ${big(goal)}${unit === '%' ? '%' : ''}</span></em>`}${list.map((x, i) => html`<button type="button" key=${x.id} aria-pressed=${x.id === sel} aria-label=${`${x.text}: ${x.v ? `${big(x.v)} ${unit}` : 'nothing logged'}`} disabled=${!x.v && x.id !== sel} onClick=${() => onPick(x.id)}><span class="plot"><i style=${{ height: (x.v / top) * 100 + '%' }}></i></span><span class="xl1">${(n - 1 - i) % step === 0 || x.id === sel ? x.label : ''}</span></button>`)}</div>`;
}

// ---------- Body weight ----------
// Dots are weigh-ins, the line is the trend. Drag across to read a day. Values are in your unit already.
// points: { x (day number), y, t, d }
export function WeightChart({ points, goal, h = 230, fmt, dates, pick, onPick }) {
  const box = useRef(), w = useWidth(box); if (!points.length) return null;
  const ys = points.flatMap(p => [p.y, p.t]), lo = Math.min(...ys), hi = Math.max(...ys), span = Math.max(hi - lo, 1), near = goal && goal > lo - span * 0.8 && goal < hi + span * 0.8, y0 = (near ? Math.min(lo, goal) : lo) - span * 0.14, y1 = (near ? Math.max(hi, goal) : hi) + span * 0.14, ticks = nice(y0, y1, 4).filter(t => t >= y0 && t <= y1);
  const L = Math.max(...ticks.map(t => fmt(t).length)) * 7.6 + 8, R = 12, T = 12, B = 26, x0 = points[0].x, x1 = Math.max(points[points.length - 1].x, x0 + 6), X = x => L + ((x - x0) / (x1 - x0)) * (w - L - R), Y = y => T + (1 - (y - y0) / (y1 - y0 || 1)) * (h - T - B), r = points.length > 120 ? 2.2 : points.length > 60 ? 3 : 4.2;
  const at = e => { const q = box.current.getBoundingClientRect(), px = e.clientX - q.left; let b = 0; points.forEach((p, i) => { if (Math.abs(X(p.x) - px) < Math.abs(X(points[b].x) - px)) b = i; }); onPick(points[b].d); }, sel = points.find(p => p.d === pick), step = d => { const i = points.findIndex(p => p.d === pick), p = points[Math.min(points.length - 1, Math.max(0, (i < 0 ? points.length - 1 : i) + d))]; onPick(p.d); };
  const n = Math.min(4, Math.max(2, Math.floor((w - L) / 92))), marks = Array.from({ length: n }, (_, i) => x0 + ((x1 - x0) * i) / (n - 1));
  return html`<div class="chart" ref=${box} tabindex="0" role="application" aria-label="Weight over time. Use the left and right arrow keys to read each weigh-in." onKeyDown=${e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); step(d); } }} onPointerDown=${at} onPointerMove=${e => (e.buttons || e.pointerType === 'mouse') && at(e)}>
    ${w > 0 && html`<svg height=${h} viewBox=${`0 0 ${w} ${h}`} aria-hidden="true">
      ${ticks.map(t => html`<g key=${t}><line x1=${L} x2=${w - R} y1=${Y(t)} y2=${Y(t)} stroke="var(--line)" /><text x=${L - 8} y=${Y(t) + 4.5} text-anchor="end">${fmt(t)}</text></g>`)}
      ${marks.map((x, i) => html`<text key=${i} x=${X(x)} y=${h - 5} text-anchor=${i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}>${dates(x)}</text>`)}
      ${near && html`<line x1=${L} x2=${w - R} y1=${Y(goal)} y2=${Y(goal)} stroke="var(--soft)" stroke-width="1.6" stroke-dasharray="6 4" /><text class="val" x=${w - R} y=${Y(goal) + (goal > (lo + hi) / 2 ? -6 : 16)} text-anchor="end">Goal ${fmt(goal)}</text>`}
      ${sel && html`<line x1=${X(sel.x)} x2=${X(sel.x)} y1=${T} y2=${h - B} stroke="var(--faint)" />`}
      ${points.length > 400 ? html`<path d=${points.map(p => `M${X(p.x).toFixed(1)} ${Y(p.y).toFixed(1)}h0`).join('')} stroke="var(--steel)" stroke-width="3.4" stroke-linecap="round" />` : points.map(p => html`<circle key=${p.d} cx=${X(p.x)} cy=${Y(p.y)} r=${r} fill="var(--steel)" stroke="var(--paper)" stroke-width=${r > 3 ? 1.2 : 0.6} />`)}
      ${points.length > 2 && html`<path d=${points.map((p, i) => `${i ? 'L' : 'M'}${X(p.x).toFixed(1)} ${Y(p.t).toFixed(1)}`).join('')} fill="none" stroke="var(--ink)" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round" />`}
      ${sel ? html`<circle cx=${X(sel.x)} cy=${Y(sel.y)} r="6.5" fill="var(--ink)" stroke="var(--paper)" stroke-width="2.4" />` : html`<circle cx=${X(points[points.length - 1].x)} cy=${Y(points[points.length - 1].t)} r="5" fill="var(--ink)" stroke="var(--paper)" stroke-width="2.2" />`}
    </svg>`}</div>`;
}
// Weeks side by side: the box runs from the lowest to the highest weigh-in, the dot is the average, the line across is the median.
export function WeekRanges({ weeks, h = 190, fmt, sel, onPick }) {
  const box = useRef(), w = useWidth(box), lo = Math.min(...weeks.map(x => x.min)), hi = Math.max(...weeks.map(x => x.max)), pad = Math.max((hi - lo) * 0.08, 0.2), y0 = lo - pad * 1.6, y1 = hi + pad * 1.6, ticks = nice(y0, y1, 3).filter(t => t >= y0 && t <= y1), n = weeks.length, L = Math.max(...ticks.map(t => fmt(t).length)) * 7.6 + 8, T = 10, B = 26, slot = (w - L - 4) / n, X = i => L + slot * (i + 0.5), Y = y => T + (1 - (y - y0) / (y1 - y0 || 1)) * (h - T - B), bw = Math.min(26, slot * 0.62), step = Math.max(1, Math.ceil(64 / Math.max(slot, 1)));
  return html`<div class="chart" ref=${box} role="group" aria-label="Weight per week">${w > 0 && html`<svg height=${h} viewBox=${`0 0 ${w} ${h}`} aria-hidden="true">
    ${ticks.map(t => html`<g key=${t}><line x1=${L} x2=${w} y1=${Y(t)} y2=${Y(t)} stroke="var(--line)" /><text x=${L - 8} y=${Y(t) + 4.5} text-anchor="end">${fmt(t)}</text></g>`)}
    <path d=${weeks.map((x, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(x.avg).toFixed(1)}`).join('')} fill="none" stroke="var(--faint)" stroke-width="1.4" />
    ${weeks.map((x, i) => { const on = sel === x.from, a = Y(x.max) - 3, b = Y(x.min) + 3; return html`<g key=${x.from} opacity=${sel && !on ? 0.45 : 1}><rect x=${X(i) - bw / 2} y=${a} width=${bw} height=${Math.max(6, b - a)} rx=${Math.min(6, bw / 3)} fill=${on ? 'var(--mat2)' : 'var(--mat)'} stroke="var(--ink)" stroke-width=${on ? 2.4 : 1.5} /><line x1=${X(i) - bw / 2} x2=${X(i) + bw / 2} y1=${Y(x.median)} y2=${Y(x.median)} stroke="var(--ink)" stroke-width="2.2" /><circle cx=${X(i)} cy=${Y(x.avg)} r=${Math.min(4.6, bw / 3)} fill="var(--red)" stroke="var(--paper)" stroke-width="1.6" /></g>${(n - 1 - i) % step === 0 && html`<text x=${X(i)} y=${h - 6} text-anchor=${i === n - 1 && slot < 40 ? 'end' : 'middle'}>${x.label}</text>`}`; })}</svg>
    <div class="hits" style=${{ left: L + 'px' }}>${weeks.map(x => html`<button type="button" key=${x.from} aria-pressed=${sel === x.from} aria-label=${x.text} onClick=${() => onPick(sel === x.from ? null : x.from)}></button>`)}</div>`}</div>`;
}
export { useState };
