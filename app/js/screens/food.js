// The Food tab: the day's log, your supplements, the week's plan, recipes and foods.
import { html, useEffect, useRef, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as F from '../lib/food.js';
import * as nav from '../nav.js';
import { Btn, Icon, IconBtn, Sec, Seg, Sheet, Stepper, Words, openMenu } from '../ui.js';
import { AmountPick, EnergyBar, Facts4, FoodThumb, Macros, ShareLine, WeekStrip } from '../food-ui.js';
import { addDays, big, cx, fmtLong, fmtShort, fromYmd, parseNum, plural, uid, ymd } from '../lib/util.js';
import { FoodBrowser } from './foods.js';
import { Batch, Recipes } from './recipes.js';
import { Plan } from './plan.js';
import { at as placed, mealMenu } from './move.js';
import { openProgress } from './progress.js';
import { showStats } from './stats.js';
import { PriceOfDay } from './prices.js';
import { Stack, tookOn } from './supps.js';

// Which part and which day is open. No date means today, so the page moves on at midnight.
const at = { tab: 'day', date: null };
export const theDay = () => at.date || ymd();
const show = patch => { Object.assign(at, patch); if (at.date === ymd()) at.date = null; S.changed(); };
export function openDay(date, tab = 'day') { at.date = date === ymd() ? null : date; openFood(tab); }
export function openFood(tab) { at.tab = tab; if (nav.currentTab() === 'meals' && nav.getStack().length === 2) { S.changed(); window.scrollTo(0, 0); } else nav.tab('meals'); }

export function Food() {
  S.useData();
  const tabs = [['day', 'Day'], S.feature('supps') && ['stack', 'Stack'], S.feature('planner') && ['plan', 'Plan'], ['recipes', 'Recipes'], ['foods', 'Foods']].filter(Boolean), cur = tabs.some(t => t[0] === at.tab) ? at.tab : 'day';
  return html`<div class="screen"><div style="padding-top:calc(14px + env(safe-area-inset-top, 0px))"><${Words} label="Food" value=${cur} onChange=${v => { show({ tab: v }); window.scrollTo(0, 0); }} options=${tabs} /></div>
    ${cur === 'day' ? html`<${Day} date=${theDay()} />` : cur === 'stack' ? html`<${Stack} date=${theDay()} head=${html`<${DayHead} date=${theDay()} of=${tookOn} />`} />` : cur === 'plan' ? html`<${Plan} />` : cur === 'recipes' ? html`<${Recipes} />` : html`<${Foods} />`}</div>`;
}
function Foods() {
  return html`<${FoodBrowser} browse onTap=${x => nav.go('food', { id: x.f })} onCreate=${(name, brand) => nav.go('food-edit', { name, brand })} />`;
}

// ---------- One day ----------
export const dayTitle = date => { const n = Math.round((fromYmd(date) - fromYmd(ymd())) / 864e5); return n === 0 ? 'Today' : n === -1 ? 'Yesterday' : n === 1 ? 'Tomorrow' : null; };
export const add = (date, meal, plan) => nav.sheet('add-food', { date, meal, plan });
const undoable = (list, text) => { S.removeMany('meals', list.map(e => e.id)); nav.toast(text, ['Undo', () => S.saveMany('meals', list)]); };

// The week and the day you are looking at, with ways to another one
function DayHead({ date, of, menu }) {
  const title = dayTitle(date), step = d => show({ date: ymd(addDays(fromYmd(date), d)) });
  return html`<${WeekStrip} date=${date} of=${of} onPick=${d => show({ date: d })} />
    <div class="dayhead"><${IconBtn} n="left" label="Previous day" onClick=${() => step(-1)} /><label class="grow"><b>${title || fmtLong(fromYmd(date)).replace(/^\w+,? /, m => m)}</b>${title && html`<span class="soft small">${fmtLong(fromYmd(date))}</span>`}<input type="date" id="day-pick" aria-label="Choose a day" value=${date} onChange=${e => e.target.value && show({ date: e.target.value })} /></label><${IconBtn} n="right" label="Next day" onClick=${() => step(1)} />${menu && html`<${IconBtn} n="more" label="More" onClick=${menu} />`}</div>`;
}

function Day({ date }) {
  const t = F.dayTotals(date), g = F.targets(date), future = F.isFuture(date), n = future ? t.planned : t.n, left = (g.kcal || 0) - n.kcal, yesterday = ymd(addDays(fromYmd(date), -1)), had = S.mealsOn(yesterday).filter(e => !e.plan), title = dayTitle(date);
  const all = F.mealsList(date), late = m => m.id === 'snacks' || m.id === '*', main = all.filter(m => !late(m)), rest = all.filter(late), more = F.nextMeal(date), sec = m => html`<${Meal} key=${m.id} m=${m} date=${date} had=${had.filter(e => F.inMeal(e, m.id))} />`;
  const menu = () => openMenu(title || fmtLong(fromYmd(date)), [
    had.length > 0 && ['copy', `Copy everything from ${dayTitle(yesterday)?.toLowerCase() || fmtShort(fromYmd(yesterday))}`, () => copyAll(had, date)],
    t.list.length > 0 && ['calendar', 'Copy this day to other days', () => nav.sheet('copy-to', { date })], t.list.length > 0 && ['range', 'Move or swap this day', () => nav.sheet('move-day', { date })],
    !future && ['chart', 'Statistics', () => { showStats({ kind: 'week', date }); openProgress('food'); }, false, 'Averages, vitamins and what stands out'], ['target', 'Daily targets', () => nav.go('targets')], ['edit', 'Change your meals', () => nav.sheet('meal-setup'), false, 'Other names or numbers, snacks on or off'],
    t.list.length > 0 && ['trash', 'Clear this day', async () => { if (await nav.ask({ title: 'Clear this day?', body: `${plural(t.list.length, 'entry', 'entries')} will be removed.`, ok: 'Clear', bad: true })) undoable(t.list, 'Day cleared.'); }, true]]);
  return html`<${DayHead} date=${date} menu=${menu} />
    <div class="pad energy"><div class="flex" style="align-items:flex-end"><p class="grow"><b class="huge">${big(n.kcal)}<small> kcal${future ? ' planned' : ''}</small></b></p>${g.set ? html`<button type="button" class="right goalbtn" onClick=${() => nav.go('targets')}><b>${left >= 0 ? `${big(left)} left` : `${big(-left)} over`}</b><span class="soft small">of ${big(g.kcal)}</span></button>` : g.p ? html`<button type="button" class="right goalbtn" onClick=${() => nav.go('targets')}><b>${n.p >= g.p ? 'Reached' : `${big(g.p - n.p)} g to go`}</b><span class="soft small">of ${big(g.p)} g protein</span></button>` : !g.use && html`<${Btn} kind="line" cls="sm" onClick=${() => nav.go('targets')}>Set targets<//>`}</div>
      <button type="button" class="barbtn" aria-label="Open all nutrients" onClick=${() => nav.go('nutrients', { date })}><${EnergyBar} n=${n} target=${g.kcal} planned=${future ? null : t.planned} /></button>
      <${Macros} n=${n} t=${g} onPick=${k => nav.go('nutrient', { k, date })} /><${ShareLine} n=${n} goal=${g} />
      <div class="flex" style="margin-top:4px"><p class="small soft grow">${g.extra ? `Training day: ${g.extra} g more carbs.` : t.planned.kcal > 0 && !future ? `${big(t.planned.kcal)} kcal more planned.` : 'A full plate is 100 kcal.'}</p><button type="button" class="link small" onClick=${() => nav.go('nutrients', { date })}>Vitamins and more</button></div></div>
    ${main.map(sec)}${more && html`<section class="sec nextmeal"><button type="button" onClick=${() => add(date, more.id)}><${Icon} n="plus" s=${22} /><span>${more.name}</span></button></section>`}${rest.map(sec)}
    ${S.feature('water') && !future && html`<${Water} date=${date} goal=${g.water} />`}${!future && html`<${PriceOfDay} date=${date} />`}`;
}
export function copyAll(list, date, meal, plan) { const made = list.map(e => F.copyTo(e, date, meal, plan)); S.saveMany('meals', made); nav.toast(`${plural(made.length, 'item')} copied.`, ['Undo', () => S.removeMany('meals', made.map(e => e.id))]); }

function Meal({ m, date, had }) {
  const list = S.mealsOn(date).filter(e => F.inMeal(e, m.id)), eaten = list.filter(e => !e.plan), future = F.isFuture(date), t = F.totals(future ? list : eaten).n;
  return html`<section class="sec meal"><header><h2>${m.name}</h2>${t.kcal > 0 && html`<span class="soft small nowrap">${big(t.kcal)} kcal, ${Math.round(t.p)} g protein${F.inShare(t)}</span>`}<${IconBtn} n="more" label=${`More for ${m.name}`} onClick=${() => mealMenu(date, m)} /></header>
    ${list.length > 0 && html`<ul>${list.map(e => html`<li key=${e.id}><${Entry} e=${e} future=${future} /></li>`)}</ul>`}
    <div class="addrow"><button type="button" onClick=${() => add(date, m.id === '*' ? S.settings().meals[0].id : m.id)} aria-label=${`Add to ${m.name}`}><${Icon} n="plus" s=${22} />${list.length ? 'Add more' : 'Add food'}</button>${!list.length && had.length > 0 && html`<button type="button" class="link small" onClick=${() => copyAll(had, date, m.id === '*' ? null : m.id)}>Same as ${dayTitle(date) === 'Today' ? 'yesterday' : 'the day before'}</button>`}</div></section>`;
}
export function eat(list) { S.saveMany('meals', list.map(({ plan, ...e }) => ({ ...e, o: e.o ?? e.at, at: Date.now() + Math.random() }))); nav.toast(list.length === 1 ? `${F.entryName(list[0])} marked as eaten.` : `${list.length} items marked as eaten.`, ['Undo', () => S.saveMany('meals', list)]); }

export function Entry({ e, future }) {
  const n = F.entryN(e), f = F.entryFood(e) || (e.r && S.recipe(e.r)) || (e.n && { name: F.entryName(e), cat: 'dish', n: e.n }), known = n.kcal != null;
  return html`<div class="rowx"><button type="button" class=${cx('row', 'entry', e.plan && 'plan')} onClick=${() => nav.sheet(e.q == null ? 'quick-entry' : 'amount', { id: e.id })}><${FoodThumb} f=${f} small /><span class="grow"><b>${F.entryName(e)}</b><span class="s">${[F.entryAmount(e), e.mix && 'own amounts', n.p >= 0.5 && `${Math.round(n.p)} g protein${F.inShare(n)}`].filter(Boolean).join(', ') || 'Energy only'}</span></span><span class="num">${known ? big(n.kcal) : '–'}</span></button>${e.plan && !future && html`<button type="button" class="ok" aria-label=${`Mark ${F.entryName(e)} as eaten`} title="Mark as eaten" onClick=${() => eat([e])}><${Icon} n="check" s=${20} /></button>`}</div>`;
}

// All you drank that day. Water logged as a food already counts, so only the rest is kept with the day.
export const setWater = (date, ml) => S.save('days', { ...S.day(date), water: Math.max(0, ml - (F.water(date) - (S.day(date).water || 0))) });
function Water({ date, goal }) {
  const ml = F.water(date), glass = S.settings().glass, cells = Math.max(Math.ceil(goal / glass), Math.min(16, Math.ceil(ml / glass))), logged = ml - (S.day(date).water || 0), set = v => setWater(date, v);
  return html`<${Sec} title="Water" right=${html`<span class="soft small">${big(ml)} of ${big(goal)} ml</span>`}>
    <div class="glasses" role="group" aria-label=${`One glass is ${glass} ml`}>${Array.from({ length: cells }, (_, i) => { const lvl = Math.max(0, Math.min(1, (ml - i * glass) / glass)); return html`<button type="button" key=${i} aria-label=${`${big((i + 1) * glass)} ml`} aria-pressed=${lvl >= 1} onClick=${() => set(ml >= (i + 1) * glass && ml < (i + 2) * glass ? i * glass : (i + 1) * glass)}><i style=${{ height: lvl * 100 + '%' }}></i></button>`; })}</div>
    <div class="flex" style="margin-top:12px;justify-content:space-between"><p class="small soft">Tap a glass (${glass} ml), or type the amount.</p><${Stepper} label="Water" value=${ml} min=${logged} max=${15000} step=${glass} unit="ml" onChange=${set} /></div><//>`;
}

// ---------- Sheets ----------
// Adds to one day, or to every day in "dates" at once. Without a meal it asks for one.
export function AddFood({ date, dates, meal, plan }) {
  S.useData();
  const days = dates || [date], n = days.length, [m, setM] = useState(() => meal || F.mealFor()), [added, set] = useState([]), list = added.map(ids => S.meal(ids[0])).filter(Boolean), where = F.low(F.mealName(m)), future = plan || F.isFuture(days[0]), note = made => set(a => [...a, [].concat(made).map(e => e.id)]);
  const quick = x => { const o = x.f ? S.foodById(x.f) : F.recipeFood(S.recipe(x.r)), a = F.startAmount(o), made = days.map(d => F.entry({ date: d, meal: m, plan, ...x, q: a.q, u: a.u, mix: a.mix })); S.saveMany('meals', made); note(made); };
  const open = x => nav.sheet('amount', { ...x, dates: days, meal: m, plan, onAdd: note });
  const create = (name, brand) => nav.sheet('new-food', { name, brand, onDone: id => open({ f: id }) });
  return html`<${Sheet} title=${`${future ? 'Plan' : 'Add to'} ${where}${n > 1 ? `, ${n} days` : ''}`} tall foot=${list.length ? html`<${Btn} cls="full" icon="check" onClick=${() => nav.back()}>${`Done. ${plural(list.length, 'item')}, ${big(F.totals(list).n.kcal)} kcal${n > 1 ? ' a day' : ''}`}<//>` : html`<div class="btns"><${Btn} kind="mat" onClick=${() => nav.sheet('quick-entry', { dates: days, meal: m, plan, onAdd: note })}>Just calories<//><${Btn} kind="mat" icon="plus" onClick=${() => create('')}>New food<//></div>`}>
    ${!meal && html`<div class="chips" style="margin-top:0" role="radiogroup" aria-label="Meal">${F.mealChoices(days[0], m).map(x => html`<button type="button" class="chip" role="radio" key=${x.id} aria-checked=${m === x.id} onClick=${() => setM(x.id)}>${x.name}</button>`)}</div>`}
    <div style="margin:0 -16px"><${FoodBrowser} recipes meal=${m} key=${meal ? '' : m} onTap=${open} onQuick=${quick} onCreate=${create} added=${list} /></div><//>`;
}

// How much of it. Also used to change or remove something already logged, and to pick an ingredient's amount.
export function AmountSheet({ f, r, id, date, dates, meal, plan, onAdd, pick, swaps, q: q0, u: u0 }) {
  S.useData();
  const e = id && S.meal(id), [other, setOther] = useState(null), x = other || (e ? { f: e.f, r: e.r } : { f, r }), dish = x.r && S.recipe(x.r), [own] = useState(() => (!e && !q0 && dish ? F.startAmount(F.recipeFood(dish)) : {})), [mix, setMix] = useState(e?.mix || own.mix || null), food = x.f ? S.foodById(x.f) : dish ? F.recipeFood(dish, mix) : e ? { id: e.r, name: e.name, u: 'g', n: F.scale(e.n, 100 / (e.g || 1)), por: [['portion', e.g / (e.u === 'portion' ? e.q || 1 : 1) || 1]], recipe: true, cat: 'dish' } : null;
  const a = e ? { q: e.q, u: e.u } : q0 ? { q: q0, u: u0 } : F.startAmount(food), [{ q, u }, set] = useState(a), [m, setM] = useState(e ? e.meal : meal), [p, setP] = useState(e ? !!e.plan : !!plan), days = dates || [date], [day, setDay] = useState(e ? e.date : days[0]), n = F.nutOf(food, F.toG(food, q, u)), last = !e && !q0 && a.last; nav.useAsk(e || (pick && q0) ? [q, u, m, p, day, other, mix] : 0); const many = days.length > 1, later = F.isFuture(day);
  if (!food) return null;
  const save = () => {
    if (pick) { nav.back(() => pick(q, u, other?.f)); return; }
    if (e) { const base = other ? { ...F.entry({ date: e.date, meal: e.meal, ...other, q, u, mix }), id: e.id, at: e.at, ...(e.o ? { o: e.o } : {}), ...(e.plan ? { plan: true } : {}) } : F.resize(e, q, u, mix), moved = placed({ ...base, plan: day === ymd() ? p : e.plan }, day, m); S.save('meals', moved); nav.back(() => (day !== e.date || m !== e.meal) && nav.toast(`Moved to ${F.low(F.mealName(m))}${day !== e.date ? `, ${dayTitle(day)?.toLowerCase() || fmtShort(fromYmd(day))}` : ''}.`, ['Undo', () => S.save('meals', e)])); return; }
    const made = days.map(d => F.entry({ date: d, meal: m, f, r, q, u, plan: p, mix })); S.saveMany('meals', made); nav.back(() => { onAdd?.(made); if (m !== meal) nav.toast(`Added to ${F.low(F.mealName(m))}.`); });
  };
  const remove = () => nav.back(() => undoable([e], `${F.entryName(e)} removed.`)), swap = () => nav.sheet('swap', { food, g: F.toG(food, q, u), recipes: !pick, onPick: (v, a) => { setOther(v); setMix(null); set(a); } });
  return html`<${Sheet} title=${F.label(food)} right=${e && html`<${IconBtn} n="trash" label="Remove" onClick=${remove} />`} foot=${html`<${Btn} cls="full" disabled=${!(q > 0)} onClick=${save}>${e ? 'Save' : pick ? (q0 ? 'Save' : 'Add ingredient') : many ? `Add to ${days.length} days` : p || later ? 'Add to the plan' : `Add to ${F.low(F.mealName(m))}`}<//>`}>
    ${food.pl && S.settings().showPl && html`<p class="soft" lang="pl" style="margin:-4px 0 10px">${food.pl}</p>`}
    <${AmountPick} key=${food.id} f=${food} q=${q} u=${u} onChange=${(q, u) => set({ q, u })} />
    ${last && html`<p class="small soft" style="margin-top:8px">The amount you logged last time.</p>`}
    ${dish && !pick && html`<${Batch} r=${dish} mix=${mix} from=${mix && mix === own.mix ? own.from : null} onChange=${setMix} />`}
    <${Facts4} n=${n} />
    ${!pick && html`<div class="chips wrap" style="margin-inline:0;padding:0" role="radiogroup" aria-label="Meal">${F.mealChoices(day, m).map(x => html`<button type="button" class="chip" role="radio" key=${x.id} aria-checked=${m === x.id} onClick=${() => setM(x.id)}>${x.name}</button>`)}</div>`}
    ${e && html`<div class="f side" style="margin-top:14px"><span>Day</span><label class="datebtn"><b>${dayTitle(day) || fmtLong(fromYmd(day))}</b><${Icon} n="calendar" s=${20} /><input type="date" id="entry-day" aria-label="Day" value=${day} onChange=${v => v.target.value && setDay(v.target.value)} /></label></div>`}
    ${!pick && !many && day === ymd() && S.feature('planner') && html`<div style="margin-top:14px"><${Seg} label="Eaten or planned" value=${p ? 'plan' : 'eaten'} onChange=${v => setP(v === 'plan')} options=${[['eaten', 'Eaten'], ['plan', 'Planned for later']]} /></div>`}
    ${(e || swaps) && html`<div class="btns" style="margin-top:16px"><${Btn} kind="mat" cls="sm" icon="replace" onClick=${swap}>Swap<//>${e && S.feature('planner') && html`<${Btn} kind="mat" cls="sm" icon="calendar" onClick=${() => nav.leave(() => nav.sheet('copy-to', { date: e.date, id: e.id }))}>Copy to days<//>`}</div>`}
    <div class="gap"><button type="button" class="link small" onClick=${() => nav.closeSheets(() => nav.go(food.recipe ? 'recipe' : 'food', { id: food.id }), true)}>${food.recipe ? 'Open the recipe' : 'All its nutrition values'}</button></div><//>`;
}

const numField = (label, value, set, unit, id, hint, doubt) => html`<label class=${cx('nf', doubt && 'doubt')}><span>${label}${doubt && html`<em>check</em>`}</span><span class="box"><input type="text" id=${id} inputmode="decimal" autocomplete="off" value=${value} placeholder=${hint || ''} onInput=${e => set(e.target.value.replace(/[^\d.,]/g, ''))} /><small>${unit}</small></span></label>`;
export { numField };
// Calories (and macros, if you know them) without a food behind them. For eating out.
export function QuickEntry({ id, date, dates, meal, plan, onAdd }) {
  const e = id && S.meal(id), txt = v => (v == null ? '' : String(v).replace(/(\.\d\d)\d+$/, '$1')), [d, set] = useState({ name: e?.name || '', kcal: txt(e?.n?.kcal), p: txt(e?.n?.p), c: txt(e?.n?.c), f: txt(e?.n?.f) }), up = k => v => set(x => ({ ...x, [k]: v })), v = k => parseNum(d[k]), sum = Math.round(4 * (v('p') || 0) + 4 * (v('c') || 0) + 9 * (v('f') || 0)), kcal = v('kcal') ?? (sum || null); nav.useAsk(d);
  const days = dates || [date], save = () => { const n = { kcal }; for (const k of ['p', 'c', 'f']) if (v(k) != null) n[k] = v(k); const name = d.name.trim() || 'Quick entry', made = e ? [{ ...e, name, n }] : days.map((x, i) => ({ id: uid('m'), date: x, meal, at: Date.now() + i / 1000, name, n, ...(plan || F.isFuture(x) ? { plan: true } : {}) })); S.saveMany('meals', made); nav.back(() => !e && onAdd?.(made)); };
  return html`<${Sheet} title=${e ? 'Quick entry' : 'Just calories'} right=${e && html`<${IconBtn} n="trash" label="Remove" onClick=${() => nav.back(() => undoable([e], 'Entry removed.'))} />`} foot=${html`<${Btn} cls="full" disabled=${kcal == null} onClick=${save}>${e ? 'Save' : days.length > 1 ? `Add to ${days.length} days` : `Add to ${F.low(F.mealName(meal))}`}<//>`}>
    <label class="f" style="margin-top:0"><span>What was it? (optional)</span><input type="text" id="quick-name" value=${d.name} placeholder="Dinner at a restaurant" onInput=${ev => up('name')(ev.target.value)} /></label>
    <div class="nfs" style="margin-top:14px">${numField('Energy', d.kcal, up('kcal'), 'kcal', 'quick-kcal')}${numField('Protein', d.p, up('p'), 'g', 'quick-p')}${numField('Carbs', d.c, up('c'), 'g', 'quick-c')}${numField('Fat', d.f, up('f'), 'g', 'quick-f')}</div>
    ${sum > 0 && html`<p class="small soft gap">${d.kcal === '' ? `The macros add up to ${big(sum)} kcal, so that is what gets logged.` : `The macros add up to ${big(sum)} kcal.`}</p>`}<//>`;
}

export { useEffect };
