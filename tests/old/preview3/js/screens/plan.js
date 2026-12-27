// The meal plan for a week and the shopping list that comes out of it.
import { html, useRef, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as F from '../lib/food.js';
import * as nav from '../nav.js';
import { Btn, Chip, Icon, IconBtn, Sec, Sheet, Stepper, Top, openMenu } from '../ui.js';
import { AmountPick, MiniBar } from '../food-ui.js';
import { AISLES, CATS } from '../data/nutrients.js';
import { addDays, big, cx, fmtLong, fmtShort, fromYmd, parseNum, plural, trim, uid, weekStart, ymd } from '../lib/util.js';
import { add, copyAll, dayTitle, eat, openDay } from './food.js';
import { addToList } from './recipes.js';

let week = 0;
const range = d => { const a = weekStart(d), b = addDays(a, 6); return `${a.getMonth() === b.getMonth() ? a.getDate() : fmtShort(a)} to ${fmtShort(b)}`; };
const name = d => fromYmd(d).toLocaleDateString('en-GB', { weekday: 'long' });
export function Plan() {
  const [, draw] = useState(0), go = n => { week = n; draw(x => x + 1); }, first = addDays(weekStart(), week * 7), days = Array.from({ length: 7 }, (_, i) => ymd(addDays(first, i))), today = ymd(), before = Array.from({ length: 7 }, (_, i) => ymd(addDays(first, i - 7))), prev = before.flatMap(d => S.mealsOn(d)), left = S.shopping().filter(x => !x.done).length, planned = days.flatMap(d => S.mealsOn(d)).filter(e => e.plan);
  const copyWeek = async () => { const made = before.flatMap((d, i) => (days[i] >= today ? S.mealsOn(d).map(e => F.copyTo(e, days[i], e.meal, true)) : [])); if (!made.length) { nav.toast('Nothing to copy into the days that are left.'); return; } S.saveMany('meals', made); nav.toast(`${plural(made.length, 'item')} planned.`, ['Undo', () => S.removeMany('meals', made.map(e => e.id))]); };
  return html`<div class="dayhead"><${IconBtn} n="left" label="Previous week" onClick=${() => go(week - 1)} /><p class="grow"><b>${week === 0 ? 'This week' : week === 1 ? 'Next week' : week === -1 ? 'Last week' : `Week of ${fmtShort(first)}`}</b><span class="soft small">${range(first)}</span></p><${IconBtn} n="right" label="Next week" onClick=${() => go(week + 1)} /></div>
    <div class="pad btns"><${Btn} kind="line" icon="cart" onClick=${() => nav.go('shopping')}>${left ? `Shopping (${left})` : 'Shopping list'}<//>${prev.length > 0 && week >= 0 && html`<${Btn} kind="mat" icon="copy" onClick=${copyWeek}>Copy last week<//>`}</div>
    ${!planned.length && week >= 0 && html`<p class="pad soft gap">Add meals to the days ahead. They wait in your log until you mark them as eaten, and the shopping list can collect everything you need.</p>`}
    ${days.filter(d => d >= today).map(d => html`<${PlanDay} key=${d} d=${d} today=${today} />`)}
    ${days.some(d => d < today && S.mealsOn(d).length) && html`${week === 0 && html`<h3 class="pad" style="margin-top:34px;font-size:17px">Earlier this week</h3>`}${days.filter(d => d < today).reverse().map(d => html`<${PlanDay} key=${d} d=${d} today=${today} />`)}`}`;
}
function PlanDay({ d, today }) {
  const t = F.dayTotals(d), g = F.targets(d), past = d < today, n = past ? t.n : F.totals(t.list).n, list = past ? t.eaten : t.list, more = () => openMenu(`${name(d)}, ${fmtShort(fromYmd(d))}`, [
    ...S.settings().meals.map(m => ['plus', `Add to ${m.name.toLowerCase()}`, () => add(d, m.id, d === today)]), t.list.length > 0 && ['copy', 'Copy this day to other days', () => nav.sheet('copy-day', { date: d })]]);
  if (past && !list.length) return null;
  return html`<section class=${cx('sec', 'pday', past && 'past')}><header><button type="button" class="grow" onClick=${() => openDay(d)}><h2>${d === today ? 'Today' : name(d)} <small>${fmtShort(fromYmd(d))}</small></h2></button>${n.kcal > 0 && html`<span class="soft small nowrap">${big(n.kcal)} kcal, ${Math.round(n.p)} g protein</span>`}${!past && html`<${IconBtn} n="plus" label=${`Add to ${name(d)}`} onClick=${more} />`}</header>
    ${n.kcal > 0 && html`<${MiniBar} n=${n} target=${g.kcal || 2200} />`}
    ${list.length > 0 && html`<dl class="pl">${F.mealsList(d).map(m => { const l = list.filter(e => F.inMeal(e, m.id)); return l.length > 0 && html`<dt>${m.name}</dt><dd>${l.map((e, i) => html`<span key=${e.id} class=${e.plan ? '' : 'eaten'}>${i ? ', ' : ''}${F.entryName(e)}</span>`)}</dd>`; })}</dl>`}</section>`;
}

// ---------- Sheets for moving meals around ----------
const nextDays = (n, from = ymd()) => Array.from({ length: n }, (_, i) => ymd(addDays(fromYmd(from), i)));
const chipDay = d => { const t = dayTitle(d); return t === 'Today' || t === 'Tomorrow' ? t : fromYmd(d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric' }); };
export function CopyDay({ date }) {
  const list = S.mealsOn(date), [on, set] = useState([]), [skip, setSkip] = useState([]), here = list.filter(e => !skip.includes(e.meal)), meals = F.mealsList(date).filter(m => list.some(e => F.inMeal(e, m.id)));
  const go = () => nav.back(() => { const made = on.flatMap(d => here.map(e => F.copyTo(e, d, e.meal, d === ymd()))); S.saveMany('meals', made); nav.toast(`Copied to ${plural(on.length, 'day')}.`, ['Undo', () => S.removeMany('meals', made.map(e => e.id))]); });
  return html`<${Sheet} title="Copy this day" foot=${html`<${Btn} cls="full" disabled=${!on.length || !here.length} onClick=${go}>${on.length ? `Copy to ${plural(on.length, 'day')}` : 'Choose the days'}<//>`}>
    <h3>To</h3><div class="chips wrap" style="margin-inline:0;padding:0">${nextDays(15).filter(d => d !== date).map(d => html`<${Chip} key=${d} on=${on.includes(d)} onClick=${() => set(on.includes(d) ? on.filter(x => x !== d) : [...on, d])}>${chipDay(d)}<//>`)}</div>
    ${meals.length > 1 && html`<h3 style="margin-top:20px">Meals</h3><div class="chips wrap" style="margin-inline:0;padding:0">${meals.map(m => html`<${Chip} key=${m.id} on=${!skip.includes(m.id)} onClick=${() => setSkip(skip.includes(m.id) ? skip.filter(x => x !== m.id) : [...skip, m.id])}>${m.name}<//>`)}</div>`}
    <p class="small soft gap">Copies are planned meals. Mark them as eaten when the day comes.</p><//>`;
}
// Earlier versions of one meal, newest first.
export function CopyMeal({ date, meal }) {
  const by = new Map(); for (const e of S.allMeals().values()) if (e.meal === meal && !e.plan && e.date !== date) by.set(e.date, [...(by.get(e.date) || []), e]);
  const list = [...by].sort((a, b) => (a[0] < b[0] ? 1 : -1)).slice(0, 30);
  return html`<${Sheet} title=${`Copy ${F.mealName(meal).toLowerCase()}`} tall>${list.length ? html`<ul>${list.map(([d, l]) => { const n = F.totals(l).n; return html`<li key=${d}><button type="button" class="row" onClick=${() => nav.back(() => copyAll(l.sort((a, b) => a.at - b.at), date, meal))}><span class="grow"><b>${dayTitle(d) || fmtLong(fromYmd(d))}</b><span class="s">${l.map(F.entryName).join(', ')}</span></span><span class="amt"><b>${big(n.kcal)}<small> kcal</small></b><span>${Math.round(n.p)} g protein</span></span></button></li>`; })}</ul>` : html`<p class="empty">Nothing logged here on other days yet.</p>`}<//>`;
}
export function PlanItem({ r }) {
  const food = F.recipeFood(S.recipe(r)), [q, setQ] = useState(1), [on, set] = useState([]), h = new Date().getHours(), tags = S.recipe(r).tags || [], meals = S.settings().meals, [m, setM] = useState(() => (tags.includes('breakfast') ? meals[0] : tags.includes('snack') ? meals[meals.length - 1] : meals[Math.min(2, meals.length - 1)]).id);
  const go = () => nav.back(() => { const made = on.map(d => F.entry({ date: d, meal: m, r, q, u: 'portion', plan: true })); S.saveMany('meals', made); nav.toast(`Planned for ${plural(on.length, 'day')}.`, ['Undo', () => S.removeMany('meals', made.map(e => e.id))]); });
  return html`<${Sheet} title="Plan it" foot=${html`<${Btn} cls="full" disabled=${!on.length || !(q > 0)} onClick=${go}>${on.length ? `Plan for ${plural(on.length, 'day')}` : 'Choose the days'}<//>`}><p class="soft">${food.name}</p>
    <div style="margin-top:12px"><${AmountPick} f=${{ ...food, por: [['portion', food.por[0][1]]] }} q=${q} u="portion" onChange=${v => setQ(v)} /></div>
    <h3 style="margin-top:18px">Days</h3><div class="chips wrap" style="margin-inline:0;padding:0">${nextDays(14).slice(h > 20 ? 1 : 0).map(d => html`<${Chip} key=${d} on=${on.includes(d)} onClick=${() => set(on.includes(d) ? on.filter(x => x !== d) : [...on, d])}>${chipDay(d)}<//>`)}</div>
    <h3 style="margin-top:18px">Meal</h3><div class="chips wrap" style="margin-inline:0;padding:0" role="radiogroup" aria-label="Meal">${meals.map(x => html`<button type="button" class="chip" role="radio" key=${x.id} aria-checked=${m === x.id} onClick=${() => setM(x.id)}>${x.name}</button>`)}</div><//>`;
}

// ---------- Shopping list ----------
const pretty = x => { if (x.g == null) return x.note || ''; const f = S.foodById(x.f), p = f?.por?.[0], whole = ['medium', 'large', 'small', 'piece', 'can', 'pack', 'tub', 'whole', 'roll', 'cube', 'bar', 'bunch', 'ball', 'clove'], n = p && whole.includes(p[0]) ? x.g / p[1] : 0, w = x.g >= 1000 ? `${trim(x.g / 1000, 2)} ${f?.u === 'ml' ? 'l' : 'kg'}` : `${Math.round(x.g < 20 ? Math.ceil(x.g) : x.g)} ${f?.u === 'ml' ? 'ml' : 'g'}`; return f?.u === 'pc' ? plural(Math.ceil(x.g), p?.[0] || 'piece') : n >= 0.4 && n < 60 ? `${F.amount(Math.ceil(n - 0.05), p[0])} (${w})` : w; };
const parts = x => pretty(x).replace(/\)$/, '').split(' (');
const listText = l => AISLES.map(c => [c, l.filter(x => (x.cat || 'other') === c)]).filter(x => x[1].length).map(([c, xs]) => `${CATS[c][0]}\n${xs.map(x => `- ${x.name}${pretty(x) ? `: ${pretty(x)}` : ''}`).join('\n')}`).join('\n\n');
export function Shopping() {
  S.useData();
  const all = S.shopping(), open = all.filter(x => !x.done), done = all.filter(x => x.done), [t, set] = useState(''), box = useRef(), tick = x => S.save('shopping', { ...x, done: !x.done });
  const put = () => { const v = t.trim(); if (!v) return; const f = S.visible('foods', S.foods()).find(y => [y.name, y.pl].some(z => z?.toLowerCase() === v.toLowerCase())); S.save('shopping', { id: uid('s'), name: v, cat: f?.cat || 'other', done: false, at: Date.now() }); set(''); box.current?.focus(); };
  const send = async () => { const text = listText(open); try { if (navigator.share) { await navigator.share({ title: 'Shopping list', text }); return; } } catch (e) { if (e.name === 'AbortError') return; } try { await navigator.clipboard.writeText(text); nav.toast('List copied.'); } catch (e) { nav.toast("Couldn't share the list here."); } };
  const more = () => openMenu('Shopping list', [open.length > 0 && ['share', 'Send or copy the list', send], done.length > 0 && ['check', `Remove the ${plural(done.length, 'ticked item')}`, () => S.removeMany('shopping', done.map(x => x.id))], all.length > 0 && ['trash', 'Empty the list', () => { S.removeMany('shopping', all.map(x => x.id)); nav.toast('List emptied.', ['Undo', () => S.saveMany('shopping', all)]); }, true]]);
  const line = x => html`<li key=${x.id}><div class="rowx"><button type="button" class=${cx('row', 'shop', x.done && 'done')} role="checkbox" aria-checked=${x.done} onClick=${() => tick(x)}><span class="ok">${x.done && html`<${Icon} n="check" s=${18} />`}</span><b class="grow">${x.name}</b></button><button type="button" class="amt shop" aria-label=${`Change ${x.name}`} onClick=${() => nav.sheet('shop-item', { id: x.id })}>${pretty(x) ? parts(x).map((t, i) => (i ? html`<span>${t}</span>` : html`<b>${t}</b>`)) : html`<${Icon} n="more" s=${20} />`}</button></div></li>`;
  return html`<div class="screen"><${Top} title="">${all.length > 0 && html`<${IconBtn} n="share" label="Send or copy the list" onClick=${send} /><${IconBtn} n="more" label="More" onClick=${more} />`}<//><h1 class="title">Shopping list</h1>
    <div class="pad" style="padding-top:8px"><form class="flex" style="gap:8px" onSubmit=${e => { e.preventDefault(); put(); }}><input type="text" id="shop-new" ref=${box} value=${t} placeholder="Add anything" aria-label="Add an item" autocomplete="off" enterkeyhint="done" onInput=${e => set(e.target.value)} /><${Btn} disabled=${!t.trim()} onClick=${put}>Add<//></form>
      ${S.feature('planner') && html`<div class="gap"><${Btn} kind="mat" cls="full" icon="today" onClick=${() => nav.sheet('fill-list')}>Collect from the meal plan<//></div>`}</div>
    ${!all.length && html`<p class="empty pad">The list is empty. Type things in, collect them from your meal plan, or add a recipe's ingredients from its page.</p>`}
    ${AISLES.map(c => { const l = open.filter(x => (x.cat || 'other') === c); return l.length > 0 && html`<${Sec} key=${c} title=${CATS[c][0]}><ul>${l.map(line)}</ul><//>`; })}
    ${done.length > 0 && html`<${Sec} title="In the basket" right=${html`<button type="button" class="link small" onClick=${() => S.removeMany('shopping', done.map(x => x.id))}>Clear</button>`}><ul>${done.map(line)}</ul><//>`}</div>`;
}
export function ShopItem({ id }) {
  const x = S.shopping().find(y => y.id === id), [d, set] = useState({ name: x?.name || '', amount: x?.g != null ? trim(x.g, 0) : x?.note || '', cat: x?.cat || 'other' }), food = x?.g != null; if (!x) return null;
  const save = () => nav.back(() => S.save('shopping', { ...x, name: d.name.trim() || x.name, cat: d.cat, ...(food ? { g: parseNum(d.amount) || x.g } : { note: d.amount.trim() }) }));
  return html`<${Sheet} title="Change item" right=${html`<${IconBtn} n="trash" label="Remove" onClick=${() => nav.back(() => S.remove('shopping', id))} />`} foot=${html`<${Btn} cls="full" onClick=${save}>Save<//>`}><label class="f" style="margin-top:0"><span>Item</span><input type="text" id="shop-name" value=${d.name} onInput=${e => set({ ...d, name: e.target.value })} /></label><label class="f"><span>Amount${food ? ` in ${S.foodById(x.f)?.u === 'ml' ? 'ml' : 'g'}` : ''}</span><input type="text" id="shop-amount" inputmode=${food ? 'decimal' : 'text'} value=${d.amount} onInput=${e => set({ ...d, amount: e.target.value })} /></label>
    <fieldset class="f"><legend>Where in the shop</legend><div class="chips wrap" style="margin:0;padding:0" role="radiogroup" aria-label="Where in the shop">${AISLES.map(c => html`<button type="button" class="chip" role="radio" key=${c} aria-checked=${d.cat === c} onClick=${() => set({ ...d, cat: c })}>${CATS[c][0]}</button>`)}</div></fieldset><//>`;
}
// Everything the planned meals need, recipes taken apart into ingredients.
export function needs(dates) {
  const sum = new Map(), put = (id, grams) => { const [f, g] = F.toBuy(id, grams); sum.set(f, (sum.get(f) || 0) + g); };
  const texts = new Set();
  for (const d of dates) for (const e of S.mealsOn(d)) { if (!e.plan) continue; if (e.f) put(e.f, e.g); else if (e.r && S.recipe(e.r)) { const r = S.recipe(e.r), k = e.g / (F.recipeInfo(r).g || 1); for (const i of r.items) if (i.f) put(i.f, F.itemG(i) * k); else texts.add(i.text); } }
  return [...[...sum].filter(([f]) => !F.isWater({ f })).map(([f, g]) => ({ f, g })), ...[...texts].map(t => ({ t }))];
}
export function FillList() {
  S.useData();
  const days = nextDays(14).filter(d => S.mealsOn(d).some(e => e.plan)), [on, set] = useState(() => days.slice(0, 7)), [off, setOff] = useState([]), aisle = x => (x.f ? AISLES.indexOf(S.foodById(x.f)?.cat) : 99), id = x => x.f || x.t, list = needs(on).sort((a, b) => aisle(a) - aisle(b)), take = list.filter(x => !off.includes(id(x))), old = S.shopping().filter(x => x.from === 'plan' && !x.done);
  const go = () => nav.back(() => { S.removeMany('shopping', old.map(x => x.id)); addToList(take, 'plan'); nav.toast(`${plural(take.length, 'item')} on the list.`); });
  return html`<${Sheet} title="Collect from the meal plan" tall foot=${days.length > 0 && html`<${Btn} cls="full" disabled=${!take.length} onClick=${go}>${take.length ? `Put ${plural(take.length, 'item')} on the list` : 'Nothing selected'}<//>`}>
    ${days.length ? html`<h3>Days</h3><div class="chips wrap" style="margin-inline:0;padding:0">${days.map(d => html`<${Chip} key=${d} on=${on.includes(d)} onClick=${() => set(on.includes(d) ? on.filter(x => x !== d) : [...on, d])}>${chipDay(d)}<//>`)}</div>
      <h3 style="margin-top:20px">You'll need</h3><p class="small soft">Untick what you have at home.${old.length ? ' What came from the plan before is replaced.' : ''}</p>
      <ul>${list.map(x => { const yes = !off.includes(id(x)); return html`<li key=${id(x)}><button type="button" class=${cx('row', 'shop', !yes && 'done')} role="checkbox" aria-checked=${yes} onClick=${() => setOff(yes ? [...off, id(x)] : off.filter(y => y !== id(x)))}><span class="ok">${yes && html`<${Icon} n="check" s=${18} />`}</span><span class="grow"><b>${x.t || S.foodById(x.f)?.name || 'Food'}</b>${x.f && html`<span class="s">${pretty(x)}</span>`}</span></button></li>`; })}</ul>` : html`<p class="empty">Nothing is planned for the next two weeks. Plan a few meals first, and this list writes itself.</p>`}<//>`;
}
export { Stepper, eat };
