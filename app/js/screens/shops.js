// Shops and restaurants: whose ready-made products show in the lists, and files with foods you added yourself.
import { html } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as nav from '../nav.js';
import { IconBtn, Sec, Toggle, Top } from '../ui.js';
import { SHOPS } from '../data/brands.js';
import { big, fmtFull, plural } from '../lib/util.js';

const LANDS = [['nl', 'Netherlands'], ['pl', 'Poland']];
const off = () => S.settings().shopsOff || [], turn = list => S.setSetting({ shopsOff: SHOPS.map(s => s.id).filter(id => list.includes(id)) });
const counts = () => S.keep('shopCounts', ['foods'], () => { const n = {}; for (const f of S.foods().values()) if (f.shop) n[f.shop] = (n[f.shop] || 0) + 1; return n; });
const thousands = (n, one) => plural(n, one).replace(/^\d+/, x => big(+x));

// ---------- Files with foods ----------
// Foods that came with one file belong together, so a whole file can be hidden or taken out again.
export const sets = () => S.keep('sets', ['foods', 'kv'], () => { const n = new Map(); for (const o of S.rows('foods')) if (o.set && !o.hidden) n.set(o.set, (n.get(o.set) || 0) + 1); const names = S.getKV('sets') || {}; return [...n].map(([id, n]) => ({ id, n, name: names[id]?.name || 'Added foods', at: names[id]?.at })).sort((a, b) => (b.at || 0) - (a.at || 0)); });
const hide = (id, on) => S.setSetting({ setsOff: [...(S.settings().setsOff || []).filter(x => x !== id), ...(on ? [] : [id])] });
async function drop(s) {
  const list = S.rows('foods').filter(o => o.set === s.id && !o.hidden), used = new Set([...S.allMeals().values(), ...S.rows('shopping'), ...S.rows('recipes').flatMap(r => r.items || [])].map(x => x.f).filter(Boolean)), stay = list.filter(o => used.has(o.id));
  if (!await nav.ask({ title: `Delete “${s.name}”?`, body: `${thousands(list.length, 'food')} from this file will be gone from your lists.${stay.length ? ` ${stay.length === 1 ? 'One of them is' : `${big(stay.length)} of them are`} in your log or in a recipe, and ${stay.length === 1 ? 'stays' : 'stay'} there with ${stay.length === 1 ? 'its' : 'their'} values.` : ''}`, ok: 'Delete', bad: true })) return;
  if (stay.length) S.saveMany('foods', stay.map(o => ({ ...o, n: S.foodById(o.id).n, codes: [], hidden: true, gone: true, updated: Date.now() }))); S.removeMany('foods', list.filter(o => !used.has(o.id)).map(o => o.id));
  nav.toast(`“${s.name}” deleted.`, ['Undo', () => S.saveMany('foods', list)]);
}

// What the row in Settings says
export const shopsText = () => { const n = off().filter(id => SHOPS.some(s => s.id === id)).length; return !S.showReady('foods') ? 'Ready-made foods are off' : !n ? 'All of them show' : n === SHOPS.length ? 'None of them show' : `${n} of ${SHOPS.length} hidden`; };

export function Shops() {
  S.useData();
  const away = off(), n = counts(), all = SHOPS.reduce((a, s) => a + (n[s.id] || 0), 0), pick = { all: [], ...Object.fromEntries(LANDS.map(([l]) => [l, SHOPS.filter(s => !s.in.includes(l)).map(s => s.id)])), none: SHOPS.map(s => s.id) }, is = k => pick[k].length === away.length && pick[k].every(id => away.includes(id)), files = sets();
  const line = s => html`<${Toggle} key=${s.id} on=${!away.includes(s.id)} onChange=${v => turn(v ? away.filter(x => x !== s.id) : [...away, s.id])} title=${s.name} sub=${s.eat ? `${s.sub}, ${thousands(n[s.id] || 0, 'item')}` : `${thousands(n[s.id] || 0, 'product')}${s.sub ? `. ${s.sub}` : ''}`} />`;
  return html`<div class="screen"><${Top} title="" /><h1 class="title">Shops and restaurants</h1>
    <div class="pad"><p class="soft">${big(all)} ready-made products come with the app. Switch off what you don't need, and it leaves the lists and the search. What you ate, starred or changed stays, and scanning a barcode finds everything.</p>
      ${!S.showReady('foods') && html`<p class="cue">All ready-made foods are switched off right now. <button type="button" class="link" onClick=${() => S.setReady('foods', true)}>Show them</button></p>`}
      <div class="chips wrap" style="margin:14px 0 0;padding:0" role="radiogroup" aria-label="Show">${[['all', 'All'], ...LANDS, ['none', 'None']].map(([k, t]) => html`<button type="button" class="chip" role="radio" key=${k} aria-checked=${is(k)} onClick=${() => turn(pick[k])}>${t}</button>`)}</div></div>
    <${Sec} title="Shops">${SHOPS.filter(s => !s.eat).map(line)}<//>
    <${Sec} title="Restaurants">${SHOPS.filter(s => s.eat).map(line)}<//>
    ${files.length > 0 && html`<${Sec} title="Files you added"><ul>${files.map(s => html`<li key=${s.id}><div class="rowx"><${Toggle} on=${!(S.settings().setsOff || []).includes(s.id)} onChange=${v => hide(s.id, v)} title=${s.name} sub=${`${thousands(s.n, 'food')}${s.at ? `, added ${fmtFull(s.at)}` : ''}`} /><${IconBtn} n="trash" label=${`Delete ${s.name}`} onClick=${() => drop(s)} /></div></li>`)}</ul><//>`}
    <div class="pad gap2"><p class="small soft">The products of shops and brands are from Open Food Facts, a list kept by volunteers. Those of restaurants are from their own tables. Recipes and menus change, so have a look at the label now and then.</p></div></div>`;
}
