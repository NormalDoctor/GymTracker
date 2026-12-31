// Parts shared by the food screens: the loaded bar of a day, macro columns, food pictures, amounts.
import { html, useEffect, useRef, useState } from './vendor/preact-htm.js';
import * as S from './store.js';
import * as F from './lib/food.js';
import { Icon, Photo, Plate, Shaft, Stepper } from './ui.js';
import { NUTRIENTS } from './data/nutrients.js';
import { big, cx, fromYmd, trim, ymd } from './lib/util.js';

export const PART = [['p', 'Protein', 'red'], ['c', 'Carbs', 'blue'], ['f', 'Fat', 'yellow'], ['fib', 'Fibre', 'green'], ['alc', 'Alcohol', 'black']];

// The day as a loaded bar. The sleeve is your target, a full plate is 100 kcal, and the colours say where the energy came from.
export function EnergyBar({ n, target, planned, h = 92, plain }) {
  const X0 = plain ? 2 : 54, X1 = 354, y = 44, eaten = n.kcal || 0, plan = planned?.kcal || 0, max = Math.max(target || 0, eaten + plan, target ? 1 : plain ? 100 : 2000), k = (X1 - X0) / max, parts = F.energyParts(n), blocks = []; let x = X0;
  for (const [id, , c] of PART) { const w = parts[id] * k; if (w > 0.8) { blocks.push({ x, w, c, id }); x += w; } }
  const edges = (b, step = 100 * k) => { const out = []; if (step < 5) return out; for (let e = b.x + step; e < b.x + b.w - 2.5; e += step) out.push(e); return out; };
  const text = `${big(eaten)}${target ? ` of ${big(target)}` : ''} kcal. ${PART.filter(p => parts[p[0]] > 1).map(p => `${p[1]} ${big(parts[p[0]])} kcal`).join(', ')}${plan ? `. ${big(plan)} kcal planned` : ''}`;
  return html`<svg class="bar" viewBox="0 0 360 ${h}" role="img" aria-label=${text}>
    ${!plain && html`<${Shaft} y=${y} sleeveEnd=${X1 + 4} />`}
    ${plan > 0 && html`<g fill="var(--paper)" stroke="var(--faint)" stroke-width="1.6" stroke-dasharray="4 4"><rect x=${x + 1} y=${y - 36} width=${Math.max(3, plan * k - 2)} height="72" rx="6" /></g>`}
    ${blocks.map((b, i) => { const s = b.id === 'fib' || b.id === 'alc' ? 26 : 40; return html`<g key=${b.id} data-c=${b.c}><rect x=${b.x + 0.7} y=${y - s} width=${Math.max(1.6, b.w - 1.4)} height=${s * 2} rx=${Math.min(6, b.w / 2.4)} fill="var(--c)" stroke="var(--ink)" stroke-width=${b.w < 5 ? 1 : 1.8} />${edges(b).map((e, j) => html`<path key=${j} d=${`M${e.toFixed(1)} ${y - s + 1}V${y + s - 1}`} stroke="var(--ink)" stroke-width="1.5" />`)}</g>`; })}
    ${target > 0 && eaten + plan > target * 1.005 && html`<path d=${`M${X0 + target * k} ${y - 46}V${y + 46}`} stroke="var(--ink)" stroke-width="2.4" /><circle cx=${X0 + target * k} cy=${y - 44} r="4" fill="var(--ink)" />`}
  </svg>`;
}
// A slim version for lists: only the coloured part, as long as its share of the target.
export function MiniBar({ n, target, faint }) {
  const parts = F.energyParts(n), all = Math.max(target || 0, n.kcal || 0, 1);
  return html`<span class=${cx('mini', faint && 'faint')} aria-hidden="true">${PART.map(([id, , c]) => parts[id] > 0 && html`<i key=${id} data-c=${c} style=${{ width: (parts[id] / all) * 100 + '%' }}></i>`)}</span>`;
}

export function Macros({ n, t, date, onPick }) {
  return html`<div class="macros">${PART.slice(0, 4).map(([k, name, c]) => { const goal = t?.[k], v = n[k] || 0; return html`<button type="button" key=${k} data-c=${c} onClick=${() => onPick(k)}><span class="t">${name}</span><b>${big(v)}${!goal && html`<small> g</small>`}</b>${goal > 0 && html`<span class="of">of ${big(goal)} g</span><span class="track"><i style=${{ width: Math.min(100, (v / goal) * 100) + '%' }}></i></span>`}</button>`; })}</div>`;
}

// ---------- Pictures ----------
const Strip = ({ n }) => { const p = F.energyParts(n), all = p.p + p.c + p.f + p.alc; return all > 0 ? html`<span class="strip">${[['p', 'red'], ['c', 'blue'], ['f', 'yellow'], ['alc', 'black']].map(([k, c]) => p[k] / all > 0.02 && html`<i key=${k} data-c=${c} style=${{ flex: p[k] / all }}></i>`)}</span>` : null; };
// Two or three letters that stand for a brand: LAY, RB for Red Bull.
export const brandMark = b => { const w = b.replace(/['’.]/g, '').split(/[\s-]+/).filter(x => x.length > 1); return w.length > 1 ? w.slice(0, 2).map(x => x[0]).join('').toUpperCase() : (w[0] || b).slice(0, 3); };
// An icon over a strip that shows how the calories split into protein (red), carbs (blue) and fat (yellow). Brand products show their brand instead of the icon.
export function FoodThumb({ f, small }) {
  const cls = cx('fthumb', small && 'sm');
  if (f?.photos?.length) return html`<span class=${cls}><${Photo} id=${f.photos[0]} /></span>`;
  if (f?.serves) return html`<span class=${cx(cls, 'plate')}><${Plate} c=${f.color || 'steel'} s=${small ? 40 : 48} /></span>`;
  if (f?.brand) return html`<span class=${cx(cls, 'brandt')}><b>${brandMark(f.brand)}</b>${f.n && html`<${Strip} n=${f.n} />`}</span>`;
  return html`<span class=${cls}><${Icon} n=${f ? F.iconOf(f) : 'bolt'} />${f?.n && html`<${Strip} n=${f.n} />`}</span>`;
}

// ---------- Amounts ----------
export const stepOf = (u, q) => (['g', 'ml'].includes(u) ? (q < 20 ? 1 : q < 100 ? 5 : q < 500 ? 10 : 50) : u === 'portion' || q < 3 ? 0.5 : 1);
// By weight, by portion, or by what is in it: "g protein" and "kcal" work out how much that is.
const BY = [['kcal', 'kcal'], ['p', 'g protein']];
export function AmountPick({ f, q, u, onChange, id = 'amount', auto }) {
  const us = F.units(f), box = useRef(), [by, setBy] = useState(null), [val, setVal] = useState(0), one = F.nutOf(f, f.u === 'pc' ? 1 : 100), ways = BY.filter(([k]) => one[k] >= (k === 'p' ? 0.5 : 5)), way = ways.find(x => x[0] === by), por = way && !f.recipe && f.u !== 'pc' && f.por?.[0], n = por && ['g', 'ml'].includes(u) && F.toG(f, q, u) / por[1];
  useEffect(() => { if (auto) setTimeout(() => box.current?.querySelector('input')?.focus({ preventScroll: true }), 260); }, []);
  // Changing the unit keeps the weight when that gives a sensible number, and starts at one otherwise.
  const pick = v => { setBy(null); if (v === u) return; const g = F.toG(f, q, u), n = g / F.unitG(f, v); onChange(['g', 'ml'].includes(v) ? Math.round(g) || 100 : Math.abs(n - Math.round(n * 2) / 2) < 0.02 && n >= 0.5 ? Math.round(n * 2) / 2 : 1, v); };
  const start = k => { setBy(k); setVal(Math.round(F.nutOf(f, F.toG(f, q, u))[k] || 0)); setTimeout(() => box.current?.querySelector('input')?.focus({ preventScroll: true }), 30); }, fill = v => { setVal(v); const a = F.amountFor(f, by, v); onChange(a.q, a.u); };
  return html`<div ref=${box}>${way ? html`<${Stepper} key=${by} cls="big" label=${`Amount by ${by === 'p' ? 'protein' : 'calories'}`} id=${id} value=${val} min=${0} max=${20000} step=${by === 'p' ? 5 : val < 200 ? 10 : 50} decimal live unit=${way[1]} onChange=${fill} /><p class="soft small" style="margin-top:8px" role="status">That is ${F.amountLong(f, q, u)}${n >= 0.3 ? `, about ${F.amount(n < 1 ? +n.toFixed(1) : Math.round(n * 2) / 2, por[0])}` : ''}.</p>` : html`<${Stepper} key="g" cls="big" label="Amount" id=${id} value=${q} min=${0} max=${20000} step=${stepOf(u, q)} decimal live unit=${F.unitName(u, q)} onChange=${v => onChange(v, u)} />`}
    ${us.length + ways.length > 1 && html`<div class="chips wrap" style="margin-top:12px;padding:0;margin-inline:0" role="radiogroup" aria-label="Unit">${us.map(([n, g]) => html`<button type="button" class="chip" role="radio" key=${n} aria-checked=${!way && n === u} onClick=${() => pick(n)}>${n}${g !== 1 && html`<small>${trim(g, g < 10 ? 1 : 0)} ${f.u === 'ml' ? 'ml' : 'g'}</small>`}</button>`)}${ways.map(([k, t]) => html`<button type="button" class="chip" role="radio" key=${'by ' + k} aria-checked=${by === k} onClick=${() => start(k)}>${t}</button>`)}</div>`}</div>`;
}
// How much of the calories is protein: a red mark with a number for lists, and a sentence where there is room.
export const Share = ({ n }) => { const v = F.share(n); return v == null ? null : html` <span class="pshare" role="img" aria-label=${`${v}% of the calories are protein`}><i></i>${v}%</span>`; };
export function ShareLine({ n, goal }) { const v = F.share(n), g = goal?.set ? F.share(goal) : null; return v == null ? null : html`<p class="pline small soft"><i></i><span><b>${v}%</b> of the calories are protein${g == null ? '.' : html`. Your targets make <b>${g}%</b>.`}</span></p>`; }
// Calories and macros of an amount, in one line of figures.
export const Facts4 = ({ n }) => html`<dl class="facts4"><div><dt>kcal</dt><dd>${big(n.kcal || 0)}</dd></div>${PART.slice(0, 4).map(([k, name, c]) => html`<div key=${k}><dt><i data-c=${c}></i>${name}</dt><dd>${F.fmtN(k, n[k])}<small> g</small></dd></div>`)}</dl><${ShareLine} n=${n} />`;

// ---------- One nutrient as a row with a bar ----------
export function NutrientBar({ k, v, g }) {
  if (!g) return null;
  const x = NUTRIENTS[k], r = v / g.v, over = (g.limit && r > 1) || (x.max && v > x.max);
  return html`<span class=${cx('nbar', g.limit && 'lim', over && 'over')} data-c=${x.c || null}><i style=${{ width: Math.min(100, r * 100) + '%' }}></i></span>`;
}
export const pctText = (v, g) => (g ? `${Math.round((v / g.v) * 100)}%` : '');

// ---------- The week: seven days, each with a small column ----------
// The column is what was eaten, or whatever "of" says about a day: { say, col }.
const eaten = d => { const t = F.dayTotals(d), max = Math.max(F.targets(d).kcal || 2200, t.n.kcal, 1), p = F.energyParts(t.n); return { say: `${big(t.n.kcal)} kcal`, col: html`${PART.slice(0, 3).map(([k, , c]) => p[k] > 0 && html`<i key=${k} data-c=${c} style=${{ height: (p[k] / max) * 100 + '%' }}></i>`)}${t.planned.kcal > 0 && html`<i class="pl" style=${{ height: Math.min(100, (t.planned.kcal / max) * 100) + '%' }}></i>`}` }; };
export function WeekStrip({ date, onPick, of = eaten }) {
  const today = ymd();
  return html`<div class="week" role="group" aria-label="Days of this week">${F.weekDates(date).map(d => { const D = fromYmd(d), { say, col } = of(d);
    return html`<button type="button" key=${d} aria-pressed=${d === date} aria-label=${`${D.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}, ${say}`} class=${cx(d === today && 'today')} onClick=${() => onPick(d)}><span class="wd">${'MTWTFSS'[(D.getDay() + 6) % 7]}</span><span class="col">${col}</span><span class="dn">${D.getDate()}</span></button>`; })}</div>`;
}
export { useState };
