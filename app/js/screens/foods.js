// Foods and brand products: the searchable list, one food's page, and making your own.
import { html, useEffect, useRef, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as F from '../lib/food.js';
import * as nav from '../nav.js';
import { Btn, Chip, Icon, IconBtn, Photo, Row, SearchBox, Sec, Seg, Sheet, Top, openMenu, useGrow } from '../ui.js';
import { AmountPick, EnergyBar, Facts4, FoodThumb, NutrientBar, Share, pctText } from '../food-ui.js';
import { CATS, NUTRIENTS } from '../data/nutrients.js';
import { SOURCES } from '../data/foods.js';
import { codeKey, spaced } from '../lib/codes.js';
import { ago, big, byName, cx, fold, fromYmd, parseNum, plural, trim, uid, ymd } from '../lib/util.js';
import { add, numField } from './food.js';
import { Barcodes, addCode, scanFood } from './scan.js';
import { TableButton, useTable } from './table.js';
import { PriceOfFood } from './prices.js';
import { SHOPS } from '../data/brands.js';
import { shopsText } from './shops.js';
import { SimilarFoods } from './swap.js';

// Whose product it is and how it's sold. The brand is left out when the name already starts with it.
const BrandLine = ({ o }) => { const own = F.label(o) === o.name, pack = F.packText(o) || (own ? o.kindName : ''); return html`${!own && html`<b class="brand">${o.brand}</b>`}${!own && pack ? ', ' : ''}${pack || (own ? o.brand : '')}`; };

// Other orders for a list of foods, by what is in 100 g: name, the figure to sort by, and what the row says about it
const per = o => (o.serves ? F.recipeFood(o) : o), low = v => (v == null ? 1e9 : v);
const ORDERS = { share: ['Highest protein share', o => -(F.share(per(o).n) ?? -1)], p: ['Most protein', o => -(per(o).n?.p ?? -1), o => `${F.fmtN('p', per(o).n?.p)} g protein in 100 ${per(o).u || 'g'}`], kcal: ['Fewest calories', o => low(per(o).n?.kcal), o => `${big(per(o).n?.kcal || 0)} kcal in 100 ${per(o).u || 'g'}`] };
const orders = () => Object.keys(ORDERS).filter(k => k !== 'share' || S.feature('share'));
const sorted = (list, by) => { const key = ORDERS[by][1], at = new Map(list.map(o => [o, o.u === 'pc' && by !== 'share' ? 1e9 : key(o)])); return [...list].sort((a, b) => at.get(a) - at.get(b) || byName(a, b)); };

let kept = { q: '', cat: 'all' };
// The list of foods, and recipes too when logging. onTap opens one, onQuick adds the shown amount straight away.
// "plain" leaves out brand products, for choosing what kind of food something is.
export function FoodBrowser({ browse, recipes, meal, onTap, onQuick, onCreate, added = [], plain }) {
  const [f, setF] = useState(browse ? kept : { q: '', cat: 'all' });
  const foods = S.visible('foods', S.foods()).filter(o => !plain || (!o.kind && !o.brand)), rec = recipes ? S.visible('recipes', S.recipes()).filter(r => r.items?.length) : [], q = f.q.trim(), pool = f.cat === 'recipes' ? rec : [...foods, ...(['all', 'star', 'mine'].includes(f.cat) ? rec : [])];
  const inCat = o => (f.cat === 'all' || f.cat === 'recipes' ? true : f.cat === 'star' ? o.star : f.cat === 'mine' ? S.isMine(o) : f.cat === 'brands' ? !!o.brand && (!f.brand || fold(o.brand) === fold(f.brand)) : o.cat === f.cat), here = pool.filter(inCat), use = useRef(F.lastUse()).current;              // The order stays put while you're adding things
  const look = id => (id[0] === 'f' ? S.foods().get(id.slice(2)) : recipes ? S.recipe(id.slice(2)) : null), usual = useRef(browse || plain ? [] : F.often(meal, 8)).current, by = !plain && orders().includes(f.by) ? f.by : null, freq = !q && !by && f.cat === 'all' && !browse ? usual.map(look).filter(Boolean) : [];
  const hits = q ? F.search(here, q, use) : null, list = by ? sorted(hits || here, by) : hits ? hits : f.cat === 'all' && !browse ? here.filter(o => o.top && !freq.includes(o)) : [...here].sort((a, b) => (browse ? 0 : (use.has(b.id) ? 1 : 0) - (use.has(a.id) ? 1 : 0)) || (b.star ? 1 : 0) - (a.star ? 1 : 0) || byName(a, b)), exact = q && pool.some(o => [o.name, o.pl, F.label(o)].some(n => n?.toLowerCase() === q.toLowerCase())), pl = S.settings().showPl;
  const names = f.cat === 'brands' && !f.brand && !q ? F.brands() : null, [shown, more, again] = useGrow(names ? names.length : list.length, { from: browse && kept.shown, keep: browse && (n => { kept.shown = n; }) }), set = patch => { const n = { ...f, brand: null, ...patch, shown: 40 }; setF(n); again(); if (browse) kept = n; };
  const line = o => {
    const x = o.serves ? { r: o.id } : { f: o.id }, is = o.serves ? F.recipeFood(o) : o, a = browse || plain ? F.shownAs(is) : F.startAmount(is), food = a.mix ? F.recipeFood(o, a.mix) : is, n = F.nutOf(food, F.toG(food, a.q, a.u)), count = added.filter(e => (x.f ? e.f === x.f : e.r === x.r)).length;
    return html`<li key=${o.id}><div class="rowx"><${Row} onClick=${() => onTap(x)} left=${html`<${FoodThumb} f=${o} small />`} title=${o.name} sub=${by && ORDERS[by][2] && o.u !== 'pc' ? html`${o.brand && html`<b class="brand">${o.brand}</b>, `}${ORDERS[by][2](o)}` : o.brand ? html`<${BrandLine} o=${o} />` : (a.mix && 'Your batch, with own amounts') || (pl && o.pl) || (o.serves ? 'Your recipe' : S.isMine(o) && !o.preset ? 'Your food' : CATS[o.cat]?.[0])}
      right=${html`${o.star && html`<${Icon} n="star" fill s=${15} />`}<span class="amt"><b>${n?.kcal == null ? '–' : big(n.kcal)}<small> kcal</small></b><span>${F.amount(a.q, a.u)}<${Share} n=${food.n} /></span></span>`} />${onQuick && html`<button type="button" class=${cx('ok', 'plus', count && 'on')} aria-label=${`Add ${F.amount(a.q, a.u)}, ${F.label(o)}`} onClick=${() => onQuick(x)}>${count ? (count > 1 ? html`<b>${count}</b>` : html`<${Icon} n="check" s=${20} />`) : html`<${Icon} n="plus" s=${20} />`}</button>`}</div></li>`;
  };
  const create = html`<${Row} cls="last" onClick=${() => onCreate(q)} left=${html`<span class="fthumb sm"><${Icon} n="plus" /></span>`} title=${`Create “${q}”`} sub=${list.length ? 'If none of these is it. A name is enough.' : 'Nothing found. A name is enough, values can come later.'} />`;
  const had = names ? names.filter(b => b.list.some(o => o.star || use.has(o.id))) : [], brandLine = b => html`<li key=${b.name}><${Row} onClick=${() => set({ cat: 'brands', brand: b.name })} left=${html`<${FoodThumb} f=${{ name: '', brand: b.name }} small />`} title=${b.name} sub=${b.list.length === 1 ? F.shortName(b.list[0]) : [...new Set(b.list.map(o => F.shortName(o).split(' ')[0].replace(/,$/, '')))].filter(w => w.length > 2).slice(0, 4).join(', ')} right=${html`<span class="soft small">${b.list.length}</span>`} chevron /></li>`;
  // Without a search, everyday foods are easier to scan by category, and plain foods come before the many products.
  const calm = !q && !by && !names, grouped = calm && f.cat === 'all' && !browse, groups = (grouped ? Object.keys(CATS).map(c => [CATS[c][0], list.filter(o => !o.serves && o.cat === c)]) : calm && !['star', 'mine', 'brands', 'recipes'].includes(f.cat) ? [['', list.filter(o => !o.brand)], ['Products', list.filter(o => o.brand)]] : []).filter(x => x[1].length); let left = shown;
  // A brand whose name you typed
  const typed = q.length > 1 && !plain && !by && !f.brand ? F.brands().filter(b => b.list.length > 2 && (F.brandKey(b.name).startsWith(fold(q)) || fold(SHOPS.find(s => s.brand === b.name)?.name).startsWith(fold(q)))).slice(0, 2) : [], toBrand = b => set({ q: '', cat: 'brands', brand: b.name });
  const order = () => openMenu('Sort by', [[null, q ? 'Best match first' : grouped ? 'By category' : 'A to Z'], ...orders().map(k => [k, ORDERS[k][0]])].map(([k, t]) => [k === by ? 'check' : '', t, () => set({ by: k, brand: f.brand }), false, k && k !== 'share' ? 'In 100 g or 100 ml' : k ? 'How much of the calories is protein' : undefined]));
  return html`<div class="pad" style="padding-top:12px">
    <div class="flex" style="gap:8px"><div class="grow"><${SearchBox} value=${f.q} onInput=${v => set({ q: v, ...(f.brand ? { brand: f.brand } : {}) })} placeholder=${plain ? 'Search' : 'Name or brand'} label=${recipes ? 'Search foods and recipes' : 'Search foods'} /></div>${!plain && html`<${IconBtn} n="scan" cls="scanb" s=${26} label="Scan a barcode" onClick=${() => scanFood(id => onTap({ f: id }))} />`}</div>
    <div class="chips" role="group" aria-label="Category">${[['all', 'All'], ['star', 'Favourites'], recipes && ['recipes', 'Recipes'], !plain && ['brands', 'Brands'], ['mine', 'Your own'], ...Object.entries(CATS).map(([k, c]) => [k, c[0]])].filter(Boolean).map(([v, t]) => html`<${Chip} key=${v} on=${f.cat === v} onClick=${() => set({ cat: v })}>${t}<//>`)}</div>
    ${f.brand && html`<div class="flex" style="margin:14px 0 2px"><h3 class="grow" style="font-size:19px">${f.brand}</h3><button type="button" class="link small" onClick=${() => set({ cat: 'brands' })}>All brands</button></div>`}
    ${!plain && !names && html`<div class="flex orderl"><span class="grow soft small">${q || by || f.cat !== 'all' ? plural(list.length, f.cat === 'recipes' ? 'recipe' : 'food').replace(/^\d+/, x => big(+x)) : ''}${hits?.said ? ` for “${hits.said}”` : ''}</span><button type="button" class="link small" onClick=${order}>${by ? ORDERS[by][0] : 'Sort'}</button></div>`}
    ${names && browse && html`<${Row} onClick=${() => nav.go('shops')} left=${html`<span class="fthumb sm"><${Icon} n="cart" /></span>`} title="Shops and restaurants" sub=${shopsText()} chevron />`}
    ${names ? html`${had.length > 0 && html`<h3 class="lh">You had these before</h3><ul>${had.map(brandLine)}</ul><h3 class="lh">All brands</h3>`}<ul>${names.slice(0, shown).map(brandLine)}</ul><div ref=${more}></div>` : html`
    ${typed.length > 0 && html`<ul>${typed.map(b => html`<li key=${b.name}><${Row} onClick=${() => toBrand(b)} left=${html`<${FoodThumb} f=${{ name: '', brand: b.name }} small />`} title=${b.name} sub="The whole brand" right=${html`<span class="soft small">${b.list.length}</span>`} chevron /></li>`)}</ul>`}${q && !list.length && create}
    ${freq.length > 0 && html`<h3 class="lh">${meal ? `Often at ${F.low(F.mealName(meal))}` : 'Used most'}</h3><ul>${freq.map(line)}</ul>`}
    ${groups.length ? groups.map(([t, l]) => { if (left <= 0) return null; const part = l.slice(0, left); left -= l.length; return html`${t && html`<h3 class="lh" key=${t}>${t}</h3>`}<ul>${part.map(line)}</ul>`; }) : html`<ul>${list.slice(0, shown).map(line)}</ul>`}`}<div ref=${more}></div>${!names && q && list.length > 0 && !exact && create}
    ${!names && !list.length && !q && html`<p class="empty">${f.cat === 'star' ? 'Tap the star on a food or recipe to keep it here.' : f.cat === 'mine' ? 'Foods you create show up here.' : S.showReady('foods') ? 'Nothing here yet.' : 'Only your own foods are shown.'}</p>`}
    ${browse && !q && html`<div class="gap"><${Btn} kind="line" cls="full" icon="plus" onClick=${() => onCreate('', f.brand)}>${f.cat === 'brands' ? 'New product' : 'New food'}<//></div>`}
    ${!S.showReady('foods') && html`<button type="button" class="link small" style="margin-top:14px" onClick=${() => S.setReady('foods', true)}>Show the ready-made foods</button>`}</div>`;
}
// Choosing one food for something else: a barcode, or the kind of food a product is.
export function PickFood({ title, plain, recipes, onPick }) {
  S.useData();
  return html`<${Sheet} title=${title} tall><div style="margin:0 -16px"><${FoodBrowser} plain=${plain} recipes=${recipes} onTap=${x => nav.back(() => onPick(recipes ? x : x.f))} onCreate=${name => nav.sheet('new-food', { name, onDone: id => nav.back(() => onPick(recipes ? { f: id } : id)) })} /></div><//>`;
}

// The stored part of a food, without what was filled in or worked out.
export const ownFood = f => { const o = {}, own = !f.preset || f.edited; for (const k of ['star', 'name', 'pl', 'brand', 'cat', 'kind', 'u', 'por', 'n', 'photos', 'notes', 'codes', 'custom', 'created']) { const v = k === 'n' ? f.raw || f.n : f[k]; if (v !== undefined && (own || k === 'star')) o[k] = v; } return o; };

// ---------- One food ----------
const TABLE = [['f', 'Fat'], ['sat', 'of which saturates', 1], ['mono', 'monounsaturated', 1], ['poly', 'polyunsaturated', 1], ['epa', 'omega-3 from fish', 1], ['ala', 'plant omega-3', 1], ['c', 'Carbs'], ['sug', 'of which sugars', 1], ['fib', 'Fibre'], ['p', 'Protein'], ['salt', 'Salt'], ['alc', 'Alcohol'], ['chol', 'Cholesterol'], ['wat', 'Water']];
const VITS = ['va', 'vd', 've', 'vk', 'vc', 'b1', 'b2', 'b3', 'b5', 'b6', 'b9', 'b12'], MINS = ['ca', 'fe', 'mg', 'ph', 'k', 'zn', 'cu', 'mn', 'se', 'io'];
// The nutrition table, used for foods and recipes. Tap a line to read about that nutrient. "About" marks estimated values.
export function NutritionTable({ n, miss = {}, est = [] }) {
  const val = k => html`<b class=${est.includes(k) ? 'est' : ''}>${miss[k] ? 'over ' : est.includes(k) && n[k] > 0 ? 'about ' : ''}${F.withUnit(k, n[k])}</b>`;
  const row = ([k, t, sub]) => { if (n[k] == null || (['alc', 'chol', 'epa', 'ala'].includes(k) && n[k] < 0.02)) return null; const g = sub && !['sat'].includes(k) ? null : F.goal(k); return html`<li key=${k}><button type="button" class=${cx('nrow', sub && 'sub')} onClick=${() => nav.go('nutrient', { k })}><span class="grow">${t}</span>${val(k)}<span class="pc">${k === 'wat' || !g ? '' : pctText(n[k], g)}</span></button></li>`; };
  const micro = (title, ks) => { const has = ks.filter(k => n[k] != null); return has.length > 0 && html`<${Sec} title=${title}><ul class="nlist">${has.map(k => { const g = F.goal(k); return html`<li key=${k}><button type="button" class="nrow" onClick=${() => nav.go('nutrient', { k })}><span class="grow">${NUTRIENTS[k].name}<${NutrientBar} k=${k} v=${n[k]} g=${g} /></span>${val(k)}<span class="pc">${pctText(n[k], g)}</span></button></li>`; })}</ul><//>`; };
  return html`<${Sec} title="Nutrition values" right=${html`<span class="soft small">% of your day</span>`}><ul class="nlist"><li><div class="nrow"><span class="grow">Energy</span><b class=${est.includes('kcal') ? 'est' : ''}>${est.includes('kcal') ? 'about ' : ''}${big(n.kcal || 0)} kcal</b><span class="pc">${pctText(n.kcal || 0, F.goal('kcal'))}</span></div><div class="nrow sub"><span class="grow">in kilojoules</span><b>${big((n.kcal || 0) * F.KJ)} kJ</b><span class="pc"></span></div></li>${TABLE.map(row)}</ul><//>${micro('Vitamins', VITS)}${micro('Minerals', MINS)}`;
}

export function FoodPage({ id }) {
  S.useData();
  const f = S.foodById(id), [{ q, u }, set] = useState(f ? F.shownAs(f) : {}), [allKin, setAll] = useState(false);
  if (!f) return html`<div class="screen"><${Top} title="" /><p class="empty pad">This food has been deleted.</p></div>`;
  const n = F.nutOf(f, F.toG(f, q, u)), used = [...S.allMeals().values()].filter(e => e.f === id && !e.plan), inRecipes = [...S.recipes().values()].filter(r => r.items?.some(i => i.f === id)), good = F.claims(f).filter(x => !f.est?.length || ['protein', 'fibre'].includes(x)), last = used.sort((a, b) => b.at - a.at)[0], bare = f.n?.kcal == null, kin = f.brand ? [] : F.ofKind(id).sort((a, b) => (F.lastUse().has(b.id) ? 1 : 0) - (F.lastUse().has(a.id) ? 1 : 0) || (b.star ? 1 : 0) - (a.star ? 1 : 0)), kind = f.kind && S.foodById(f.kind);
  const product = () => nav.go('food-edit', { kind: id, cat: f.cat, u: f.u });
  const more = () => openMenu(F.label(f), [
    ['edit', 'Edit', () => nav.go('food-edit', { id })], ['copy', 'Copy as a new food', () => { const c = S.save('foods', { ...ownFood({ ...f, preset: false }), id: uid('f'), name: `${f.name} (copy)`, codes: [], star: false, photos: [], custom: true, created: Date.now() }); nav.go('food-edit', { id: c.id }); }],
    !f.brand && ['tag', 'Add a brand product of this kind', product], ['share', 'Share', () => nav.sheet('share', { kind: 'foods', id })], f.edited && ['reset', 'Restore the original', () => { S.restore('foods', id); nav.toast('Original restored.'); }],
    ['trash', f.preset ? 'Hide from the list' : 'Delete', () => dropFood(f), true]]);
  return html`<div class="screen"><${Top} title=""><${IconBtn} n="star" fill=${f.star} label=${f.star ? 'Remove from favourites' : 'Add to favourites'} aria-pressed=${!!f.star} onClick=${() => S.patch('foods', id, { star: !f.star })} /><${IconBtn} n="edit" label="Edit" onClick=${() => nav.go('food-edit', { id })} /><${IconBtn} n="more" label="More" onClick=${more} /><//>
    <h1 class="title">${f.name}</h1>${(f.brand || (f.pl && S.settings().showPl)) && html`<p class="lead">${f.brand ? html`<button type="button" class="link" onClick=${() => nav.go('brand', { name: f.brand })}>${f.brand}</button>${F.packText(f) && `, ${F.packText(f)}`}` : f.pl}</p>`}
    ${f.photos?.length > 0 && html`<div class="gallery">${f.photos.map(p => html`<button type="button" key=${p} aria-label="Open photo" onClick=${() => nav.sheet('photo', { id: p, title: f.name })}><${Photo} id=${p} alt=${`Photo of ${f.name}`} /></button>`)}</div>`}
    ${bare ? html`<div class="pad"><p class="empty">Only the name so far. Copy the values from the label whenever you like.</p><div class="btns"><${Btn} onClick=${() => nav.go('food-edit', { id })}>Add values<//><${Btn} kind="line" onClick=${() => log(f)}>Log it<//></div></div>` : html`
      <div class="pad" style="padding-top:12px"><${AmountPick} id="food-amount" f=${f} q=${q} u=${u} onChange=${(q, u) => set({ q, u })} /><${Facts4} n=${n} /><${EnergyBar} n=${n} plain h=${88} />
        ${good.length > 0 && html`<p style="margin-top:4px"><b>Rich in</b> ${good.join(', ')}.</p>`}
        <div class="btns gap"><${Btn} icon="plus" onClick=${() => log(f, q, u)}>Log it<//>${S.feature('planner') && html`<${Btn} kind="line" icon="calendar" onClick=${() => nav.sheet('plan-item', { f: id, q, u })}>Plan it<//>`}</div></div>
      ${kin.length > 0 && html`<${Sec} title="Products of this kind" right=${html`<${Btn} kind="mat" cls="sm" icon="plus" onClick=${product}>New<//>`}><ul>${kin.slice(0, allKin ? kin.length : 6).map(o => html`<li key=${o.id}><${ProductRow} o=${o} /></li>`)}</ul>${kin.length > 6 && !allKin && html`<button type="button" class="link small" onClick=${() => setAll(true)}>Show all ${kin.length}</button>`}<//>`}
      <${SimilarFoods} f=${f} g=${F.toG(f, q, u)} />
      <${PriceOfFood} f=${f} />
      <${NutritionTable} n=${n} est=${f.est} />`}
    <${Barcodes} f=${f} />
    ${f.notes && html`<${Sec} title="Your notes"><p style="white-space:pre-wrap;padding:4px 0">${f.notes}</p><//>`}
    ${inRecipes.length > 0 && html`<${Sec} title="In recipes"><ul>${inRecipes.slice(0, 12).map(r => html`<li key=${r.id}><${Row} onClick=${() => nav.go('recipe', { id: r.id })} left=${html`<${FoodThumb} f=${r} small />`} title=${r.name} chevron /></li>`)}</ul><//>`}
    <div class="pad gap2"><p class="small soft">${last ? `Last eaten ${ago(fromYmd(last.date), true)}, ${plural(used.length, 'time')} in all. ` : ''}${f.about && !f.edited ? f.about : f.src && !f.edited ? `Values come from ${SOURCES[f.src]}. ${f.src === 'o' ? 'Recipes change, so compare them with the label on your pack.' : 'Foods vary, so treat them as good averages.'}` : f.preset ? 'You changed this ready-made food.' : ''}${f.est?.length && kind ? html` Values marked “about” are not on the label. They are estimated from <button type="button" class="link small" onClick=${() => nav.go('food', { id: kind.id })}>${kind.name}</button>.` : ''}</p></div></div>`;
}
export const ProductRow = ({ o, onClick }) => html`<${Row} onClick=${onClick || (() => nav.go('food', { id: o.id }))} left=${html`<${FoodThumb} f=${o} small />`} title=${o.name} sub=${html`<${BrandLine} o=${o} />`} right=${html`<${Figures} n=${F.shownNut(o)} />`} />`;
const Figures = ({ n }) => html`<span class="amt"><b>${n.kcal == null ? '–' : big(n.kcal)}<small> kcal</small></b><span>${Math.round(n.p || 0)} g protein<${Share} n=${n} /></span></span>`;
// Everything from one brand side by side, so two kinds of skyr are easy to compare: per 100 g, and at a restaurant what you get for one order.
export function BrandPage({ name }) {
  S.useData();
  const [by, setBy] = nav.useKept('by', 'name'), [text, setText] = nav.useKept('text', ''), [was, keep] = nav.useKept('shown'), q = text.trim(), list = F.brandList(name), eat = list.some(o => o.src === 'r'), vals = new Map(), val = o => { let n = vals.get(o); if (!n) vals.set(o, n = F.shownNut(o, eat)); return n; };
  const key = { share: o => -(F.share(o.n) ?? -1), p: o => -(val(o).p || 0), kcal: o => val(o).kcal || 0, sug: o => val(o).sug || 0 }[by], found = q ? F.search(list, q) : [...list], groups = new Map(), [shown, more, again] = useGrow(found.length, { from: was, keep });
  if (key) { const at = new Map(found.map(o => [o, key(o)])); found.sort((a, b) => at.get(a) - at.get(b)); } else if (!q) found.sort(byName);
  for (const o of found) { const k = by === 'name' && !q ? (eat && o.cat === 'dish' ? 'Meals' : CATS[o.cat]?.[0] || 'Other') : eat ? 'One portion' : 'Per 100 g'; groups.set(k, [...(groups.get(k) || []), o]); }
  const what = o => { const p = o.por?.[0]; return by === 'sug' ? `${F.fmtN('sug', val(o).sug)} g sugar` : eat ? p && o.u !== 'pc' && `${p[0]} ${F.amount(p[1], o.u || 'g')}` : F.packText(o) || o.kindName; }; let left = shown;
  return html`<div class="screen"><${Top} title="" /><h1 class="title">${name}</h1><p class="lead">${plural(list.length, 'product')}, values ${eat ? 'for one portion' : 'per 100 g'}.</p>
    ${list.length > 30 && html`<div class="pad" style="padding-top:8px;padding-bottom:0"><${SearchBox} value=${text} onInput=${v => { setText(v); again(); }} placeholder="Name" label=${`Search ${name}`} /></div>`}
    <div class="chips" style="margin:6px 0 0" role="radiogroup" aria-label="Order">${[['name', q ? 'Best match' : 'By category'], S.feature('share') && ['share', 'Highest protein share'], ['p', 'Most protein'], ['kcal', 'Fewest calories'], ['sug', 'Least sugar']].filter(Boolean).map(([k, t]) => html`<button type="button" class="chip" role="radio" key=${k} aria-checked=${by === k} onClick=${() => { setBy(k); again(); }}>${t}</button>`)}</div>
    ${[...groups].sort((a, b) => b[1].length - a[1].length).map(([t, l]) => { if (left <= 0) return null; const part = l.slice(0, left); left -= l.length; return html`<${Sec} key=${t} title=${t}><ul>${part.map(o => html`<li key=${o.id}><${Row} onClick=${() => nav.go('food', { id: o.id })} left=${html`<${FoodThumb} f=${o} small />`} title=${F.shortName(o)} sub=${what(o)} right=${html`<${Figures} n=${val(o)} />`} /></li>`)}</ul><//>`; })}<div ref=${more}></div>
    ${q && !found.length && html`<p class="empty pad">Nothing called that.</p>`}
    <div class="pad gap2"><${Btn} kind="line" cls="full" icon="plus" onClick=${() => nav.go('food-edit', { brand: name })}>New ${name} product<//></div></div>`;
}
const log = (f, q, u) => nav.sheet('amount', { f: f.id, date: ymd(), meal: F.mealNow(), ...(q ? { q, u } : {}) });
async function dropFood(f) {
  const r = [...S.recipes().values()].filter(x => x.items?.some(i => i.f === f.id)).length;
  if (!await nav.ask({ title: `${f.preset ? 'Hide' : 'Delete'} “${F.label(f)}”?`, body: `Meals you logged with it keep their values.${r ? ` It also stays in ${plural(r, 'recipe')}.` : ''}`, ok: f.preset ? 'Hide' : 'Delete', bad: true })) return;
  if (f.preset) S.removeOrHide('foods', f.id); else S.save('foods', { ...ownFood(f), n: f.n, id: f.id, codes: [], hidden: true, gone: true });
  nav.back();
}

// ---------- Create or edit ----------
const LABEL = [['kcal', 'Energy', 'kcal'], ['f', 'Fat', 'g'], ['sat', 'of which saturates', 'g'], ['c', 'Carbs', 'g'], ['sug', 'of which sugars', 'g'], ['fib', 'Fibre', 'g'], ['p', 'Protein', 'g'], ['salt', 'Salt', 'g']];
const SHORT = { kcal: 'Energy', p: 'Protein', c: 'Carbs', f: 'Fat', sug: 'Sugars', sat: 'Saturates', fib: 'Fibre', salt: 'Salt' };
const EXTRA = ['mono', 'poly', 'ala', 'epa', 'chol', 'alc', ...VITS, ...MINS];
const PERS = [['g', 'Per 100 g'], ['ml', 'Per 100 ml'], ['pc', 'Per portion']];
const str = v => (v == null ? '' : trim(v, v < 1 ? 3 : 2));
const readN = v => { const n = {}; for (const [k, t] of Object.entries(v)) { const x = parseNum(t); if (x != null) n[k] = Math.max(0, x); } return n; };
// A quick check that the numbers belong together: 4 kcal per gram of protein and carbs, 9 of fat, 2 of fibre.
function EnergyHint({ v, use }) {
  const n = readN(v), sum = Math.round(F.energyOf(n)); if (!sum) return null;
  return n.kcal == null ? html`<p class="small soft gap">The macros add up to ${big(sum)} kcal. <button type="button" class="link small" onClick=${() => use(String(sum))}>Use that</button></p>` : Math.abs(sum - n.kcal) > Math.max(20, n.kcal * 0.15) ? html`<p class="cue" role="status">The macros add up to ${big(sum)} kcal, not ${big(n.kcal)}. Check the label. Sweeteners and fibre can explain a small gap.</p>` : null;
}
// Brands the app knows come up while you type, those with many products first. One you typed in full stays and gets a tick, so you see that it exists.
// A shop answers to its full name too: Albert Heijn is AH. A barcode can suggest a brand before you type anything.
const fullName = b => SHOPS.find(s => s.brand === b.name && s.name !== b.name)?.name || '';
export function brandHits(text, n = 6) {
  const v = fold(text).trim(); if (!v) return [];
  const rank = b => { const k = F.brandKey(b.name), full = fold(fullName(b)); return k === v ? 0 : full === v ? 1 : k.startsWith(v) || full.startsWith(v) ? 2 : v.length > 2 && ` ${k} ${full}`.includes(' ' + v) ? 3 : 9; };
  return F.brands().map(b => [rank(b), b]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0] || b[1].list.length - a[1].list.length || byName(a[1], b[1])).slice(0, n).map(([r, b]) => ({ name: b.name, n: b.list.length, same: r < 2, full: r === 1 ? fullName(b) : '' }));
}
function BrandField({ value, onChange, code, id = 'food-brand' }) {
  const v = value.trim(), tips = v ? brandHits(v) : F.guessBrands(code).map(name => ({ name }));
  return html`<label class="f"><span>Brand</span><input type="text" id=${id} value=${value} autocomplete="off" placeholder="Piątnica, Lay's" onInput=${e => onChange(e.target.value)} /></label>
    ${tips.length > 0 && html`<div class="chips tips">${tips.map(b => html`<button type="button" class="chip" key=${b.name} aria-pressed=${b.same ? b.name === v : undefined} onClick=${() => onChange(b.name)}>${b.name === v && html`<${Icon} n="check" s=${18} />`}${b.name}${b.same && html`<small>${b.full && `${b.full}, `}${plural(b.n, 'product')}</small>`}</button>`)}</div>`}
    ${v.length > 1 && !tips.length && html`<p class="small soft" style="margin-top:6px" role="status">A new brand. No product has it yet.</p>`}`;
}
// What kind of food a product is. It fills in what the label leaves out.
function KindField({ value, name, onChange }) {
  const k = value && S.foodById(value), tips = k || name.trim().length < 3 ? [] : F.guessKinds(name);
  return html`<div class="f"><span>Kind of food</span><div class="flex" style="gap:8px"><button type="button" class="pickb grow" onClick=${() => nav.sheet('pick-food', { title: 'What kind of food is it?', plain: true, onPick: onChange })}>${k ? html`<${FoodThumb} f=${k} small /><span class="grow"><b>${k.name}</b>${k.pl && S.settings().showPl && html`<span class="s">${k.pl}</span>`}</span>` : html`<span class="grow soft">Choose, if it is a brand product</span>`}<${Icon} n="right" s=${20} /></button>${k && html`<${IconBtn} n="close" label="Clear the kind of food" onClick=${() => onChange(null)} />`}</div>${tips.length > 0 && html`<div class="chips tips">${tips.map(o => html`<button type="button" class="chip" key=${o.id} onClick=${() => onChange(o.id)}>${o.name}</button>`)}</div>`}<small>${k ? 'Fills in what the label leaves out, like vitamins.' : 'Fills in vitamins and portions, and groups products of the same kind.'}</small></div>`;
}
const packName = k => (k?.por || []).map(x => x[0]).find(x => /tub|bottle|pack|bag|can|carton|bar|jar/.test(x)) || 'pack';
// Values of the kind of food, shown faintly in empty fields.
const hintOf = (k, u) => key => (k && u !== 'pc' && k.n?.[key] != null ? str(k.n[key]) : '');

export function FoodEdit({ id, name = '', brand = '', kind = null, cat, u }) {
  S.useData();
  const old = id && S.foodById(id), start = () => { try { const x = JSON.parse(sessionStorage.getItem('gymtracker-food')); if (x?.id === (id || null) && (id || (x.d.kind === kind && x.d.brand === (brand || '')))) return x.d; } catch (e) { /* off */ } return old ? { name: old.name, brand: old.brand || '', kind: old.kind || null, cat: old.cat || 'other', u: old.u || 'g', weight: '', v: Object.fromEntries(Object.entries(old.raw || old.n || {}).map(([k, x]) => [k, str(x)])), por: (old.por || []).map(p => ({ id: uid('u'), n: p[0], g: str(p[1]) })), photos: old.photos || [], notes: old.notes || '', codes: old.codes || [] } : { name, brand: brand || '', kind, cat: cat || 'other', u: u || 'g', weight: '', v: {}, por: [], photos: [], notes: '', codes: [] }; };
  const [d, set] = useState(start), [open, setOpen] = useState(() => !!old && EXTRA.some(k => (old.raw || old.n)?.[k] != null)), [busy, setBusy] = useState(false), first = useRef(JSON.stringify(d)), now = useRef(d), done = useRef(false), added = useRef([]), up = p => set(x => ({ ...x, ...p })), table = useTable(() => now.current, up), val = k => t => { table.touch(k); set(x => ({ ...x, v: { ...x.v, [k]: t } })); }, k = d.kind && S.foodById(d.kind), hint = hintOf(k, d.u);
  now.current = d;
  useEffect(() => { try { if (JSON.stringify(d) !== first.current) sessionStorage.setItem('gymtracker-food', JSON.stringify({ id: id || null, d })); } catch (e) { /* off */ } }, [d]);
  useEffect(() => { const off = nav.setGuard(() => !done.current && JSON.stringify(now.current) !== first.current); return () => { off(); try { sessionStorage.removeItem('gymtracker-food'); } catch (e) { /* off */ } if (!done.current) added.current.forEach(S.removePhoto); }; }, []);
  const setKind = v => { const x = v && S.foodById(v); up({ kind: v, ...(x ? { cat: d.cat === 'other' ? x.cat : d.cat, u: d.u === 'g' && !Object.values(d.v).some(Boolean) ? x.u || 'g' : d.u, por: d.por.length ? d.por : (x.por || []).map(p => ({ id: uid('u'), n: p[0], g: str(p[1]) })) } : {}) }); };
  const scan = () => nav.sheet('scan', { title: 'Scan its barcode', onCode: async code => { if (now.current.codes.some(c => codeKey(c) === codeKey(code))) return; const had = F.byCode(code); if (had && had.id !== id && !await nav.ask({ title: 'Move this barcode?', body: `Right now it belongs to ${F.label(had)}. A barcode can only belong to one food.`, ok: 'Move it here' })) return; up({ codes: [...now.current.codes, code] }); } });
  const save = () => {
    done.current = true; let n = readN(d.v), u = d.u, por = d.por.map(p => [p.n.trim(), parseNum(p.g)]).filter(p => p[0] && p[1] > 0); const w = parseNum(d.weight);
    // With a known weight, "per portion" becomes per 100 g, so you can log it in grams too.
    if (u === 'pc' && w > 0) { n = F.scale(n, 100 / w); u = 'g'; por = [['portion', w], ...por]; } else if (u === 'pc') por = por.filter(p => p[1] === 1).length ? por : [['portion', 1]];
    const f = S.save('foods', { ...(old ? ownFood({ ...old, preset: false }) : {}), id: id || uid('f'), name: d.name.trim(), brand: d.brand.trim(), kind: d.kind || undefined, cat: d.cat, u, por, n, codes: [], photos: d.photos, notes: d.notes.trim(), ...(old?.preset ? {} : { custom: true }), created: old?.created });
    if (old?.preset && !d.kind) S.patch('foods', f.id, { kind: null });
    S.patch('foods', f.id, { codes: d.codes.filter(c => !F.byCode(c) || F.byCode(c).id === f.id) }); d.codes.forEach(c => { if (F.byCode(c)?.id !== f.id) addCode(f.id, c); });
    [...(old?.photos || []), ...added.current].filter(p => !d.photos.includes(p)).forEach(S.removePhoto);
    nav.toast(id ? 'Saved.' : `“${F.label(f)}” added to your foods.`); if (id) nav.back(); else nav.replace('food', { id: f.id });
  };
  const files = async e => { const l = [...e.target.files]; e.target.value = ''; setBusy(true); for (const x of l) { try { const p = await S.addPhoto(x); added.current.push(p); set(y => ({ ...y, photos: [...y.photos, p] })); } catch (err) { nav.toast(`Couldn't read ${x.name}. Try a JPG or PNG.`); } } setBusy(false); };
  return html`<div class="screen"><${Top} title=${id ? 'Edit food' : d.brand || d.kind ? 'New product' : 'New food'}><${Btn} cls="sm" disabled=${!d.name.trim() || busy} onClick=${save} style="margin-right:8px">Save<//><//>
    <div class="pad"><label class="sr" for="food-name">Name</label><input class="name-in" type="text" id="food-name" value=${d.name} placeholder="Name" autocomplete="off" onInput=${e => up({ name: e.target.value })} /><p class="small soft" style="margin-top:8px">Only the name is needed. Everything below is optional.</p>
      <${BrandField} value=${d.brand} code=${d.codes[0]} onChange=${v => up({ brand: v })} />
      ${(d.brand.trim() || d.kind) && html`<${KindField} value=${d.kind} name=${d.name} onChange=${setKind} />`}
      <div class="f"><span>${d.codes.length > 1 ? 'Barcodes' : 'Barcode'}</span>${d.codes.length > 0 && html`<ul class="codes">${d.codes.map(c => html`<li key=${c}><span class="num">${spaced(c)}</span><${IconBtn} n="close" label=${`Remove barcode ${c}`} onClick=${() => up({ codes: d.codes.filter(x => x !== c) })} /></li>`)}</ul>`}<${Btn} kind="mat" cls="sm" icon="scan" onClick=${scan}>${d.codes.length ? 'Add another' : 'Add a barcode'}<//></div>
      <fieldset class="f"><legend>Category</legend><div class="chips" style="margin-top:0" role="radiogroup" aria-label="Category">${Object.entries(CATS).map(([k, c]) => html`<button type="button" class="chip" role="radio" key=${k} aria-checked=${d.cat === k} onClick=${() => up({ cat: k })}>${c[0]}</button>`)}</div></fieldset>
      <div class="f"><span>Values from the label</span><${Seg} label="Values are" value=${d.u} onChange=${u => up({ u })} options=${PERS} />${k && d.u !== 'pc' && html`<small>Grey numbers are the usual values for ${k.name}. They count until you type your own.</small>`}</div>
      <${TableButton} t=${table} />
      ${d.u === 'pc' && html`<div class="nfs" style="margin-top:12px;grid-template-columns:1fr">${numField('Weight of a portion, if you know it', d.weight, t => up({ weight: t }), 'g', 'food-weight')}</div>`}
      <div class="nfs label" style="margin-top:12px">${LABEL.map(([k, t, unit]) => numField(t, d.v[k] ?? '', val(k), unit, `v-${k}`, hint(k), table.marks[k]))}</div><${EnergyHint} v=${d.v} use=${val('kcal')} />
      <button type="button" class="toggle" style="margin-top:14px" aria-expanded=${open} onClick=${() => setOpen(!open)}><span class="grow"><span class="t">Vitamins, minerals and more</span><span class="s">Only what you know. ${k ? 'The rest is estimated.' : 'Empty fields count as unknown, not as zero.'}</span></span><${Icon} n=${open ? 'up' : 'down'} s=${20} /></button>
      ${open && html`<div class="nfs label">${EXTRA.map(k => numField(NUTRIENTS[k].name, d.v[k] ?? '', val(k), NUTRIENTS[k].unit, `v-${k}`, hint(k)))}</div>`}
      ${d.u !== 'pc' && html`<div class="f"><span>Portions</span><p class="small soft" style="margin:-2px 0 4px">So you can log “2 slices” or “1 tub” instead of grams.</p>${d.por.map((p, i) => html`<div class="flex" key=${p.id} style="gap:8px;margin-top:8px"><input type="text" id=${`por-n-${i}`} aria-label="Portion name" placeholder="slice, kromka" value=${p.n} onInput=${e => up({ por: d.por.map(x => (x.id === p.id ? { ...x, n: e.target.value } : x)) })} /><span class="box" style="flex:0 0 118px"><input type="text" id=${`por-g-${i}`} inputmode="decimal" aria-label="Weight" value=${p.g} onInput=${e => up({ por: d.por.map(x => (x.id === p.id ? { ...x, g: e.target.value.replace(/[^\d.,]/g, '') } : x)) })} /><small>${d.u}</small></span><${IconBtn} n="close" label="Remove portion" onClick=${() => up({ por: d.por.filter(x => x.id !== p.id) })} /></div>`)}<div style="margin-top:10px"><${Btn} kind="mat" cls="sm" icon="plus" onClick=${() => up({ por: [...d.por, { id: uid('u'), n: '', g: '' }] })}>Add a portion<//></div></div>`}
      <div class="f"><span>Photos</span><div class="photos">${d.photos.map(p => html`<div key=${p}><${Photo} id=${p} /><button type="button" class="rm" aria-label="Remove photo" onClick=${() => up({ photos: d.photos.filter(x => x !== p) })}><${Icon} n="close" s=${20} /></button></div>`)}<label class="add"><${Icon} n="camera" />${busy ? 'Adding' : 'Add photo'}<input type="file" id="food-photos" accept="image/*" multiple class="sr" onChange=${files} /></label></div></div>
      <label class="f"><span>Your notes</span><textarea id="food-notes" rows="2" value=${d.notes} placeholder="Where you buy it, what goes with it" onInput=${e => up({ notes: e.target.value })}></textarea></label>
      <div class="gap2"><${Btn} cls="full" disabled=${!d.name.trim() || busy} onClick=${save}>${id ? 'Save changes' : d.brand || d.kind ? 'Create product' : 'Create food'}<//></div></div></div>`;
}

// The short form, for adding something new in the middle of logging a meal or right after scanning it.
export function NewFood({ name = '', brand = '', code, onDone }) {
  S.useData();
  const [d, set] = useState({ name, brand: brand || '', kind: null, pack: '', u: 'g', v: {} }), [more, setMore] = useState(!!code || !!brand), now = useRef(d), up = p => set(x => ({ ...x, ...p })), table = useTable(() => now.current, up), val = k => t => { table.touch(k); set(x => ({ ...x, v: { ...x.v, [k]: t } })); }, n = readN(d.v), k = d.kind && S.foodById(d.kind), hint = hintOf(k, d.u); now.current = d; nav.useAsk(d);
  const save = () => {
    const v = { ...n }, w = parseNum(d.pack), pc = d.u === 'pc'; if (v.kcal == null && F.energyOf(v) > 0) v.kcal = Math.round(F.energyOf(v));
    const p = packName(k), por = pc && !w ? [['portion', 1]] : [...(w ? [[pc ? 'portion' : p, w]] : []), ...(k?.por || []).filter(x => !w || x[0] !== p)];
    const f = S.save('foods', { id: uid('f'), name: d.name.trim(), brand: d.brand.trim(), kind: d.kind || undefined, cat: k?.cat || 'other', u: pc && w ? 'g' : d.u, por, n: pc && w ? F.scale(v, 100 / w) : v, codes: [], custom: true });
    if (code) addCode(f.id, code); nav.back(() => onDone(f.id));
  };
  return html`<${Sheet} title=${code ? 'New product' : 'New food'} foot=${html`<${Btn} cls="full" disabled=${!d.name.trim()} onClick=${save}>${code ? 'Create product' : 'Create and choose the amount'}<//>`}>
    ${code && html`<p class="soft num" style="margin:-4px 0 12px">${spaced(code)}</p>`}
    <label class="f" style="margin-top:0"><span>Name</span><input type="text" id="new-food" value=${d.name} autocomplete="off" placeholder=${code ? 'Skyr malinowy' : ''} onInput=${e => up({ name: e.target.value })} /></label>
    ${more ? html`<${BrandField} id="new-brand" value=${d.brand} code=${code} onChange=${v => up({ brand: v })} /><${KindField} value=${d.kind} name=${d.name} onChange=${v => up({ kind: v, u: v && !Object.values(d.v).some(Boolean) ? S.foodById(v)?.u || 'g' : d.u })} />` : html`<button type="button" class="link small" style="margin-top:10px" onClick=${() => setMore(true)}>It's a brand product</button>`}
    <div style="margin-top:16px"><${Seg} label="Values are" value=${d.u} onChange=${u => up({ u })} options=${PERS} /></div><${TableButton} t=${table} />
    <div class="nfs" style="margin-top:12px">${(table.read ? ['kcal', 'p', 'c', 'f', 'sug', 'sat', 'fib', 'salt'] : ['kcal', 'p', 'c', 'f']).map(k => numField(SHORT[k], d.v[k] ?? '', val(k), k === 'kcal' ? 'kcal' : 'g', `nf-${k}`, hint(k), table.marks[k]))}${more && numField(d.u === 'pc' ? 'Weight of a portion' : 'Size of the pack', d.pack, t => up({ pack: t }), d.u === 'ml' ? 'ml' : 'g', 'nf-pack')}</div>
    <${EnergyHint} v=${d.v} use=${val('kcal')} /><p class="small soft gap">${k ? `Grey numbers are the usual values for ${k.name}. They count until you type your own.` : "A name is enough for now. You can add the rest of the label, vitamins, portions and photos on the food's page."}</p><//>`;
}
export { add };
