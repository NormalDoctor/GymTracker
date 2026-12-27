// What food costs: entering prices, and what comes out of them for a food, a recipe, a day, a week and the shopping list.
import { html, useRef, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as F from '../lib/food.js';
import * as P from '../lib/prices.js';
import * as St from '../lib/stats.js';
import * as nav from '../nav.js';
import { Btn, Chip, Icon, Row, Sec, Sheet, Top } from '../ui.js';
import { FoodThumb } from '../food-ui.js';
import { PeriodBars } from '../charts.js';
import { fmtShort, fromYmd, parseNum, plural, trim, ymd } from '../lib/util.js';

const on = () => S.feature('prices'), edit = id => nav.sheet('price', { id }), text = v => (v == null ? '' : trim(v, 2));
const per = f => (f.u === 'pc' ? null : f.u === 'ml' ? 'a litre' : 'a kilo');
const facts = (f, r) => { const pc = P.proteinCost(f); return [per(f) && `${P.money(r.v * 1000)} ${per(f)}`, pc && `${P.money(pc)} for 100 g of protein`].filter(Boolean); };

// ---------- One price ----------
export function PriceSheet({ id }) {
  const f = S.foodById(id), was = P.priceOf(id), start = was ? was.slice(1) : P.usual(f || {}), [v, setV] = useState(was ? text(was[0]) : ''), [q, setQ] = useState(text(start[0])), [u, setU] = useState(start[1]); nav.useAsk([v, q, u]); if (!f) return null;
  const n = parseNum(v), k = parseNum(q), g = k * (u === 'kg' || u === 'l' ? 1000 : F.unitG(f, u)), ok = n > 0 && g > 0, prot = F.nutOf(f, 100).p;
  const live = ok && f.u !== 'pc' ? `That is ${P.money((n / g) * 1000)} ${per(f)}${prot >= 5 ? `, and ${P.money(((n / g) * 1e4) / prot)} for 100 g of protein` : ''}.` : 'What you usually pay. A round number is fine.';
  const save = () => nav.back(() => P.setPrice(id, n, k, u));
  return html`<${Sheet} title=${F.label(f)} foot=${html`<${Btn} cls="full" disabled=${!ok} onClick=${save}>Save<//>`}><form onSubmit=${e => { e.preventDefault(); if (ok) save(); }}>
    <div class="flex" style="gap:12px;align-items:flex-end"><label class="f grow" style="margin-top:0"><span>Price</span><div class="box"><input type="text" id="price-v" inputmode="decimal" enterkeyhint="done" value=${v} placeholder="0.00" onInput=${e => setV(e.target.value)} ref=${el => { if (el && !el.dataset.on) { el.dataset.on = 1; setTimeout(() => { el.focus(); el.select(); }, 250); } }} /><small>${P.sign()}</small></div></label>
      <label class="f" style="margin-top:0;flex:0 0 104px"><span>For</span><input type="text" id="price-q" inputmode="decimal" value=${q} onInput=${e => setQ(e.target.value)} /></label></div>
    <div class="chips wrap" style="margin:10px 0 0;padding:0" role="radiogroup" aria-label="Unit">${P.units(f).map(([x, gr]) => html`<button type="button" class="chip" role="radio" key=${x} aria-checked=${u === x} onClick=${() => setU(x)}>${x}${!['kg', 'l', 'g', 'ml'].includes(x) && f.u !== 'pc' ? ` (${trim(gr, 0)} ${f.u || 'g'})` : ''}</button>`)}</div>
    <p class="small soft" style="margin-top:14px" role="status">${live}</p>${was && html`<button type="button" class="link small gap" onClick=${() => nav.back(() => { P.setPrice(id, 0); nav.toast('Price removed.', ['Undo', () => P.setPrice(id, ...was)]); })}>Remove the price</button>`}</form><//>`;
}
// On the page of a food
export function PriceOfFood({ f }) {
  if (!on()) return null; const was = P.priceOf(f.id), r = P.rate(f.id), other = r && !was && r.from.id !== f.id;
  return html`<${Sec} title="Price" right=${html`<${Btn} kind="mat" cls="sm" onClick=${() => edit(f.id)}>${was ? 'Change' : 'Add a price'}<//>`}>${was ? html`<p><b>${P.money(was[0])}</b> for ${P.forText(f, was[1], was[2])}</p>` : !r && html`<p class="soft small">Not known yet.</p>`}${r && html`<p class="small soft">${other ? 'About ' : ''}${facts(f, r).join(', ')}${other ? html`, from the price of <button type="button" class="link small" onClick=${() => nav.go('food', { id: r.from.id })}>${F.label(r.from)}</button>` : ''}.</p>`}<//>`;
}
// On the page of a recipe
export function PriceOfRecipe({ r }) {
  if (!on() || !r.items?.some(i => i.f)) return null; const c = P.recipeCost(r), n = r.items.filter(i => i.f).length, t = F.recipeInfo(r);
  return html`<${Sec} title="What it costs" right=${html`<${Btn} kind="mat" cls="sm" onClick=${() => nav.go('prices', { r: r.id })}>Prices<//>`}>${c.miss.length === n ? html`<p class="soft small">None of its ingredients has a price yet.</p>` : html`<p><b>${c.miss.length ? 'From ' : ''}${P.money(c.per)}</b> a portion, ${P.money(c.v)} for all ${plural(r.serves || 1, 'portion')}</p><p class="small soft">${c.miss.length ? `${plural(c.miss.length, 'ingredient')} of ${n} ${c.miss.length === 1 ? 'has' : 'have'} no price yet.` : t.per.p >= 5 ? `${P.money((c.per * 100) / t.per.p)} for 100 g of protein.` : ''}</p>`}<//>`;
}
// Under a day of the food log
export function PriceOfDay({ date }) {
  if (!on() || !P.any()) return null; const c = P.dayCost(date); if (!c.v) return null; const miss = c.miss.filter(Boolean).length;
  return html`<section class="sec"><button type="button" class="flex" style="width:100%;min-height:52px" onClick=${() => nav.go('prices', { date })}><${Icon} n="tag" s=${22} /><span class="grow">${date === ymd() ? 'Food today' : 'Food that day'}${miss > 0 && html`<span class="s soft small" style="display:block">${plural(miss, 'food')} without a price</span>`}</span><b class="num">${miss ? 'from ' : ''}${P.money(c.v)}</b></button></section>`;
}

// ---------- All prices ----------
// A list to fill in quickly: type, and "Next" on the keyboard leads to the next one.
function Quick({ f, last }) {
  const [q, u] = P.usual(f), ref = useRef(), save = e => { const v = parseNum(e.target.value); if (v > 0) P.setPrice(f.id, v, q, u); };
  return html`<li class="pricel"><${FoodThumb} f=${f} small /><span class="grow"><b>${F.label(f)}</b><button type="button" class="link small" onClick=${() => edit(f.id)}>for ${P.forText(f, q, u)}</button></span><span class="box"><input ref=${ref} type="text" inputmode="decimal" enterkeyhint=${last ? 'done' : 'next'} aria-label=${`Price of ${F.label(f)} for ${P.forText(f, q, u)}`} placeholder="0.00" onChange=${save} onKeyDown=${e => { if (e.key !== 'Enter') return; e.preventDefault(); const l = [...document.querySelectorAll('.pricel input')], n = l[l.indexOf(ref.current) + 1]; if (n) n.focus(); else ref.current.blur(); }} /><small>${P.sign()}</small></span></li>`;
}
export function Prices({ r: rid, date }) {
  S.useData();
  const r = rid && S.recipe(rid), [more, setMore] = useState(false), first = useRef(null);
  const pool = r ? [...new Set(r.items.filter(i => i.f && !F.isWater(i)).map(i => F.toBuy(i.f, 100)[0]))].map(S.foodById).filter(Boolean) : date ? [...new Set(S.mealsOn(date).filter(e => !e.plan).flatMap(e => (e.f ? [e.f] : (S.recipe(e.r)?.items || []).map(i => i.f))).filter(x => x && !F.isWater({ f: x })).map(x => F.toBuy(x, 100)[0]))].map(S.foodById).filter(Boolean) : P.wanted();
  // What had no price when the page opened stays in the first list, so nothing jumps while you type
  first.current ??= new Set(pool.filter(f => !P.rate(f.id)).map(f => f.id)); const open = pool.filter(f => first.current.has(f.id)), own = Object.keys(S.getKV('prices') || {}).map(S.foodById).filter(Boolean), known = r || date ? pool.filter(f => !first.current.has(f.id)) : own.filter(f => !first.current.has(f.id)), show = more ? open : open.slice(0, 15), left = open.filter(f => !P.rate(f.id)).length;
  return html`<div class="screen"><${Top} title="" /><h1 class="title">${r ? `Prices for ${r.name}` : date ? 'What it cost' : 'Prices'}</h1><p class="lead">What you usually pay. Everything else is worked out from it. <button type="button" class="link" onClick=${() => nav.sheet('currency')}>In ${P.sign()}</button></p>
    ${open.length > 0 && html`<${Sec} title="Without a price" right=${html`<span class="soft small">${left ? plural(left, 'food') : 'All done'}</span>`}><ul>${show.map((f, i) => html`<${Quick} key=${f.id} f=${f} last=${i === show.length - 1} />`)}</ul>${open.length > show.length && html`<button type="button" class="link small gap" onClick=${() => setMore(true)}>Show all ${open.length}</button>`}<//>`}
    ${known.length > 0 && html`<${Sec} title="With a price"><ul>${known.map(f => { const p = P.priceOf(f.id), x = P.rate(f.id); return html`<li key=${f.id}><${Row} onClick=${() => edit(p ? f.id : x.from.id)} left=${html`<${FoodThumb} f=${f} small />`} title=${F.label(f)} sub=${`${p ? `for ${P.forText(f, p[1], p[2])}` : `from ${F.label(x.from)}`}${P.proteinCost(f) != null ? `. Protein: ${P.money(P.proteinCost(f))} for 100 g` : ''}`} right=${html`<span class="amt"><b>${P.money(p ? p[0] : x.v * (f.u === 'pc' ? 1 : 1000))}</b></span>`} /></li>`; })}</ul><//>`}
    ${!pool.length && !own.length && html`<p class="empty pad">Log some meals or add a recipe of your own, and the foods in it show up here. Every food also has its price on its own page.</p>`}</div>`;
}
export function CurrencySheet() {
  return html`<${Sheet} title="Currency"><p class="soft small" style="margin-bottom:10px">Only the sign changes. Prices you have entered stay the same numbers.</p><div class="chips wrap" style="margin:0;padding:0">${Object.entries(P.MONEY).map(([k, [s]]) => html`<${Chip} key=${k} on=${P.currency() === k} onClick=${() => nav.back(() => S.setSetting({ currency: k }))}>${s === k ? k : `${k}, ${s}`}<//>`)}</div><//>`;
}

// ---------- In the statistics ----------
export function PriceStats({ p, list }) {
  const [sel, setSel] = useState(null); if (!on() || !list.length) return null;
  const go = () => nav.go('prices'), days = list.map(x => ({ x, c: P.dayCost(x.d) })), v = days.reduce((a, d) => a + d.c.v, 0);
  if (!v) return html`<${Sec} title="What it cost"><p class="soft small" style="margin-bottom:12px">Enter what you pay for a few foods, and see what a portion, a day and 100 g of protein cost.</p><${Btn} kind="mat" cls="sm" icon="tag" onClick=${go}>Enter prices<//><//>`;
  const eaten = list.flatMap(x => x.list), known = eaten.filter(e => !P.entryCost(e).miss.length).reduce((a, e) => a + (F.entryN(e).kcal || 0), 0), kcal = eaten.reduce((a, e) => a + (F.entryN(e).kcal || 0), 0), share = kcal ? known / kcal : 0, avg = v / list.length, protein = list.reduce((a, x) => a + (x.n.p || 0), 0);
  const by = new Map(); for (const e of eaten) { const k = e.f || e.r || e.name, o = by.get(k) || { e, v: 0 }; o.v += P.entryCost(e).v; by.set(k, o); } const top = [...by.values()].filter(o => o.v > 0).sort((a, b) => b.v - a.v).slice(0, 5);
  const foods = [...new Set(eaten.flatMap(e => (e.f ? [e.f] : (S.recipe(e.r)?.items || []).map(i => i.f))).filter(Boolean))].map(S.foodById).filter(Boolean).map(f => [f, P.proteinCost(f)]).filter(x => x[1] != null).sort((a, b) => a[1] - b[1]).slice(0, 5);
  const weeks = p.kind === 'month' ? p.days.reduce((l, d) => { const w = St.period('week', d).from, o = l.at(-1)?.w === w ? l.at(-1) : (l.push({ w, v: 0 }), l.at(-1)); o.v += P.dayCost(d).v; return l; }, []) : null, bars = p.kind === 'week' ? p.days.map(d => ({ id: d, v: P.dayCost(d).v, label: fromYmd(d).toLocaleDateString('en-GB', { weekday: 'short' }), text: fmtShort(fromYmd(d)) })) : weeks?.map(w => ({ id: w.w, v: w.v, label: fmtShort(fromYmd(w.w)), text: `Week from ${fmtShort(fromYmd(w.w))}` })), picked = bars?.find(b => b.id === sel);
  return html`<${Sec} title="What it cost" right=${html`<button type="button" class="link small" onClick=${go}>Prices</button>`}><p><b style="font-size:26px;font-weight:780;font-stretch:112%">${share < 0.97 ? 'from ' : ''}${P.money(avg)}</b> ${p.kind === 'day' ? '' : 'a day on average'}</p>
    <p class="small soft">${p.kind === 'day' ? '' : `${P.money(v)} in ${plural(list.length, 'day')}. `}${protein > 0 && share >= 0.5 ? `${P.money((v * 100) / protein)} for 100 g of protein. ` : ''}${share < 0.97 ? `Prices cover ${Math.round(share * 100)}% of your calories.` : ''}</p>
    ${bars && html`<${PeriodBars} label="Cost over time" c="ink" goal=${0} unit=${P.sign()} sel=${sel} onPick=${d => setSel(sel === d ? null : d)} list=${bars} /><p class="small soft" style="margin-top:6px" role="status">${picked ? html`<b style="color:var(--ink)">${picked.text}</b>: ${P.money(picked.v)}` : 'Tap a column to read it.'}</p>`}
    ${top.length > 1 && html`<h3 style="margin:20px 0 2px">Cost the most</h3><ul>${top.map(o => html`<li key=${o.e.id} class="flex pricer"><span class="grow">${F.entryName(o.e)}</span><b class="num">${P.money(o.v)}</b></li>`)}</ul>`}
    ${foods.length > 1 && html`<h3 style="margin:20px 0 2px">Cheapest protein</h3><p class="small soft">What 100 g of protein cost from each of them.</p><ul>${foods.map(([f, c]) => html`<li key=${f.id}><button type="button" class="flex pricer" onClick=${() => nav.go('food', { id: f.id })}><span class="grow">${F.label(f)}</span><b class="num">${P.money(c)}</b></button></li>`)}</ul>`}<//>`;
}
// ---------- On the shopping list ----------
export const itemCost = x => (on() && x.f && x.g != null ? P.cost(x.f, x.g) : null);
export function ListCost({ list }) {
  if (!on() || !P.any()) return null; const c = list.map(itemCost), v = c.reduce((a, b) => a + (b || 0), 0), miss = list.filter((x, i) => c[i] == null).length; if (!v) return null;
  return html`<p class="small" style="margin-top:6px"><b>${miss ? 'From ' : 'About '}${P.money(v)}</b>${miss ? html`<span class="soft">, ${plural(miss, 'thing')} without a price</span>` : ''} <button type="button" class="link small" onClick=${() => nav.go('prices')}>Prices</button></p>`;
}
