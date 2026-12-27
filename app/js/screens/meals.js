// "Your meals": how the day is split into sections, snacks on or off, and what the sections are called.
import { html, useRef } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as M from '../lib/meals.js';
import * as nav from '../nav.js';
import { Btn, Handle, IconBtn, Sheet, Stepper, Toggle, moved, useSort } from '../ui.js';
import { cx, uid } from '../lib/util.js';

const WAYS = [['named', 'Breakfast, lunch, dinner'], ['numbered', 'Meal 1, Meal 2, Meal 3', 'Numbers instead of names, as many as you need'], ['polish', 'Śniadanie, II śniadanie, obiad, podwieczorek, kolacja'], ['one', 'One list for the whole day', 'Nothing to sort into'], ['own', 'Your own', 'Your names, in your order']];

export const SnackSwitch = () => html`<${Toggle} on=${M.hasSnacks()} onChange=${M.setSnacks} title="Snacks section" sub="A separate place for what you eat between meals." />`;

export function MealSetup() {
  S.useData();
  const { meals, mealStyle, mealSets, mealNames } = S.settings(), was = useRef({ meals, mealStyle, mealSets, mealNames }); nav.useAsk([meals, M.mealStyle()], () => S.setSetting(was.current));
  const style = M.mealStyle(), list = M.mainMeals(), own = style === 'own', all = S.settings().meals, sort = useSort(list.length, (a, b) => M.setMainMeals(moved(list, a, b)));
  const field = (m, i) => html`<input type="text" id=${`meal-${i}`} aria-label=${`Name of section ${i + 1}`} value=${m.name} maxlength="40" autocomplete="off" onChange=${e => { const v = e.target.value.trim(); if (v) M.renameMeal(m.id, v); else e.target.value = m.name; }} />`;
  return html`<${Sheet} title="Your meals" tall foot=${html`<${Btn} cls="full" onClick=${() => nav.back()}>Done<//>`}>
    <p class="soft">How do you split your day? What you logged so far stays, and moves along where it can.</p>
    <div class="pick ways" role="radiogroup" aria-label="How your day is split">${WAYS.map(([v, t, sub]) => html`<button type="button" role="radio" key=${v} aria-checked=${style === v} onClick=${() => style !== v && M.setMealStyle(v)}><span class="grow">${t}${sub && html`<span class="soft small">${sub}</span>`}</span></button>${v === 'numbered' && style === v && html`<div class="f side sub"><span>Meals a day</span><${Stepper} label="Meals a day" id="meal-count" value=${list.length} min=${1} max=${12} onChange=${M.setMealCount} /></div><p class="small soft sub">A day can have more. Once the last one has something in it, the next number shows up.</p>`}`)}</div>
    <div style="margin-top:14px;border-top:1px solid var(--line)"><${SnackSwitch} /></div>
    <h3 style="margin-top:20px">Names</h3><p class="small soft">${own ? 'Drag to change the order.' : 'Change any of them, for example to “After training”.'} If you take a section away, what you logged there stays on its days.</p>
    <ul class="mnames" ref=${sort.box}>${list.map((m, i) => html`<li key=${m.id} data-sort class=${cx(sort.drag?.i === i && 'drag')} style=${sort.style(i)}>${own && html`<${Handle} label=${`Move ${m.name}`} ...${sort.handle(i)} />`}${field(m, i)}${own && html`<${IconBtn} n="close" label=${`Remove ${m.name}`} disabled=${list.length < 2} onClick=${() => { const was = list; M.setMainMeals(list.filter(x => x.id !== m.id)); nav.toast(`${m.name} removed.`, ['Undo', () => M.setMainMeals(was)]); }} />`}</li>`)}
      ${M.hasSnacks() && html`<li key="snacks" class=${own ? 'last' : ''}>${field(all.find(m => m.id === 'snacks'), list.length)}</li>`}</ul>
    ${own && list.length < 12 && html`<div class="gap"><${Btn} kind="mat" cls="sm" icon="plus" onClick=${() => M.setMainMeals([...list, { id: uid('me'), name: `Meal ${list.length + 1}` }])}>Add a section<//></div>`}<//>`;
}
