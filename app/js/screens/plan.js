// The meal plan: a calendar with a sliding window, and the days in it.
// Drag one thing by the grip on its right, or a whole meal by the strip on its left. Arrow keys do the same while a grip has focus.
import { html, useRef, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as F from '../lib/food.js';
import * as nav from '../nav.js';
import { Btn, Icon, IconBtn, openMenu } from '../ui.js';
import { MiniBar, Share } from '../food-ui.js';
import { RangeCal, datesIn, gap, nextDays, plus, spanText } from '../calendar.js';
import { flash, useFoodDrag } from '../drag.js';
import { big, cx, fmtShort, fromYmd, plural, ymd } from '../lib/util.js';
import { add } from './food.js';
import { change, dayMark, dayMenu, entriesIn, mealMenu, place, swapMeals } from './move.js';

let win = null;                                                                  // The chosen window. Nothing chosen means the next seven days.
const span = () => win || nextDays(7), weekday = d => fromYmd(d).toLocaleDateString('en-GB', { weekday: 'long' });
export const showInPlan = v => { win = v; };

export function Plan() {
  const [, draw] = useState(0), box = useRef(), v = span(), days = datesIn(v), today = ymd(), ahead = days.filter(d => d >= today), n = days.length, open = S.shopping().filter(x => !x.done).length;
  const drag = useFoodDrag(box, (kind, id, to) => {
    if (kind === 'meal') { const [date, meal] = id.split('|'); if (to.day !== date || to.meal !== meal) { swapMeals({ date, meal }, { date: to.day, meal: to.meal }); flash(`[data-day="${to.day}"][data-meal="${to.meal}"]`); } return; }
    const e = S.meal(id); if (e) { place(e, to.day, to.meal, to.index); flash(`[data-entry="${id}"]`); }
  });
  // One step with the arrow keys: within a meal, then into the next meal, then into the next day.
  const step = (e, by) => {
    const slots = days.flatMap(d => F.mealChoices(d).map(m => ({ day: d, meal: m.id }))), i = slots.findIndex(s => s.day === e.date && s.meal === e.meal), list = entriesIn(e.date, e.meal), at = list.findIndex(x => x.id === e.id) + by, s = at >= 0 && at < list.length ? null : slots[i + by];
    if (!s && !(at >= 0 && at < list.length)) return; if (s) place(e, s.day, s.meal, by > 0 ? 0 : entriesIn(s.day, s.meal).length); else place(e, e.date, e.meal, at);
    requestAnimationFrame(() => document.querySelector(`[data-entry="${e.id}"] .grip`)?.focus());
  };
  const stepMeal = (d, m, by) => { const l = F.mealChoices(d), t = l[l.findIndex(x => x.id === m) + by]; if (!t) return; swapMeals({ date: d, meal: m }, { date: d, meal: t.id }); requestAnimationFrame(() => document.querySelector(`[data-day="${d}"][data-meal="${t.id}"] .strip-grip`)?.focus()); };
  const used = days.filter(d => S.mealsOn(d).length), avg = used.length > 1 ? used.map(d => F.totals(S.mealsOn(d)).n).reduce((a, x) => ({ kcal: a.kcal + x.kcal / used.length, p: a.p + x.p / used.length }), { kcal: 0, p: 0 }) : null, before = Array.from({ length: n }, (_, i) => plus(v.from, i - n)), prev = before.flatMap(d => S.mealsOn(d)), plans = days.flatMap(d => S.mealsOn(d)).filter(e => e.plan), shift = gap(v.from, v.to) + 1;
  const fill = (from, by, text) => { const made = from.flatMap(e => { const d = plus(e.date, by); return d >= today ? [F.copyTo(e, d, e.meal, true)] : []; }); if (!made.length) nav.toast('Nothing to copy into the days that are left.'); else change({ save: made }, `${plural(made.length, 'item')} ${text}.`); }, these = n === 1 ? 'this day' : `these ${n} days`;
  const menu = () => openMenu(spanText(v), [
    plans.length > 0 && ['cart', `Collect the shopping for ${these}`, () => nav.sheet('fill-list', { span: v })],
    prev.length > 0 && ahead.length > 0 && ['copy', n === 1 ? 'Copy the day before into this one' : `Copy the ${n} days before into these`, () => fill(prev, shift, 'planned')],
    used.length > 0 && v.to >= today && ['repeat', n === 1 ? 'Copy this day to the next one' : `Copy ${these} to the ${n} after`, () => { fill(days.flatMap(d => S.mealsOn(d)), shift, 'planned'); win = { from: plus(v.from, shift), to: plus(v.to, shift) }; draw(x => x + 1); }],
    used.length > 0 && ['share', `Share ${these}`, () => nav.sheet('share', { pick: { plan: v }, title: `Meal plan, ${spanText(v)}` })], ['upload', 'Import a meal plan', () => nav.sheet('import')],
    plans.length > 0 && ['trash', `Clear the plan for ${these}`, () => change({ drop: plans }, `${plural(plans.length, 'planned item')} cleared.`), true, 'What you already ate stays']]);
  return html`<div class="pad" style="padding-top:6px"><${RangeCal} value=${v} onChange=${x => { win = x; draw(y => y + 1); }} mark=${dayMark} quick label="Days to plan" hint=${!S.getKV('slid') && n > 1 ? 'Drag the window to move it, or its ends to stretch it.' : avg && `On average ${big(avg.kcal)} kcal and ${Math.round(avg.p)} g protein${F.inShare(avg)}.`} />
      <div class="btns gap plan-btns">${ahead.length > 0 && html`<${Btn} icon="plus" onClick=${() => nav.sheet('add-food', { dates: ahead, plan: true })}>${ahead.length > 1 ? `Add to ${ahead.length} days` : `Add to ${ahead[0] === today ? 'today' : weekday(ahead[0])}`}<//>`}<${Btn} kind="line" icon="cart" aria-label=${`Shopping list${open ? `, ${open} to buy` : ''}`} onClick=${() => nav.go('shopping')}>${open || 'Shop'}<//><${IconBtn} n="more" label=${`More for ${spanText(v)}`} onClick=${menu} /></div></div>
    ${!plans.length && ahead.length > 0 && html`<p class="pad soft gap">Add a meal to every day in the window, or to one meal of one day. Plans wait in your log until you mark them as eaten, and the shopping list can collect what you need for them.</p>`}
    <div ref=${box}>${days.map(d => html`<${PlanDay} key=${d} d=${d} today=${today} drag=${drag} step=${step} stepMeal=${stepMeal} />`)}</div>`;
}

const arrows = fn => e => { const by = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (by) { e.preventDefault(); fn(by); } };
function PlanDay({ d, today, drag, step, stepMeal }) {
  const list = S.mealsOn(d), n = F.totals(list).n, g = F.targets(d), choices = F.mealChoices(d), other = F.mealsList(d).filter(m => m.id === '*'), full = [...choices.filter(m => entriesIn(d, m.id).length), ...other], empty = choices.filter(m => !entriesIn(d, m.id).length), near = { 0: 'Today', 1: 'Tomorrow', '-1': 'Yesterday' }[gap(today, d)], when = near ? near.toLowerCase() : weekday(d);
  return html`<section class=${cx('sec', 'pday', d < today && 'past')}><header><button type="button" class="grow" onClick=${() => dayMenu(d)}><h2>${near || weekday(d)} <small>${near && html`<span class="wdn">${weekday(d).slice(0, 3)} </span>`}${fmtShort(fromYmd(d))}</small></h2></button>${n.kcal > 0 && html`<span class="soft small nowrap">${big(n.kcal)} kcal, ${Math.round(n.p)} g protein${F.inShare(n)}</span>`}<${IconBtn} n="more" label=${`More for ${near || weekday(d)}`} onClick=${() => dayMenu(d)} /></header>
    ${n.kcal > 0 && html`<${MiniBar} n=${n} target=${g.kcal || 2000} />`}
    ${full.map(m => { const l = entriesIn(d, m.id), t = F.totals(l).n; return html`<div class="pmeal" key=${m.id} data-day=${d} data-meal=${m.id} data-name=${F.low(m.name)} data-when=${when}>${m.id === '*' ? html`<span></span>` : html`<button type="button" class="strip-grip" aria-label=${`Move ${m.name}`} title="Drag to swap this meal with another" onKeyDown=${arrows(by => stepMeal(d, m.id, by))} ...${drag('meal', `${d}|${m.id}`)}><span class="knurl"></span></button>`}<div class="body"><div class="mh"><button type="button" class="grow" onClick=${() => mealMenu(d, m, true)}><h3>${m.name}</h3>${t.kcal > 0 && html`<span class="soft small">${big(t.kcal)} kcal<${Share} n=${t} /></span>`}</button><${IconBtn} n="plus" s=${22} label=${`Add to ${m.name}`} onClick=${() => add(d, m.id === '*' ? choices[0].id : m.id, d === today)} /><${IconBtn} n="more" s=${22} label=${`More for ${m.name}`} onClick=${() => mealMenu(d, m, true)} /></div>
      <ul>${l.map(e => html`<${PlanRow} key=${e.id} e=${e} d=${d} today=${today} drag=${drag} step=${step} />`)}</ul></div></div>`; })}
    ${empty.length > 0 && html`<div class="slots">${empty.map(m => html`<button type="button" class="slot" key=${m.id} data-day=${d} data-meal=${m.id} data-name=${F.low(m.name)} data-when=${when} aria-label=${`Add to ${m.name}, ${near || weekday(d)}`} onClick=${() => add(d, m.id, d === today)}><${Icon} n="plus" s=${18} />${m.name}</button>`)}</div>`}</section>`;
}
function PlanRow({ e, d, today, drag, step }) {
  const n = F.entryN(e), sub = [F.entryAmount(e), n.p >= 0.5 && `${Math.round(n.p)} g protein${F.inShare(n)}`].filter(Boolean).join(', '), ate = !e.plan;
  return html`<li class=${cx('pent', ate && d <= today && 'ate')} data-entry=${e.id}><button type="button" class="grow" onClick=${() => nav.sheet(e.q == null ? 'quick-entry' : 'amount', { id: e.id })}><span class="grow"><b>${F.entryName(e)}</b><span class="s">${ate && d <= today ? html`<${Icon} n="check" s=${14} /> Eaten${sub ? `, ${sub}` : ''}` : sub || 'Energy only'}</span></span><span class="num">${n.kcal == null ? '–' : big(n.kcal)}</span></button><button type="button" class="grip" aria-label=${`Move ${F.entryName(e)}`} title="Drag to another place, meal or day" onKeyDown=${arrows(by => step(e, by))} ...${drag('entry', e.id)}><span class="knurl"></span></button></li>`;
}
