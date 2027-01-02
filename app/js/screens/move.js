// Changing what is logged or planned: move, swap, copy, clear. Every change can be taken back.
import { html, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as F from '../lib/food.js';
import * as nav from '../nav.js';
import { Btn, Chip, Sheet, Toggle, openMenu } from '../ui.js';
import { AmountPick } from '../food-ui.js';
import { RangeCal, Weekdays, datesIn, dayText, plus } from '../calendar.js';
import { big, fmtLong, fmtShort, fromYmd, plural, ymd } from '../lib/util.js';
import { add, copyAll, dayTitle, eat, openDay } from './food.js';
import { Batch } from './recipes.js';

const pos = e => e.o ?? e.at;
export const entriesIn = (date, meal) => S.mealsOn(date).filter(e => F.inMeal(e, meal));
// Saves new versions of entries, and adds or removes some, with one undo for all of it.
export function change({ save = [], drop = [] }, text) {
  const was = [...save.map(e => S.meal(e.id)), ...drop].filter(Boolean), fresh = save.filter(e => !S.meal(e.id)).map(e => e.id);
  if (drop.length) S.removeMany('meals', drop.map(e => e.id));
  if (save.length) S.saveMany('meals', save);
  if (text) nav.toast(text, ['Undo', () => { if (fresh.length) S.removeMany('meals', fresh); S.saveMany('meals', was); }]);
}
// The same entry on another day or in another meal. What you ate stays eaten, but moved to the future it becomes a plan.
export const at = (e, date, meal) => { const { plan, ...x } = e; return { ...x, date, meal: meal === '*' ? e.meal : meal, ...(plan || F.isFuture(date) ? { plan: true } : {}) }; };
const inDay = d => { const t = dayTitle(d); return t ? t.toLowerCase() : fromYmd(d).toLocaleDateString('en-GB', { weekday: 'long' }); };
// Puts an entry at a place in the order of a meal.
export function place(e, date, meal, index) {
  const list = entriesIn(date, meal).filter(x => x.id !== e.id), next = [...list.slice(0, index), at(e, date, meal), ...list.slice(index)], first = Math.min(...next.map(pos)), save = next.map((x, i) => ({ ...x, o: first + i })).filter(x => { const w = S.meal(x.id); return pos(w) !== x.o || w.date !== x.date || w.meal !== x.meal; });
  change({ save }, date !== e.date || meal !== e.meal ? `${F.entryName(e)} moved to ${F.low(F.mealName(meal))}${date !== e.date ? `, ${inDay(date)}` : ''}.` : null);
}
// Two meals trade what is in them. If one is empty, that is simply a move.
export function swapMeals(a, b) {
  const A = entriesIn(a.date, a.meal), B = entriesIn(b.date, b.meal), far = a.date !== b.date;
  change({ save: [...A.map(e => at(e, b.date, b.meal)), ...B.map(e => at(e, a.date, a.meal))] }, B.length ? `${F.mealName(a.meal)} and ${F.low(F.mealName(b.meal))}${far ? ` of ${inDay(b.date)}` : ''} swapped.` : `${F.mealName(a.meal)} moved to ${F.low(F.mealName(b.meal))}${far ? `, ${inDay(b.date)}` : ''}.`);
}
export function moveDay(a, b) {
  const A = S.mealsOn(a), B = S.mealsOn(b);
  change({ save: [...A.map(e => at(e, b, e.meal)), ...B.map(e => at(e, a, e.meal))] }, B.length ? 'The two days are swapped.' : `Moved to ${inDay(b)}.`);
}
const clear = (list, text) => change({ drop: list }, text);

// ---------- Menus ----------
export function mealMenu(date, m, inPlan) {
  const list = entriesIn(date, m.id), plans = list.filter(e => e.plan), name = F.low(m.name), real = m.id === '*' ? S.settings().meals[0].id : m.id;
  openMenu(m.name, [
    inPlan && ['plus', 'Add food', () => add(date, real, date === ymd())],
    plans.length > 0 && !F.isFuture(date) && ['check', plans.length === 1 ? 'Mark the planned one as eaten' : `Mark all ${plans.length} planned as eaten`, () => eat(plans)],
    list.length > 0 && m.id !== '*' && ['range', 'Move or swap', () => nav.sheet('move-meal', { date, meal: m.id }), false, 'To another place in the day, or another day'],
    list.length > 0 && S.feature('planner') && ['calendar', 'Copy to other days', () => nav.sheet('copy-to', { date, meal: m.id })],
    m.id !== '*' && ['copy', 'Copy from another day', () => nav.sheet('copy-meal', { date, meal: m.id })],
    list.length > 1 && ['chef', 'Save as a recipe', () => nav.go('recipe-edit', { from: list.filter(e => e.f).map(e => e.id) }), false, 'To log it with one tap next time'],
    list.length > 0 && ['trash', `Clear ${name}`, () => clear(list, `${m.name} cleared.`), true]]);
}
export function dayMenu(date) {
  const list = S.mealsOn(date);
  openMenu(dayText(date), [
    ['today', 'Open this day', () => openDay(date)],
    list.length > 0 && ['calendar', 'Copy to other days', () => nav.sheet('copy-to', { date })],
    list.length > 0 && ['range', 'Move or swap', () => nav.sheet('move-day', { date }), false, 'Trade places with another day'],
    list.some(e => e.plan) && date === ymd() && ['check', 'Mark everything planned as eaten', () => eat(list.filter(e => e.plan))],
    list.length > 0 && ['share', 'Share this day', () => nav.sheet('share', { pick: { plan: { from: date, to: date } }, title: `Meals of ${fmtLong(fromYmd(date))}` })],
    list.length > 0 && ['trash', 'Clear this day', () => clear(list, 'Day cleared.'), true]]);
}

// ---------- Sheets ----------
// How full a day is, shown under its number in the calendar.
export const dayMark = d => { const t = F.dayTotals(d), g = F.targets(d).kcal || 2000, all = t.n.kcal + t.planned.kcal; return all > 0 ? { eaten: t.n.kcal / g, plan: t.planned.kcal / g, text: `${big(all)} kcal` } : null; };
const names = l => l.map(e => F.entryName(e).split(', ')[0]).join(', ');              // "Chicken breast, Banana", without "grilled"
const Where = ({ meals, value, onChange, label = 'Meal' }) => html`<div class="chips wrap" style="margin-inline:0;padding:0" role="radiogroup" aria-label=${label}>${meals.map(x => html`<button type="button" class="chip" role="radio" key=${x.id} aria-checked=${value === x.id} onClick=${() => onChange(x.id)}>${x.name}</button>`)}</div>`;

export function MoveMeal({ date, meal }) {
  S.useData();
  const [day, set] = useState(date), list = F.mealChoices(day, day === date ? meal : null);
  return html`<${Sheet} title=${`Move ${F.low(F.mealName(meal))}`} tall><p class="soft">${names(entriesIn(date, meal))}</p>
    <div class="gap"><${RangeCal} one value=${{ from: day, to: day }} onChange=${v => set(v.from)} mark=${dayMark} label="Day" /></div>
    <h3 style="margin-top:14px">${dayText(day)}</h3><ul>${list.map(m => { const l = entriesIn(day, m.id), here = day === date && m.id === meal; return html`<li key=${m.id}><button type="button" class="row" disabled=${here} onClick=${() => nav.back(() => swapMeals({ date, meal }, { date: day, meal: m.id }))}><span class="grow"><b>${m.name}</b><span class="s">${here ? 'It is here now' : names(l) || 'Empty'}</span></span>${!here && html`<span class="rowact">${l.length ? 'Swap' : 'Move here'}</span>`}</button></li>`; })}</ul><//>`;
}
export function MoveDay({ date }) {
  S.useData();
  const [day, set] = useState(date), there = S.mealsOn(day), same = day === date;
  return html`<${Sheet} title=${`Move ${dayTitle(date) ? inDay(date) : fmtShort(fromYmd(date))}`} foot=${html`<${Btn} cls="full" disabled=${same} onClick=${() => nav.back(() => moveDay(date, day))}>${same ? 'Choose the day' : there.length ? 'Swap the two days' : `Move to ${inDay(day)}`}<//>`}>
    <${RangeCal} one value=${{ from: day, to: day }} onChange=${v => set(v.from)} mark=${dayMark} label="Day" />
    <p class="small soft gap">${same ? 'Everything on this day moves with it.' : there.length ? `${dayText(day)} has ${names(there.slice(0, 3))}${there.length > 3 ? ` and ${there.length - 3} more` : ''}. That comes over here in return.` : 'Nothing is planned there yet.'}</p><//>`;
}
// Copies one entry, a meal or a whole day to the days you choose.
export function CopyTo({ date, meal, id }) {
  S.useData();
  const one = id && S.meal(id), all = one ? [one] : meal ? entriesIn(date, meal) : S.mealsOn(date), [v, set] = useState(() => { const d = date >= ymd() ? plus(date, 1) : ymd(); return { from: d, to: d, skip: [] }; }), [skip, setSkip] = useState([]), [m, setM] = useState(one ? one.meal : meal), [over, setOver] = useState(false);
  const meals = F.mealsList(date).filter(x => all.some(e => F.inMeal(e, x.id))), list = all.filter(e => !skip.some(x => F.inMeal(e, x))), days = datesIn(v).filter(d => d !== date), whole = !one && !meal, to = e => (whole ? e.meal : m), old = days.flatMap(d => S.mealsOn(d).filter(e => e.plan && list.some(x => to(x) === e.meal))), n = days.length;
  const go = () => nav.back(() => change({ save: days.flatMap(d => list.map(e => F.copyTo(e, d, to(e), true))), drop: over ? old : [] }, `Copied to ${plural(n, 'day')}.`));
  return html`<${Sheet} title=${one ? `Copy ${F.entryName(one)}` : meal ? `Copy ${F.low(F.mealName(meal))}` : 'Copy this day'} tall foot=${html`<${Btn} cls="full" disabled=${!n || !list.length} onClick=${go}>${n === 1 ? `Copy to ${inDay(days[0])}` : n ? `Copy to ${n} days` : 'Choose the days'}<//>`}>
    ${!one && html`<p class="soft" style="margin-bottom:10px">${names(list.slice(0, 5))}${list.length > 5 ? ` and ${list.length - 5} more` : ''}</p>`}
    <${RangeCal} value=${v} onChange=${set} min=${ymd()} mark=${dayMark} quick label="Days to copy to" /><${Weekdays} value=${v} onChange=${set} />
    ${whole && meals.length > 1 && html`<h3 style="margin-top:20px">Meals to copy</h3><div class="chips wrap" style="margin-inline:0;padding:0">${meals.map(x => html`<${Chip} key=${x.id} on=${!skip.includes(x.id)} onClick=${() => setSkip(skip.includes(x.id) ? skip.filter(y => y !== x.id) : [...skip, x.id])}>${x.name}<//>`)}</div>`}
    ${!whole && html`<h3 style="margin-top:20px">Into</h3><${Where} meals=${F.mealChoices(days[0] || date, m)} value=${m} onChange=${setM} />`}
    ${old.length > 0 && html`<div style="margin-top:12px"><${Toggle} on=${over} onChange=${setOver} title="Replace what is planned there" sub=${`Now: ${names(old.slice(0, 3))}${old.length > 3 ? ` and ${old.length - 3} more` : ''}. Otherwise the copy is added to it.`} /></div>`}
    <p class="small soft gap">Copies are planned meals. Mark them as eaten when the day comes.</p><//>`;
}
// Earlier versions of one meal, newest first.
export function CopyMeal({ date, meal }) {
  const by = new Map(); for (const e of S.allMeals().values()) if (e.meal === meal && !e.plan && e.date !== date) by.set(e.date, [...(by.get(e.date) || []), e]);
  const list = [...by].sort((a, b) => (a[0] < b[0] ? 1 : -1)).slice(0, 30);
  return html`<${Sheet} title=${`Copy ${F.low(F.mealName(meal))}`} tall>${list.length ? html`<ul>${list.map(([d, l]) => { const n = F.totals(l).n; return html`<li key=${d}><button type="button" class="row" onClick=${() => nav.back(() => copyAll(l.sort((a, b) => a.at - b.at), date, meal))}><span class="grow"><b>${dayTitle(d) || fmtLong(fromYmd(d))}</b><span class="s">${names(l)}</span></span><span class="amt"><b>${big(n.kcal)}<small> kcal</small></b><span>${Math.round(n.p)} g protein</span></span></button></li>`; })}</ul>` : html`<p class="empty">Nothing logged here on other days yet.</p>`}<//>`;
}
// Plans a recipe or a food for one day or many.
export function PlanItem({ r, f, q: q0, u: u0 }) {
  S.useData();
  const [own] = useState(() => (r ? F.startAmount(F.recipeFood(S.recipe(r))) : {})), [mix, setMix] = useState(own.mix || null), food = r ? F.recipeFood(S.recipe(r), mix) : S.foodById(f), [{ q, u }, setA] = useState(q0 ? { q: q0, u: u0 } : r ? { q: 1, u: 'portion' } : F.startAmount(food)), [v, set] = useState(() => { const d = new Date().getHours() > 20 ? plus(ymd(), 1) : ymd(); return { from: d, to: d, skip: [] }; }), [m, setM] = useState(() => F.mealFor(r ? S.recipe(r).tags : [])), days = datesIn(v), n = days.length;
  const go = () => nav.back(() => change({ save: days.map(d => F.entry({ date: d, meal: m, r, f, q, u, plan: true, mix })) }, n === 1 ? `Planned for ${inDay(days[0])}.` : `Planned for ${n} days.`));
  return html`<${Sheet} title=${`Plan ${F.label(food)}`} tall foot=${html`<${Btn} cls="full" disabled=${!n || !(q > 0)} onClick=${go}>${n === 1 ? `Plan for ${inDay(days[0])}` : `Plan for ${n} days`}<//>`}>
    <${RangeCal} value=${v} onChange=${set} min=${ymd()} mark=${dayMark} quick label="Days to plan" /><${Weekdays} value=${v} onChange=${set} />
    <h3 style="margin-top:20px">Meal</h3><${Where} meals=${F.mealChoices(days[0], m)} value=${m} onChange=${setM} />
    <h3 style="margin:20px 0 10px">Amount${n > 1 ? ' each day' : ''}</h3><${AmountPick} f=${r ? { ...food, por: [['portion', food.por[0][1]]] } : food} q=${q} u=${u} onChange=${(q, u) => setA({ q, u })} />${r && html`<${Batch} r=${S.recipe(r)} mix=${mix} from=${mix && mix === own.mix ? own.from : null} onChange=${setMix} />`}<//>`;
}

