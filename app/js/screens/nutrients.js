// The detail behind a day: where the energy came from, protein per meal, and every vitamin and mineral. Each one has its own page.
import { html, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as F from '../lib/food.js';
import * as nav from '../nav.js';
import { Btn, Icon, IconBtn, Row, Sec, Sheet, Stepper, Top } from '../ui.js';
import { EnergyBar, FoodThumb, NutrientBar, PART, pctText } from '../food-ui.js';
import { GROUP, NUTRIENTS, NUTRIENT_LIST } from '../data/nutrients.js';
import { addDays, big, cx, fmtLong, fromYmd, plural, trim, ymd } from '../lib/util.js';
import { dayTitle } from './food.js';

const what = date => dayTitle(date) || fmtLong(fromYmd(date));
// One line per nutrient. "At least" is honest when some foods have no figure for it.
function NRow({ k, t, date }) {
  const x = NUTRIENTS[k], v = t.n[k], g = F.goal(k, date), miss = t.miss[k]?.length;
  return html`<li><button type="button" class="nrow big" onClick=${() => nav.go('nutrient', { k, date })}><span class="grow"><span class="flex" style="gap:8px;align-items:baseline"><span class="grow">${x.name}</span><b>${miss ? 'at least ' : ''}${F.withUnit(k, v)}</b></span>${g ? html`<${NutrientBar} k=${k} v=${v} g=${g} />` : ''}${g && html`<span class="s">${g.limit ? (v > g.v ? `${F.withUnit(k, v - g.v)} over the ${F.withUnit(k, g.v)} limit` : `limit ${F.withUnit(k, g.v)}`) : `${pctText(v, g)} of ${F.withUnit(k, g.v)}`}</span>`}</span><${Icon} n="right" s=${18} /></button></li>`;
}

export function Nutrients({ date = ymd() }) {
  S.useData();
  const t = F.dayTotals(date), n = t.n, g = F.targets(date), e = F.energyParts(n), all = Object.values(e).reduce((a, b) => a + b, 0), kg = F.bodyKg(), per = kg ? Math.round(kg * 0.4) : 30, meals = F.mealsList(date).map(m => ({ m, p: F.totals(t.eaten.filter(x => F.inMeal(x, m.id))).n.p })).filter(x => x.p >= 1), max = Math.max(per * 1.25, ...meals.map(x => x.p)), sex = F.body().sex;
  const blanks = new Set(Object.entries(t.miss).filter(([k]) => NUTRIENTS[k].g >= 4).flatMap(x => x[1]));
  if (!t.eaten.length) return html`<div class="screen"><${Top} title="" /><h1 class="title">Nutrients</h1><p class="lead">${what(date)}. Log something and the details show up here.</p></div>`;
  return html`<div class="screen"><${Top} title="" /><h1 class="title">Nutrients</h1><p class="lead">${what(date)}, ${plural(t.eaten.length, 'food')}, ${big(n.kcal)} kcal${g.set ? ` of ${big(g.kcal)}` : ''}.</p>
    <div class="pad" style="padding-top:12px"><${EnergyBar} n=${n} target=${g.kcal} /></div>
    <${Sec} title="Where the energy came from"><ul class="split">${PART.filter(([k]) => e[k] / all >= 0.005).map(([k, name, c]) => html`<li key=${k}><button type="button" onClick=${() => nav.go('nutrient', { k, date })}><i data-c=${c}></i><span class="grow">${name}</span><span class="soft">${F.withUnit(k, n[k])}</span><b>${Math.round((e[k] / all) * 100)}%</b></button></li>`)}</ul>
      ${kg ? html`<p class="small soft gap">Per kg of body weight: protein ${trim(n.p / kg, 1)} g, carbs ${trim(n.c / kg, 1)} g, fat ${trim(n.f / kg, 1)} g.</p>` : ''}<//>
    ${meals.length > 0 && html`<${Sec} title="Protein per meal"><p class="soft small" style="margin-bottom:10px">Muscles use protein best in doses of about ${per} g${kg ? ` (0.4 g per kg)` : ''}, spread over the day. The line marks it.</p>
      <div class="pmeals">${meals.map(({ m, p }) => html`<span key=${m.id}>${m.name}</span><span class="track" data-c="red"><i style=${{ width: (p / max) * 100 + '%' }}></i><em style=${{ left: (per / max) * 100 + '%' }}></em></span><b class="num">${Math.round(p)} g</b>`)}</div><//>`}
    ${[2, 3, 4, 5].map(gr => html`<${Sec} key=${gr} title=${GROUP[gr]}><ul class="nlist">${NUTRIENT_LIST.filter(x => x.g === gr && x.id !== 'sta' && !(x.id === 'alc' && !n.alc)).map(x => html`<${NRow} key=${x.id} k=${x.id} t=${t} date=${date} />`)}</ul><//>`)}
    <div class="pad gap2"><p class="small soft">Goals are EFSA's reference values for adult ${sex === 'f' ? 'women' : sex === 'm' ? 'men' : 'men or women, whichever is higher. Set your sex under Daily targets to get your own'}. They are averages over days, so one low day doesn't matter. Tap any nutrient to read about it or set your own goal.${blanks.size ? ` “At least” means some figures are missing: ${[...blanks].slice(0, 5).join(', ')}${blanks.size > 5 ? ` and ${blanks.size - 5} more` : ''}.` : ''}</p></div></div>`;
}

// ---------- One nutrient ----------
export function Nutrient({ k, date }) {
  S.useData();
  const x = NUTRIENTS[k], day = date || ymd(), t = F.dayTotals(day), v = t.n[k], g = F.goal(k, day), glasses = k === 'wat' ? S.day(day).water || 0 : 0, from = [{ e: { id: 'glasses', f: 'c18066', q: glasses, u: 'ml' }, v: glasses }, { e: { id: 'supps', name: 'Supplements', n: {} }, v: Object.values(S.day(day).supps || {}).reduce((a, [c, y]) => a + ((y && y[k]) || 0) * c, 0) }, ...t.eaten.map(e => ({ e, v: F.entryN(e)[k] || 0 }))].filter(y => y.v > 0).sort((a, b) => b.v - a.v), top = from.slice(0, 6), miss = t.miss[k] || [];
  const best = k === 'wat' || k === 'kcal' ? [] : F.bestSources(k), week = Array.from({ length: 7 }, (_, i) => { const d = ymd(addDays(fromYmd(day), i - 6)); return { d, v: F.dayTotals(d).n[k], any: F.dayTotals(d).eaten.length > 0 || (k === 'wat' && F.dayTotals(d).n.wat > 0) }; }), logged = week.filter(w => w.any), avg = logged.length ? logged.reduce((a, w) => a + w.v, 0) / logged.length : 0, wmax = Math.max(g?.v || 0, ...week.map(w => w.v), 0.0001), bad = x.g === 2 && g?.limit || k === 'salt' || k === 'alc' || k === 'chol';
  const P = (title, text) => text && html`<h3 style="margin-top:16px">${title}</h3><p>${text}</p>`;
  return html`<div class="screen"><${Top} title="" /><h1 class="title">${x.name}</h1><p class="lead" style="color:var(--ink)">${x.what || ''}</p>
    <div class="pad" style="padding-top:14px"><div class="flex" style="align-items:flex-end"><p class="grow"><span class="small soft">${what(day)}${miss.length ? ', at least' : ''}</span><b class="huge">${F.fmtN(k, v)}<small> ${k === 'wat' ? 'ml' : x.unit}</small></b></p>${g && html`<p class="right"><b>${pctText(v, g)}</b><br /><span class="soft small">of ${g.limit ? 'the limit, ' : ''}${F.withUnit(k, g.v)}</span></p>`}</div>
      ${g && html`<div style="margin-top:10px"><${NutrientBar} k=${k} v=${v} g=${g} /></div>`}
      ${x.max && html`<p class="small soft" style="margin-top:8px">${v > x.max ? html`<b style="color:var(--bad)">That is above the safe upper level</b> of ${F.withUnit(k, x.max)} a day. One day is no reason to worry. If it happens often, look at your supplements.` : `Safe upper level: ${F.withUnit(k, x.max)} a day.`}</p>`}
      ${k !== 'kcal' && x.g !== 0 && html`<button type="button" class="link small" style="margin-top:4px" onClick=${() => (['p', 'c', 'f', 'fib'].includes(k) ? nav.go('targets') : nav.sheet('goal', { k }))}>${g ? `Change the ${g.limit ? 'limit' : 'goal'}` : 'Set a goal'}</button>`}</div>
    <${Sec} title="Good to know">${P('For your training', x.gym)}${P('Too little', x.low)}${P('Too much', x.high)}<//>
    <${Sec} title="Last seven days" right=${logged.length > 0 && html`<span class="soft small">${F.withUnit(k, avg)} on average</span>`}>
      <div class="days7" role="img" aria-label=${week.map(w => `${fromYmd(w.d).toLocaleDateString('en-GB', { weekday: 'long' })}: ${w.any ? F.withUnit(k, w.v) : 'nothing logged'}`).join('. ')}>${week.map(w => html`<div key=${w.d} data-c=${x.c || null}><span>${w.any ? F.fmtN(k, w.v) : ''}</span><i style=${{ height: (w.any ? Math.max(1.5, (w.v / wmax) * 100) : 0) + '%' }}></i></div>`)}${g && html`<em style=${{ bottom: (g.v / wmax) * 100 + '%' }}></em>`}</div><div class="xl">${week.map(w => html`<span key=${w.d}>${fromYmd(w.d).toLocaleDateString('en-GB', { weekday: 'short' })}</span>`)}</div>
      ${g && html`<p class="small soft" style="margin-top:8px">The line is your ${g.limit ? 'limit' : 'goal'}, ${F.withUnit(k, g.v)}.</p>`}<//>
    <${Sec} title=${`Where ${day === ymd() ? "today's" : 'it'} came from`}>${top.length ? html`<ul>${top.map(({ e, v: y }) => html`<li key=${e.id}><${Row} onClick=${() => (e.f ? nav.go('food', { id: e.f }) : e.r && S.recipe(e.r) ? nav.go('recipe', { id: e.r }) : null)} left=${html`<${FoodThumb} f=${F.entryFood(e) || (e.r && S.recipe(e.r)) || { name: '', cat: 'dish', n: e.n }} small />`} title=${F.entryName(e)} sub=${F.entryAmount(e)} right=${html`<span class="amt"><b>${F.withUnit(k, y)}</b><span>${Math.round((y / v) * 100)}%</span></span>`} /></li>`)}</ul>` : html`<p class="empty">Nothing you logged ${day === ymd() ? 'today ' : 'that day '}holds a known amount.</p>`}${miss.length > 0 && html`<p class="small soft gap">No figure for: ${[...new Set(miss)].slice(0, 6).join(', ')}.</p>`}<//>
    ${best.length > 0 && html`<${Sec} title=${bad ? 'Foods with the most' : 'Best sources'}><p class="soft small" style="margin-bottom:2px">In a normal portion.</p><ul>${best.map(({ f, u, v: y }) => html`<li key=${f.id}><${Row} onClick=${() => nav.go('food', { id: f.id })} left=${html`<${FoodThumb} f=${f} small />`} title=${f.name} sub=${F.amountLong(f, u === f.u ? 100 : 1, u)} right=${html`<span class="amt"><b>${F.withUnit(k, y)}</b><span>${g ? pctText(y, g) : ''}</span></span>`} /></li>`)}</ul><//>`}
    <div class="pad gap2"><p class="small soft">${x.goal || x.perMJ || x.max || x.pct ? "Reference values: European Food Safety Authority (EFSA), adults. " : ''}${x.limit || x.limitPct ? 'Limit: World Health Organization (WHO). ' : ''}General information, not medical advice.</p></div></div>`;
}
export function GoalSheet({ k }) {
  const x = NUTRIENTS[k], t = F.saved(), own = t?.own?.[k], g = F.goal(k), [v, set] = useState(g ? +trim(g.v, g.v < 10 ? 2 : 0) : x.unit === 'g' ? 10 : 100), big_ = v >= 100, put = y => { const o = { ...(t?.own || {}) }; if (y == null) delete o[k]; else o[k] = y; S.setKV('targets', { ...(t || {}), own: o }); }; nav.useAsk(v);
  return html`<${Sheet} title=${`${x.name}: your ${x.limit || x.limitPct ? 'limit' : 'goal'}`} foot=${html`<${Btn} cls="full" disabled=${!(v > 0)} onClick=${() => { put(v); nav.back(); }}>Save<//>`}><${Stepper} cls="big" label=${x.name} value=${v} min=${0} max=${100000} step=${big_ ? 10 : v >= 10 ? 1 : 0.1} decimal unit=${k === 'wat' ? 'ml' : x.unit} onChange=${set} />
    <p class="soft small gap">A day, on average. ${x.max ? `The safe upper level is ${F.withUnit(k, x.max)}.` : ''}</p>${own && html`<button type="button" class="link small" style="margin-top:6px" onClick=${() => { put(null); nav.back(); }}>Go back to the reference value</button>`}<//>`;
}
export { IconBtn, cx };
