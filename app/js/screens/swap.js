// Swapping a food: others of the same kind, each with the amount that holds the same calories or the same protein.
import { html, useMemo, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as F from '../lib/food.js';
import * as nav from '../nav.js';
import { matched, similarFoods, whole } from '../lib/swaps.js';
import { Btn, Row, Sec, Seg, Sheet } from '../ui.js';
import { FoodThumb } from '../food-ui.js';
import { big } from '../lib/util.js';
import { ProductRow } from './foods.js';

let last = 'kcal';                                                               // What was matched last time, until the app is closed
const idOf = o => (o.serves ? { r: o.id } : { f: o.id });
// food: what to swap, or a recipe seen as a food. g: how much of it. onPick gets the other one, as { f } or { r }, and its amount.
export function SwapSheet({ food, g, skip, recipes, onPick }) {
  S.useData();
  const [by, setBy] = useState(last), [all, setAll] = useState(false);
  const n = F.nutOf(food, g), s = useMemo(() => similarFoods(food, { skip }), [food]), fit = l => l.map(x => ({ ...x, a: matched(x.f, food, g, by) })).filter(x => x.a), known = fit(s.known), more = fit(s.more), take = (o, a) => nav.back(() => onPick(idOf(o), a));
  const line = x => { const m = F.nutOf(x.f, F.toG(x.f, x.a.q, x.a.u)); return html`<li key=${x.o.id}><${Row} onClick=${() => take(x.o, x.a)} left=${html`<${FoodThumb} f=${x.o} small />`} title=${x.o.name} sub=${html`${x.o.brand && html`<b class="brand">${x.o.brand}</b>, `}${Math.round(m.p || 0)} g protein${F.inShare(x.f.n)}`} right=${html`<span class="amt"><b>${F.amount(x.a.q, x.a.u)}</b><span>${big(m.kcal || 0)} kcal</span></span>`} /></li>`; };
  // Anything else: with the amount matched in the same way, or the usual one where that makes no sense
  const other = () => nav.sheet('pick-food', { title: `Instead of ${F.label(food)}`, recipes, onPick: v => { const x = typeof v === 'string' ? { f: v } : v, o = x.r ? F.recipeFood(S.recipe(x.r)) : S.foodById(x.f), a = matched(o, food, g, by) || F.startAmount(o); nav.back(() => onPick(x, { q: a.q, u: a.u })); } });
  return html`<${Sheet} title=${`Swap ${F.label(food)}`} tall foot=${html`<${Btn} kind="line" cls="full" onClick=${other}>Something else<//>`}>
    <p class="soft" style="margin-bottom:12px">${F.amountLong(food, g, food.u || 'g')}: ${big(n.kcal || 0)} kcal, ${Math.round(n.p || 0)} g protein${F.inShare(food.n)}. The amounts below hold the same ${by === 'p' ? 'protein' : 'calories'}${[...known, ...more].some(x => whole(x.f)) ? ', or come close where a restaurant sells whole portions' : ''}.</p>
    <${Seg} label="Match" value=${by} onChange=${v => { last = v; setBy(v); }} options=${[['kcal', 'Same calories'], ['p', 'Same protein']]} />
    ${known.length > 0 && html`<h3 class="lh">You had these before</h3><ul>${known.slice(0, all ? 60 : 8).map(line)}</ul>`}
    ${more.length > 0 && html`<h3 class="lh">${known.length ? 'New to you' : 'Similar'}</h3><ul>${more.slice(0, all ? 60 : 12).map(line)}</ul>`}
    ${!all && (known.length > 8 || more.length > 12) && html`<button type="button" class="link small gap" onClick=${() => setAll(true)}>Show more</button>`}
    ${!known.length && !more.length && html`<p class="empty">Nothing close enough. Pick something else instead.</p>`}<//>`;
}
// On the page of a food: the closest ones, and all of them with matched amounts
export function SimilarFoods({ f, g }) {
  const l = useMemo(() => { const s = similarFoods(f); return [...s.known, ...s.more]; }, [f]), open = x => nav.go(x.r ? 'recipe' : 'food', { id: x.r || x.f }); if (!l.length) return null;
  return html`<${Sec} title="Similar foods"><ul>${l.slice(0, 4).map(x => html`<li key=${x.o.id}><${ProductRow} o=${x.o} /></li>`)}</ul>${l.length > 4 && html`<button type="button" class="link small" onClick=${() => nav.sheet('swap', { food: f, g, onPick: open })}>All ${l.length}</button>`}<//>`;
}
