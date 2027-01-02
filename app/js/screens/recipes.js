// Recipes: the list, one recipe with adjustable portions, and the editor.
import { html, useEffect, useRef, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as F from '../lib/food.js';
import * as nav from '../nav.js';
import { Btn, Chip, Handle, Icon, IconBtn, Photo, PlateBtn, Row, SearchBox, Sec, Sheet, Stepper, Top, moved, openMenu, useGrow, useSort } from '../ui.js';
import { AmountPick, EnergyBar, Facts4, FoodThumb, Share } from '../food-ui.js';
import { TAGS } from '../data/recipes.js';
import { big, byName, clone, cx, fmtShort, fromYmd, parseNum, plural, trim, uid, ymd } from '../lib/util.js';
import { FoodBrowser, NutritionTable } from './foods.js';
import { ReadyMade } from './train.js';
import { PriceOfRecipe } from './prices.js';

let kept = { q: '', tag: 'all' };
export function Recipes() {
  const [f, setF] = useState(kept), set = p => { kept = { ...f, ...p, shown: 0 }; setF(kept); again(); }, all = S.visible('recipes', S.recipes()), q = f.q.trim();
  const pool = all.filter(r => (f.tag === 'all' ? true : f.tag === 'star' ? r.star : r.tags?.includes(f.tag))), list = q ? F.search(pool, q) : [...pool].sort((a, b) => (b.star ? 1 : 0) - (a.star ? 1 : 0) || byName(a, b)), mine = list.filter(S.isMine), ready = list.filter(r => !S.isMine(r)), row = r => html`<li key=${r.id}><${RecipeRow} r=${r} /></li>`, [shown, more, again] = useGrow(list.length, { first: 30, from: kept.shown, keep: n => { kept.shown = n; } });
  return html`<div class="pad" style="padding-top:12px"><${SearchBox} value=${f.q} onInput=${v => set({ q: v })} placeholder="Search in English or Polish" label="Search recipes" />
      <div class="chips" role="group" aria-label="Kind">${[['all', 'All'], ['star', 'Favourites'], ...Object.entries(TAGS)].map(([v, t]) => html`<${Chip} key=${v} on=${f.tag === v} onClick=${() => set({ tag: v })}>${t}<//>`)}</div></div>
    <${Sec} title="Your recipes" right=${html`<span class="flex" style="gap:8px"><${Btn} kind="mat" cls="sm" onClick=${() => nav.sheet('import')}>Import<//><${Btn} kind="line" cls="sm" icon="plus" onClick=${() => nav.go('recipe-edit', {})}>New<//></span>`}>${mine.length ? html`<ul>${mine.slice(0, shown).map(row)}</ul>` : html`<p class="empty">${q || f.tag !== 'all' ? 'None of yours match.' : 'Write one down, or open a ready-made recipe and copy it.'}</p>`}<//>
    ${mine.length < shown && html`<${ReadyMade} kind="recipes" list=${ready.slice(0, shown - mine.length).map(row)} />`}<div ref=${more}></div>`;
}
function RecipeRow({ r }) {
  const t = F.recipeInfo(r);
  return html`<${Row} onClick=${() => nav.go('recipe', { id: r.id })} left=${html`<${FoodThumb} f=${r} />`} title=${r.name || 'Untitled recipe'} sub=${[r.pl && S.settings().showPl ? r.pl : null, r.time ? `${r.time} min` : null].filter(Boolean).join(', ') || plural(r.items?.length || 0, 'ingredient')}
    right=${html`${r.star && html`<${Icon} n="star" fill s=${15} />`}<span class="amt"><b>${big(t.per.kcal || 0)}<small> kcal</small></b><span>${Math.round(t.per.p || 0)} g protein<${Share} n=${t.per} /></span></span>`} />`;
}
const own = r => { const o = {}; for (const k of ['star', 'name', 'pl', 'color', 'serves', 'time', 'tags', 'items', 'steps', 'notes', 'link', 'photos', 'cooked', 'created', 'custom']) if (r[k] !== undefined && (!r.preset || r.edited || k === 'star')) o[k] = r[k]; return o; };
export function copyRecipe(r) { const { preset, edited, created, updated, sample, star, ...x } = clone(r); const c = S.save('recipes', { ...x, id: uid('r'), name: `${r.name} (copy)`, photos: [], custom: true, items: x.items.map(i => ({ ...i, id: uid('i') })) }); nav.go('recipe-edit', { id: c.id }); nav.toast('Copied. Changes here leave the original alone.'); }

export function RecipePage({ id }) {
  S.useData();
  const r = S.recipe(id), [n, setN] = useState(r?.serves || 1);
  if (!r) return html`<div class="screen"><${Top} title="" /><p class="empty pad">This recipe has been deleted.</p></div>`;
  const t = F.recipeInfo(r), k = n / (r.serves || 1);
  const more = () => openMenu(r.name, [
    ['edit', 'Edit', () => nav.go('recipe-edit', { id })], ['copy', 'Copy', () => copyRecipe(r)], ['share', 'Share', () => nav.sheet('share', { kind: 'recipes', id })],
    r.edited && ['reset', 'Restore the original', async () => { if (await nav.ask({ title: 'Restore the original?', body: 'Your changes to this ready-made recipe will be lost.', ok: 'Restore', bad: true })) { S.restore('recipes', id); nav.toast('Original restored.'); } }],
    ['trash', r.preset ? 'Hide from the list' : 'Delete', async () => { if (await nav.ask({ title: `${r.preset ? 'Hide' : 'Delete'} “${r.name}”?`, body: 'Meals you logged with it stay in your log.', ok: r.preset ? 'Hide' : 'Delete', bad: true })) { S.removeOrHide('recipes', id); nav.back(); } }, true]]);
  const planned = S.feature('planner');
  return html`<div class="screen"><div class="field rhead" data-c=${r.color || 'steel'}><div class="flex"><${IconBtn} n="back" label="Back" onClick=${() => nav.leave()} /><span class="grow"></span><${IconBtn} n="star" fill=${r.star} label=${r.star ? 'Remove from favourites' : 'Add to favourites'} aria-pressed=${!!r.star} onClick=${() => S.save('recipes', { ...own(r), id, star: !r.star })} /><${IconBtn} n="edit" label="Edit" onClick=${() => nav.go('recipe-edit', { id })} /><${IconBtn} n="more" label="More" onClick=${more} /></div>
      <h1>${r.name}</h1>${r.pl && S.settings().showPl && html`<p class="when" lang="pl">${r.pl}</p>`}<p class="when">${[r.time && `${r.time} min`, plural(r.serves || 1, 'portion')].filter(Boolean).join(', ')}</p>
      <div class="btns"><${Btn} icon="plus" disabled=${!r.items?.length} onClick=${() => nav.sheet('amount', { r: id, date: ymd(), meal: F.mealNow() })}>Log it<//>${planned && html`<${Btn} kind="line" icon="calendar" disabled=${!r.items?.length} onClick=${() => nav.sheet('plan-item', { r: id })}>Plan it<//>`}</div></div>
    ${r.photos?.length > 0 && html`<div class="gallery" style="padding-top:16px">${r.photos.map(p => html`<button type="button" key=${p} aria-label="Open photo" onClick=${() => nav.sheet('photo', { id: p, title: r.name })}><${Photo} id=${p} alt=${`Photo of ${r.name}`} /></button>`)}</div>`}
    ${r.items?.length > 0 && html`<${Sec} title="One portion" right=${html`<span class="soft small">about ${big(t.perG)} g</span>`}><${EnergyBar} n=${t.per} plain h=${88} /><${Facts4} n=${t.per} /><//>`}
    <${Sec} title="Ingredients"><div class="f side" style="margin:6px 0 4px"><span>${n === 1 ? 'For one portion' : `For ${trim(n)} portions`}</span><${Stepper} label="Portions" value=${n} min=${0.5} max=${50} step=${1} decimal onChange=${setN} /></div>
      ${r.items?.length ? html`<ul class="ing">${r.items.map(i => { if (!i.f) return html`<li key=${i.id}><span class="row"><span class="grow">${i.text}</span></span></li>`; const f = S.foodById(i.f); return html`<li key=${i.id}><button type="button" class="row" onClick=${() => nav.go('food', { id: i.f })}><b class="num">${F.amount(+(i.q * k).toFixed(2), i.u)}</b><span class="grow">${F.label(f) || 'Deleted food'}${(i.note || (f?.pl && S.settings().showPl)) && html`<span class="s">${[S.settings().showPl && f?.pl, i.note].filter(Boolean).join(', ')}</span>`}</span></button></li>`; })}</ul>` : html`<p class="empty">No ingredients yet.</p>`}
      ${planned && r.items?.length > 0 && html`<div class="gap"><${Btn} kind="mat" cls="sm" icon="cart" onClick=${() => { shopFor(r, k); }}>Add to the shopping list<//></div>`}<//>
    <${PriceOfRecipe} r=${r} />
    ${r.steps?.length > 0 && html`<${Sec} title="Method"><ol class="how">${r.steps.map((s, i) => html`<li key=${i}><span>${s}</span></li>`)}</ol><//>`}
    ${r.notes && html`<p class="cue" style="margin-inline:16px">${r.notes}</p>`}${r.link && /^https?:/.test(r.link) && html`<div class="pad gap"><a class="link" href=${r.link} target="_blank" rel="noopener">Open link <${Icon} n="external" s=${18} /></a></div>`}
    ${r.items?.length > 0 && html`<${NutritionTable} n=${t.per} miss=${t.miss} /><div class="pad gap"><p class="small soft">Per portion, worked out from raw ingredients. Cooking changes weight and takes some of the vitamins, vitamin C and folate most of all.</p></div>`}</div>`;
}
export function shopFor(r, k = 1) { const items = (r.items || []).map(i => { if (!i.f) return { t: i.text }; const [f, g] = F.toBuy(i.f, F.itemG(i) * k); return { f, g }; }); addToList(items); nav.toast(`${plural(items.length, 'item')} added to your list.`, ['Open', () => nav.go('shopping')]); }
// Adds foods with their amounts, or plain text, to the shopping list. The same food is one line, with the amounts added up.
export function addToList(items, from) {
  const have = S.shopping(), out = new Map();
  for (const { f, g, t } of items) { if (t) { if (!have.some(x => !x.done && x.name === t)) out.set('t' + t, { id: uid('s'), name: t, cat: 'other', done: false, at: Date.now() + out.size / 1000, ...(from ? { from } : {}) }); continue; } const old = out.get(f) || have.find(x => x.f === f && !x.done && (x.from || null) === (from || null)), food = S.foodById(f); if (F.isWater({ f })) continue; out.set(f, old ? { ...old, g: old.g + g } : { id: uid('s'), f, name: F.label(food) || 'Food', cat: food?.cat || 'other', g, done: false, at: Date.now() + out.size / 1000, ...(from ? { from } : {}) }); }
  S.saveMany('shopping', [...out.values()]);
}

// ---------- Editor ----------
export function RecipeEdit({ id, from }) {
  S.useData();
  const old = id && S.recipe(id), blank = () => ({ name: '', color: 'green', serves: 1, time: 0, tags: [], items: (from || []).map(S.meal).filter(Boolean).map(e => ({ id: uid('i'), f: e.f, q: e.q, u: e.u, note: '' })), stepsText: '', notes: '', link: '', photos: [], cooked: null });
  const start = () => { try { const x = JSON.parse(sessionStorage.getItem('gymtracker-recipe')); if (x?.id === (id || null) && !from) return x.d; } catch (e) { /* off */ } return old ? { ...own({ ...old, preset: false }), items: clone(old.items || []), stepsText: (old.steps || []).join('\n'), photos: old.photos || [], tags: old.tags || [], notes: old.notes || '', link: old.link || '' } : blank(); };
  const [d, set] = useState(start), [busy, setBusy] = useState(false), first = useRef(JSON.stringify(from ? {} : d)), now = useRef(d), done = useRef(false), added = useRef([]), up = p => set(x => ({ ...x, ...p })), items = f => set(x => ({ ...x, items: f(x.items) }));
  now.current = d;
  useEffect(() => { try { if (JSON.stringify(d) !== first.current) sessionStorage.setItem('gymtracker-recipe', JSON.stringify({ id: id || null, d })); } catch (e) { /* off */ } }, [d]);
  useEffect(() => { const off = nav.setGuard(() => !done.current && JSON.stringify(now.current) !== first.current); return () => { off(); try { sessionStorage.removeItem('gymtracker-recipe'); } catch (e) { /* off */ } if (!done.current) added.current.forEach(S.removePhoto); }; }, []);
  const sort = useSort(d.items.length, (a, b) => items(l => moved(l, a, b))), t = F.recipeTotals(d);
  const save = () => {
    done.current = true; const { stepsText, ...x } = d;
    const r = S.save('recipes', { ...x, id: id || uid('r'), name: d.name.trim(), steps: stepsText.split('\n').map(s => s.trim()).filter(Boolean), notes: d.notes.trim(), link: d.link.trim(), ...(old?.preset ? {} : { custom: true }), created: old?.created });
    [...(old?.photos || []), ...added.current].filter(p => !d.photos.includes(p)).forEach(S.removePhoto);
    nav.toast(id ? 'Saved.' : `“${r.name}” added to your recipes.`); if (id) nav.back(); else nav.replace('recipe', { id: r.id });
  };
  const add = () => nav.sheet('ingredient', { onAdd: i => items(l => [...l, { id: uid('i'), note: '', ...i }]) }), edit = i => (i.f ? nav.sheet('amount', { f: i.f, q: i.q, u: i.u, swaps: true, pick: (q, u, f) => items(l => l.map(x => (x.id === i.id ? { ...x, q, u, ...(f ? { f } : {}) } : x))) }) : nav.sheet('text', { title: 'Ingredient', value: i.text, placeholder: 'A pinch of love', onSave: v => items(l => (v ? l.map(x => (x.id === i.id ? { ...x, text: v } : x)) : l.filter(x => x.id !== i.id))) }));
  const menu = i => openMenu(i.f ? F.label(S.foodById(i.f)) || 'Ingredient' : i.text, [['edit', i.f ? 'Change the amount' : 'Edit', () => edit(i)], S.foodById(i.f) && ['swap', 'Swap for a similar food', () => nav.sheet('swap', { food: S.foodById(i.f), g: F.itemG(i), onPick: (v, a) => items(l => l.map(x => (x.id === i.id ? { ...x, ...v, ...a } : x))) })], i.f && ['note', i.note ? 'Edit note' : 'Add a note', () => nav.sheet('text', { title: 'Note', value: i.note, placeholder: 'chopped, room temperature', onSave: v => items(l => l.map(x => (x.id === i.id ? { ...x, note: v } : x))) })], i.f && ['info', 'Open the food', () => nav.go('food', { id: i.f })], ['trash', 'Remove', () => items(l => l.filter(x => x.id !== i.id)), true]]);
  const files = async e => { const l = [...e.target.files]; e.target.value = ''; setBusy(true); for (const x of l) { try { const p = await S.addPhoto(x); added.current.push(p); set(y => ({ ...y, photos: [...y.photos, p] })); } catch (err) { nav.toast(`Couldn't read ${x.name}. Try a JPG or PNG.`); } } setBusy(false); };
  return html`<div class="screen"><${Top} title=${id ? 'Edit recipe' : 'New recipe'}><${Btn} cls="sm" disabled=${!d.name.trim() || busy} onClick=${save} style="margin-right:8px">Save<//><//>
    <div class="pad"><label class="sr" for="r-name">Recipe name</label><input class="name-in" type="text" id="r-name" value=${d.name} placeholder="Recipe name" autocomplete="off" onInput=${e => up({ name: e.target.value })} />
      <${PlateBtn} value=${d.color} onPick=${color => up({ color })} />
      <div class="quick" style="padding-top:18px"><div><span>Portions</span><${Stepper} label="Portions" value=${d.serves} min=${1} max=${50} onChange=${v => up({ serves: v })} /></div><div><span>Time</span><${Stepper} label="Time" value=${d.time || 0} min=${0} max=${1440} step=${5} unit="min" onChange=${v => up({ time: v })} /></div></div></div>
    <${Sec} title="Ingredients" right=${d.items.length > 0 && html`<span class="soft small">${big(t.per.kcal || 0)} kcal, ${Math.round(t.per.p || 0)} g protein${F.inShare(t.per)} a portion</span>`}><div ref=${sort.box}>${d.items.map((i, n) => { const f = i.f && S.foodById(i.f); return html`<div key=${i.id} data-sort class=${cx('ired', sort.drag?.i === n && 'drag')} style=${sort.style(n)}><${Handle} label=${`Move ${f?.name || i.text}. Use the up and down arrow keys.`} ...${sort.handle(n)} /><button type="button" class="go" onClick=${() => edit(i)}><span class="grow"><b>${i.f ? F.label(f) || 'Deleted food' : i.text}</b>${i.f && html`<span class="s">${F.amountLong(f, i.q, i.u)}${i.note ? `, ${i.note}` : ''}</span>`}</span>${i.f && html`<span class="num small">${big(F.nutOf(f, F.toG(f, i.q, i.u)).kcal || 0)}</span>`}</button><${IconBtn} n="more" label="Options" onClick=${() => menu(i)} /></div>`; })}</div>
      ${!d.items.length && html`<p class="empty">Add ingredients and the values per portion are worked out for you.</p>`}<div class="gap"><${Btn} kind="line" cls="full" icon="plus" onClick=${add}>Add an ingredient<//></div><//>
    <div class="pad"><label class="f"><span>Method</span><textarea id="r-steps" rows="5" value=${d.stepsText} placeholder="One step per line" onInput=${e => up({ stepsText: e.target.value })}></textarea></label>
      <fieldset class="f"><legend>Kind</legend><div class="chips wrap" style="margin:0;padding:0">${Object.entries(TAGS).map(([k, n]) => html`<${Chip} key=${k} on=${d.tags.includes(k)} onClick=${() => up({ tags: d.tags.includes(k) ? d.tags.filter(x => x !== k) : [...d.tags, k] })}>${n}<//>`)}</div></fieldset>
      <div class="f"><span>Photos</span><div class="photos">${d.photos.map(p => html`<div key=${p}><${Photo} id=${p} /><button type="button" class="rm" aria-label="Remove photo" onClick=${() => up({ photos: d.photos.filter(x => x !== p) })}><${Icon} n="close" s=${20} /></button></div>`)}<label class="add"><${Icon} n="camera" />${busy ? 'Adding' : 'Add photo'}<input type="file" id="r-photos" accept="image/*" multiple class="sr" onChange=${files} /></label></div></div>
      <label class="f"><span>Notes</span><textarea id="r-notes" rows="2" value=${d.notes} onInput=${e => up({ notes: e.target.value })}></textarea></label>
      <label class="f"><span>Link</span><input type="url" id="r-link" value=${d.link} placeholder="https://" onInput=${e => up({ link: e.target.value })} /></label>
      <div class="f"><span>Weight of the whole dish when cooked</span><div class="flex"><span class="box" style="flex:0 0 140px"><input type="text" id="r-cooked" inputmode="decimal" aria-label="Cooked weight" value=${d.cooked ?? ''} placeholder=${big(t.raw)} onChange=${e => up({ cooked: parseNum(e.target.value) || null })} /><small>g</small></span></div><small>Optional. Put the pot on the scale once and you can log this dish by weight, not only by portion.</small></div>
      <div class="gap2"><${Btn} cls="full" disabled=${!d.name.trim() || busy} onClick=${save}>${id ? 'Save changes' : 'Create recipe'}<//></div></div></div>`;
}
// Pick a food, then its amount. Things without values, like "salt to taste", go in as plain text.
export function Ingredient({ onAdd }) {
  S.useData();
  const [n, set] = useState(0), put = i => { onAdd(i); set(x => x + 1); }, open = x => nav.sheet('amount', { f: x.f, pick: (q, u) => { put({ f: x.f, q, u }); nav.toast(`${F.label(S.foodById(x.f))} added.`); } });
  return html`<${Sheet} title="Add ingredients" tall foot=${html`<div class="btns"><${Btn} kind="mat" onClick=${() => nav.sheet('text', { title: 'Ingredient without values', placeholder: 'Salt to taste', onSave: v => v && put({ text: v }) })}>Just text<//><${Btn} onClick=${() => nav.back()}>${n ? `Done, ${n} added` : 'Done'}<//></div>`}><div style="margin:0 -16px"><${FoodBrowser} onTap=${open} onCreate=${name => nav.sheet('new-food', { name, onDone: id => open({ f: id }) })} /></div><//>`;
}

// ---------- A batch with other amounts ----------
// Under the amount, when you log or plan a recipe: the way to change what went into the pot this time, and what is different once you did. "from" is the
// day it was cooked, when it is the batch you logged last time.
const name = f => F.label(S.foodById(f)) || 'Deleted food';
export function Batch({ r, mix, from, onChange }) {
  if (!r?.items?.some(i => i.f)) return null;
  const open = () => nav.sheet('batch', { r: r.id, mix, onDone: onChange });
  if (!mix) return html`<div style="margin-top:12px"><${Btn} kind="mat" cls="sm" icon="edit" onClick=${open}>Change the amounts<//></div>`;
  const l = F.changes(r, mix), few = l.length > 5 ? l.slice(0, 4) : l, serves = r.serves || 1;
  return html`<div class="batch"><b>${!from ? 'Your own amounts' : from === ymd() ? 'Your batch from today' : `Your batch from ${fmtShort(fromYmd(from))}`}</b>
    <ul>${few.map(([f, was, now]) => html`<li key=${f}><span>${name(f)}</span><b>${now ? F.amount(...now) : 'left out'}</b><small>${!was ? 'added' : now ? `not ${F.amount(...was)}` : ''}</small></li>`)}${mix.serves !== serves && html`<li><span>Portions</span><b>${trim(mix.serves)}</b><small>not ${trim(serves)}</small></li>`}</ul>${l.length > few.length && html`<p class="small soft">and ${l.length - few.length} more</p>`}
    <div class="btns"><${Btn} kind="line" cls="sm" onClick=${open}>Change<//><${Btn} kind="line" cls="sm" onClick=${() => onChange(null)}>As in the recipe<//></div></div>`;
}
// The ingredients of the whole batch, each with its amount. What they make of one portion stands on top and follows along.
// A field shows two decimals. As long as nobody touches it, the recipe's own number counts, such as a third of a cup.
const exact = i => (!i ? 0 : i.was && i.u === i.was[1] && i.q === trim(i.was[0]) ? i.was[0] : parseNum(i.q) || 0);
export function BatchSheet({ r: id, mix, onDone }) {
  S.useData();
  const r = S.recipe(id), serves = r?.serves || 1, [d, set] = useState(() => {
    const more = mix ? [...mix.items] : [], rows = (r?.items || []).filter(i => i.f).map(i => { const k = more.findIndex(x => x[0] === i.f), [, q, u] = !mix ? [0, i.q, i.u] : k < 0 ? [0, 0, i.u] : more.splice(k, 1)[0]; return { key: i.id, f: i.f, q: trim(q), u, was: [i.q, i.u] }; });
    return { serves: mix?.serves || serves, rows: [...rows, ...more.map(([f, q, u]) => ({ key: uid('i'), f, q: trim(q), u }))] };
  });
  nav.useAsk([d.serves, d.rows.map(i => [i.f, exact(i), i.u])]); if (!r) return null;
  const items = d.rows.map(i => [i.f, exact(i), i.u]).filter(i => i[1] > 0), now = F.mixOf(r, items, d.serves), t = F.recipeTotals(F.dish(r, now)), was = F.recipeInfo(r).per, row = (key, p) => set(x => ({ ...x, rows: x.rows.flatMap(i => (i.key !== key ? [i] : p ? [{ ...i, ...p }] : [])) }));
  const diff = ['kcal', 'p'].map((k, i) => { const v = Math.round((t.per[k] || 0) - (was[k] || 0)); return v ? `${big(Math.abs(v))} ${i ? 'g protein' : 'kcal'} ${v > 0 ? 'more' : 'less'}` : null; }).filter(Boolean);
  const add = () => nav.sheet('pick-food', { title: 'Add to this batch', onPick: f => nav.sheet('amount', { f, pick: (q, u) => set(x => ({ ...x, rows: [...x.rows, { key: uid('i'), f, q: trim(q), u }] })) }) });
  // The recipe with these amounts. What has no values, and the notes, stay where they are.
  const like = () => { const left = [...d.rows], of = i => { const k = left.findIndex(x => x.key === i.id); return k < 0 ? null : left.splice(k, 1)[0]; }, kept = (r.items || []).flatMap(i => { if (!i.f) return [i]; const x = of(i), q = exact(x); return q > 0 ? [{ ...i, q, u: x.u }] : []; }); return { serves: d.serves, items: [...kept, ...left.filter(x => exact(x) > 0).map(x => ({ id: uid('i'), f: x.f, q: exact(x), u: x.u, note: '' }))], ...(r.cooked ? { cooked: Math.round(F.dish(r, now).cooked) || null } : {}) }; };
  const into = () => { const old = S.raw('recipes', id); S.save('recipes', { ...own({ ...r, preset: false }), id, ...like() }); nav.back(() => { onDone(null); nav.toast('The recipe has these amounts now.', ['Undo', () => { if (old) S.save('recipes', old); else S.restore('recipes', id); onDone(now); }]); }); };
  const copy = () => { const c = S.save('recipes', { ...clone(own({ ...r, preset: false })), id: uid('r'), created: undefined, star: undefined, photos: [], custom: true, name: `${r.name} (own amounts)`, ...like(), items: like().items.map(i => ({ ...i, id: uid('i') })) }); nav.toast(`“${c.name}” added to your recipes.`); };
  return html`<${Sheet} title="Your batch" tall foot=${html`<${Btn} cls="full" disabled=${!items.length} onClick=${() => nav.back(() => onDone(now))}>Done<//>`}>
    <div class="stick"><${Facts4} n=${t.per} /><p class="small soft" role="status">${!now ? 'One portion, as in the recipe.' : `One portion${diff.length ? `: ${diff.join(', ')} than in the recipe` : ''}.`}</p></div>
    <div class="f side" style="margin:14px 0 2px"><span>Portions it makes</span><${Stepper} label="Portions" value=${d.serves} min=${1} max=${50} step=${1} decimal onChange=${v => set(x => ({ ...x, serves: v }))} /></div>
    <p class="small soft">The amounts are for the whole batch.</p>
    <ul>${d.rows.map(i => { const q = exact(i), n = name(i.f), same = i.was && q === i.was[0] && i.u === i.was[1]; return html`<li key=${i.key} class=${cx('pricel mixr', !q && 'gone')}><span class="grow"><b>${n}</b><span class="small soft">${!q ? 'Left out' : !i.was ? 'Added' : same ? '' : `Recipe: ${F.amount(...i.was)}`}</span></span>
      <span class="box"><input type="text" inputmode="decimal" autocomplete="off" aria-label=${`${n}, ${F.unitName(i.u, 2)}`} value=${i.q} onFocus=${e => e.target.select()} onInput=${e => row(i.key, { q: e.target.value.replace(/[^\d.,]/g, '') })} /><small>${F.unitName(i.u, q > 1 ? 2 : q)}</small></span>
      ${same ? html`<${IconBtn} n="close" label=${`Leave out ${n}`} onClick=${() => row(i.key, { q: '0' })} />` : i.was ? html`<${IconBtn} n="undo" label=${`${n} as in the recipe`} onClick=${() => row(i.key, { q: trim(i.was[0]), u: i.was[1] })} />` : html`<${IconBtn} n="trash" label=${`Remove ${n}`} onClick=${() => row(i.key, null)} />`}</li>`; })}</ul>
    <div class="gap"><${Btn} kind="mat" cls="sm" icon="plus" onClick=${add}>Add an ingredient<//></div>
    ${now && html`<div class="gap2"><p class="small soft">This is only for what you log or plan now. The recipe stays as it is, unless you want it otherwise:</p><div class="btns wrap" style="margin-top:10px"><${Btn} kind="line" cls="sm" onClick=${into}>Save into the recipe<//><${Btn} kind="line" cls="sm" onClick=${copy}>Save as a new recipe<//></div></div>`}<//>`;
}
export { AmountPick };
