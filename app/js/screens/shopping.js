// The shopping list. Ticked things stay where they are for a moment, so a slip of the finger is easy to take back.
import { html, useEffect, useRef, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as F from '../lib/food.js';
import * as nav from '../nav.js';
import { Btn, Icon, IconBtn, Sheet, Top, openMenu } from '../ui.js';
import { RangeCal, datesIn, nextDays, spanText } from '../calendar.js';
import { AISLES, CATS } from '../data/nutrients.js';
import { cx, parseNum, plural, trim, uid } from '../lib/util.js';
import { addToList } from './recipes.js';
import { scanFood } from './scan.js';
import { dayMark } from './move.js';
import * as phone from '../phone.js';
import * as P from '../lib/prices.js';
import { ListCost, itemCost } from './prices.js';

export const GRACE = 3000;                                                       // How long ticked things wait after your last tap
const FOLD = 320;
const pretty = x => { if (x.g == null) return x.note || ''; const f = S.foodById(x.f), p = f?.por?.[0], whole = ['medium', 'large', 'small', 'piece', 'can', 'pack', 'tub', 'whole', 'roll', 'cube', 'bar', 'bunch', 'ball', 'clove'], n = p && whole.includes(p[0]) ? x.g / p[1] : 0, w = x.g >= 1000 ? `${trim(x.g / 1000, 2)} ${f?.u === 'ml' ? 'l' : 'kg'}` : `${Math.round(x.g < 20 ? Math.ceil(x.g) : x.g)} ${f?.u === 'ml' ? 'ml' : 'g'}`; return f?.u === 'pc' ? plural(Math.ceil(x.g), p?.[0] || 'piece') : n >= 0.4 && n < 60 ? `${F.amount(Math.ceil(n - 0.05), p[0])} (${w})` : w; };
const parts = x => pretty(x).replace(/\)$/, '').split(' (');
const listText = l => AISLES.map(c => [c, l.filter(x => (x.cat || 'other') === c)]).filter(x => x[1].length).map(([c, xs]) => `${CATS[c][0]}\n${xs.map(x => `- ${x.name}${pretty(x) ? `: ${pretty(x)}` : ''}`).join('\n')}`).join('\n\n');
// Fits a scanned product to something on the list: the product itself, or the kind of food it is.
const onList = (f, list) => list.find(x => x.f === f.id) || list.find(x => x.f && (x.f === f.kind || S.foodById(x.f)?.kind === f.id)) || list.find(x => x.f && f.kind && S.foodById(x.f)?.kind === f.kind);

export function Shopping() {
  S.useData();
  // held: what was tapped just now, with the part of the list it is still shown in. Every tap starts the wait again for all of them, so nothing moves while you're at it.
  const [held, setHeld] = useState({}), [turn, setTurn] = useState(0), [going, setGoing] = useState(false), [leave, setLeave] = useState([]), timer = useRef(), since = useRef(Date.now() - 900), [t, set] = useState(''), box = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  const all = S.shopping(), inBasket = x => (held[x.id] ? held[x.id].basket : !!x.done), open = all.filter(x => !inBasket(x)), done = all.filter(inBasket).sort((a, b) => (b.doneAt || 0) - (a.doneAt || 0)), got = all.filter(x => x.done).length;
  const settle = () => { setGoing(true); timer.current = setTimeout(() => { since.current = Date.now(); setHeld({}); setGoing(false); }, FOLD); };
  const tick = x => {
    const now = going ? {} : { ...held }; if (now[x.id]) delete now[x.id]; else now[x.id] = { basket: inBasket(x) };
    navigator.vibrate?.(x.done ? 6 : 12); S.save('shopping', { ...x, done: !x.done, doneAt: x.done ? null : Date.now() }); setGoing(false); setHeld(now); setTurn(n => n + 1);
    clearTimeout(timer.current); if (Object.keys(now).length) timer.current = setTimeout(settle, GRACE);
  };
  // Folds rows away first, then removes them.
  const drop = (list, text) => { setLeave(list.map(x => x.id)); setTimeout(() => { S.removeMany('shopping', list.map(x => x.id)); setLeave([]); nav.toast(text, ['Undo', () => { since.current = Date.now() - 50; S.saveMany('shopping', list.map(x => ({ ...x, seen: Date.now() }))); }]); }, FOLD); };
  const put = (name = t.trim(), f) => { if (!name) return; const y = f || S.visible('foods', S.foods()).find(y => [y.name, y.pl].some(z => z?.toLowerCase() === name.toLowerCase())); S.save('shopping', { id: uid('s'), name, cat: y?.cat || 'other', done: false, at: Date.now() }); set(''); };
  const scan = () => scanFood(id => { const f = S.foodById(id), x = onList(f, S.shopping().filter(y => !y.done)); if (x) { tick(x); nav.toast(`${x.name} ticked off.`); } else nav.toast(`${F.label(f)} isn't on the list.`, ['Add it', () => put(F.label(f), f)]); }, 'Scan to tick it off');
  const send = async () => { const text = listText(all.filter(x => !x.done)); if (phone.android) { phone.sendText('Shopping list', text); return; } try { if (navigator.share) { await navigator.share({ title: 'Shopping list', text }); return; } } catch (e) { if (e.name === 'AbortError') return; } try { await navigator.clipboard.writeText(text); nav.toast('List copied.'); } catch (e) { nav.toast("Couldn't share the list here."); } };
  const more = () => openMenu('Shopping list', [got < all.length && ['share', 'Send or copy the list', send], got < all.length && ['box', 'Export it for GymTracker', () => nav.sheet('share', { pick: { shopping: true }, title: 'Shopping list' })], got > 0 && ['check', `Remove the ${plural(got, 'ticked item')}`, () => drop(all.filter(x => x.done), 'Removed.')], all.length > 0 && ['trash', 'Empty the list', () => drop(all, 'List emptied.'), true]]);
  const line = x => { const h = held[x.id], p = pretty(x) ? parts(x) : null, fresh = Math.max(x.at, x.doneAt || 0, x.seen || 0) > since.current - FOLD - 200; return html`<li key=${x.id} class=${cx('fold', ((h && going) || leave.includes(x.id)) && 'go', !h && fresh && 'new')}><div class="rowx"><button type="button" class=${cx('row', 'shop', x.done && 'done')} role="checkbox" aria-checked=${!!x.done} onClick=${() => tick(x)}><span class="ok"><${Icon} n="check" s=${18} />${h && !going && html`<svg class="ring" key=${turn} viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18.2" pathLength="100" /></svg>`}</span><b class="grow"><span>${x.name}</span>${itemCost(x) != null && html`<small class="soft">${P.money(itemCost(x))}</small>`}</b></button><button type="button" class="amt shop" aria-label=${`Change ${x.name}`} onClick=${() => nav.sheet('shop-item', { id: x.id })}>${p ? p.map((v, i) => (i ? html`<span>${v}</span>` : html`<b>${v}</b>`)) : html`<${Icon} n="more" s=${20} />`}</button></div></li>`; };
  const away = l => l.every(x => (held[x.id] && going) || leave.includes(x.id)), all100 = all.length > 0 && got === all.length;
  return html`<div class="screen"><${Top} title=""><${IconBtn} n="scan" label="Scan to tick off" onClick=${scan} />${all.length > 0 && html`<${IconBtn} n="share" label="Send or copy the list" onClick=${send} /><${IconBtn} n="more" label="More" onClick=${more} />`}<//><h1 class="title">Shopping list</h1>
    ${all.length > 0 && html`<div class="pad basket"><p role="status"><b>${all100 ? "That's everything" : `${got} of ${all.length}`}</b>${all100 ? '' : ' in the basket'}</p><span class="track"><i style=${{ width: (got / all.length) * 100 + '%' }}></i></span><${ListCost} list=${all} /></div>`}
    <div class="pad" style="padding-top:12px"><form class="flex" style="gap:8px" onSubmit=${e => { e.preventDefault(); put(); box.current?.focus(); }}><input type="text" id="shop-new" ref=${box} value=${t} placeholder="Add anything" aria-label="Add an item" autocomplete="off" enterkeyhint="done" onInput=${e => set(e.target.value)} /><${Btn} disabled=${!t.trim()} onClick=${() => { put(); box.current?.focus(); }}>Add<//></form>
      ${S.feature('planner') && html`<div class="gap"><${Btn} kind="mat" cls="full" icon="today" onClick=${() => nav.sheet('fill-list')}>Collect from the meal plan<//></div>`}</div>
    ${!all.length && html`<p class="empty pad">The list is empty. Type things in, collect them from your meal plan, or add a recipe's ingredients from its page.</p>`}
    ${AISLES.map(c => { const l = open.filter(x => (x.cat || 'other') === c); return l.length > 0 && html`<div class=${cx('fold', away(l) && 'go')} key=${c}><div><section class="sec"><header><h2>${CATS[c][0]}</h2></header><ul>${l.map(line)}</ul></section></div></div>`; })}
    ${done.length > 0 && html`<div class=${cx('fold', away(done) && 'go')} key="basket"><div><section class="sec"><header><h2>In the basket</h2><button type="button" class="link small" onClick=${() => drop(all.filter(x => x.done), 'Basket cleared.')}>Clear</button></header><ul>${done.map(line)}</ul></section></div></div>`}</div>`;
}
export function ShopItem({ id }) {
  const x = S.shopping().find(y => y.id === id), [d, set] = useState({ name: x?.name || '', amount: x?.g != null ? trim(x.g, 0) : x?.note || '', cat: x?.cat || 'other' }), food = x?.g != null; nav.useAsk(d); if (!x) return null;
  const save = () => nav.back(() => S.save('shopping', { ...x, name: d.name.trim() || x.name, cat: d.cat, ...(food ? { g: parseNum(d.amount) || x.g } : { note: d.amount.trim() }) }));
  return html`<${Sheet} title="Change item" right=${html`<${IconBtn} n="trash" label="Remove" onClick=${() => nav.back(() => { S.remove('shopping', id); nav.toast(`${x.name} removed.`, ['Undo', () => S.save('shopping', x)]); })} />`} foot=${html`<${Btn} cls="full" onClick=${save}>Save<//>`}><label class="f" style="margin-top:0"><span>Item</span><input type="text" id="shop-name" value=${d.name} onInput=${e => set({ ...d, name: e.target.value })} /></label><label class="f"><span>Amount${food ? ` in ${S.foodById(x.f)?.u === 'ml' ? 'ml' : 'g'}` : ''}</span><input type="text" id="shop-amount" inputmode=${food ? 'decimal' : 'text'} value=${d.amount} onInput=${e => set({ ...d, amount: e.target.value })} /></label>${S.feature('prices') && x.f && S.foodById(x.f) && html`<div class="f side"><span>Price</span><${Btn} kind="mat" cls="sm" onClick=${() => nav.sheet('price', { id: x.f })}>${P.priceOf(x.f) ? `${P.money(P.priceOf(x.f)[0])} for ${P.forText(S.foodById(x.f), P.priceOf(x.f)[1], P.priceOf(x.f)[2])}` : 'Add a price'}<//></div>`}
    <fieldset class="f"><legend>Where in the shop</legend><div class="chips wrap" style="margin:0;padding:0" role="radiogroup" aria-label="Where in the shop">${AISLES.map(c => html`<button type="button" class="chip" role="radio" key=${c} aria-checked=${d.cat === c} onClick=${() => set({ ...d, cat: c })}>${CATS[c][0]}</button>`)}</div></fieldset><//>`;
}
// Everything the planned meals need, recipes taken apart into ingredients. Nobody buys the food of a restaurant in a shop.
export function needs(dates) {
  const sum = new Map(), put = (id, grams) => { const [f, g] = F.toBuy(id, grams); sum.set(f, (sum.get(f) || 0) + g); };
  const texts = new Set();
  for (const d of dates) for (const e of S.mealsOn(d)) { if (!e.plan) continue; if (e.f) put(e.f, e.g); else if (e.r && S.recipe(e.r)) { const r = S.recipe(e.r), k = e.g / (F.recipeInfo(r).g || 1); for (const i of r.items) if (i.f) put(i.f, F.itemG(i) * k); else texts.add(i.text); } }
  return [...[...sum].filter(([f]) => !F.isWater({ f }) && S.foodById(f)?.src !== 'r').map(([f, g]) => ({ f, g })), ...[...texts].map(t => ({ t }))];
}
export function FillList({ span }) {
  S.useData();
  const [v, set] = useState(() => span || nextDays(7)), days = datesIn(v), [off, setOff] = useState([]), aisle = x => (x.f ? AISLES.indexOf(S.foodById(x.f)?.cat) : 99), id = x => x.f || x.t, list = needs(days).sort((a, b) => aisle(a) - aisle(b)), take = list.filter(x => !off.includes(id(x))), old = S.shopping().filter(x => x.from === 'plan' && !x.done), meals = days.flatMap(d => S.mealsOn(d)).filter(e => e.plan).length;
  const go = () => nav.back(() => { S.removeMany('shopping', old.map(x => x.id)); addToList(take, 'plan'); nav.toast(`${plural(take.length, 'item')} on the list.`); });
  return html`<${Sheet} title="Collect from the meal plan" tall foot=${html`<${Btn} cls="full" disabled=${!take.length} onClick=${go}>${take.length ? `Put ${plural(take.length, 'item')} on the list` : list.length ? 'Nothing selected' : 'Nothing planned on these days'}<//>`}>
    <${RangeCal} value=${v} onChange=${set} mark=${dayMark} quick label="Days to shop for" />
    ${list.length ? html`<h3 style="margin-top:20px">You'll need</h3><p class="small soft">For ${plural(meals, 'planned item')}. Untick what you have at home.${old.length ? ' What came from the plan before is replaced.' : ''}</p>
      <ul>${list.map(x => { const yes = !off.includes(id(x)); return html`<li key=${id(x)}><button type="button" class=${cx('row', 'shop', !yes && 'done')} role="checkbox" aria-checked=${yes} onClick=${() => setOff(yes ? [...off, id(x)] : off.filter(y => y !== id(x)))}><span class="ok"><${Icon} n="check" s=${18} /></span><span class="grow"><b><span>${x.t || F.label(S.foodById(x.f)) || 'Food'}</span></b>${x.f && html`<span class="s">${pretty(x)}</span>`}</span></button></li>`; })}</ul>` : html`<p class="empty">Nothing is planned for ${spanText(v)}. Slide the window over the days you want to shop for, or plan a few meals first.</p>`}<//>`;
}
