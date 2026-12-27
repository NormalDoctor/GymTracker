// Supplements: ticking them off on Today and under the food log, and setting them up.
import { html, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as X from '../lib/supps.js';
import * as St from '../lib/stats.js';
import * as nav from '../nav.js';
import * as phone from '../phone.js';
import { Btn, Icon, IconBtn, Sec, Seg, Sheet, Stepper } from '../ui.js';
import { NUTRIENTS } from '../data/nutrients.js';
import { DOW, DOW_LONG, parseNum, plural, trim } from '../lib/util.js';

const add = () => nav.sheet('supp', {});
export function Supps({ date, small }) {
  if (!S.feature('supps')) return null;
  const all = X.list(), l = X.dueOn(date), done = l.filter(s => X.full(date, s)).length;
  if (small && !l.length) return null;
  return html`<${Sec} title="Supplements" right=${all.length > 0 && html`<span class="flex" style="gap:12px">${l.length > 0 && html`<span class="soft small">${done === l.length ? 'All taken' : `${done} of ${l.length}`}</span>`}<button type="button" class="link small" onClick=${() => nav.sheet('supps')}>Edit</button></span>`}>
    ${!all.length ? html`<p class="soft small" style="margin-bottom:12px">Creatine, vitamin D, whatever you take every day: tick it off here.</p><${Btn} kind="mat" cls="sm" icon="plus" onClick=${add}>Add one<//>`
      : !l.length ? html`<p class="soft small">None on this day.</p>`
      : html`<div class="supps">${l.map(s => { const n = X.taken(date, s.id), ok = n >= s.times, sub = [s.dose, s.times > 1 && `${n} of ${s.times}`].filter(Boolean).join(', '); return html`<button type="button" key=${s.id} aria-pressed=${ok} aria-label=${`${s.name}${sub ? `, ${sub}` : ''}`} onClick=${() => { navigator.vibrate?.(ok ? 6 : 12); X.tap(date, s); }}><span class="tick">${ok ? html`<${Icon} n="check" />` : n > 0 ? n : ''}</span><span class="grow"><b>${s.name}</b>${sub && html`<small>${sub}</small>`}</span></button>`; })}</div>`}<//>`;
}
export function SuppList() {
  S.useData(); const l = X.list();
  return html`<${Sheet} title="Supplements" tall=${l.length > 4}>
    ${l.length ? html`<ul>${l.map(s => { const r = X.record(s); return html`<li key=${s.id}><button type="button" class="suppl" onClick=${() => nav.sheet('supp', { id: s.id })}><span class="flex"><b class="grow">${s.name}${s.dose && html`<span class="soft" style="font-weight:460">, ${s.dose}</span>`}</b><${Icon} n="right" s=${20} /></span><span class="small soft">${r.due ? `${r.done} of the last ${plural(r.due, 'day')}${r.run > 2 ? `, ${r.run} in a row` : ''}` : 'Nothing ticked yet'}</span>${r.dots.length > 1 && html`<span class="sdots" aria-hidden="true">${r.dots.map((d, i) => html`<i key=${i} class=${d ? 'on' : ''}></i>`)}</span>`}</button></li>`; })}</ul>` : html`<p class="empty" style="padding-top:0">Nothing here yet.</p>`}
    <div class="gap2"><${Btn} kind="line" cls="full" icon="plus" onClick=${add}>Add one<//></div>${phone.android && l.length > 0 && html`<button type="button" class="link small gap" onClick=${() => nav.closeSheets(() => nav.go('reminders'))}>${S.settings().remind.supps.on ? 'Change the reminder' : 'Remind me'}</button>`}<//>`;
}

// Names to pick from, with the vitamin or mineral each of them holds. No amounts: those are on the pack.
const NAMES = { Creatine: null, 'Vitamin D': 'vd', 'Omega-3': 'epa', Magnesium: 'mg', Zinc: 'zn', 'Vitamin B12': 'b12', 'Vitamin C': 'vc', Iron: 'fe', Multivitamin: null, Caffeine: null };
export function SuppEdit({ id }) {
  const was = id && X.list().find(s => s.id === id), [d, set] = useState(() => (was ? { ...was, n: Object.entries(was.n || {}).map(([k, v]) => [k, trim(v, 3)]) } : { name: '', dose: '', times: 1, when: 'all', days: [0, 2, 4], n: [] })), up = p => set(x => ({ ...x, ...p })), ok = d.name.trim(); nav.useAsk(d);
  const pick = name => up({ name, n: NAMES[name] && !d.n.length ? [[NAMES[name], '']] : d.n }), row = (i, p) => up({ n: d.n.map((x, k) => (k === i ? p(x) : x)) });
  const save = () => nav.back(() => { X.save({ ...(was || {}), ...d, name: d.name.trim(), dose: d.dose.trim(), n: Object.fromEntries(d.n.map(([k, v]) => [k, parseNum(v)]).filter(x => x[0] && x[1] > 0)) }); });
  const gone = () => nav.back(() => { X.remove(id); nav.toast(`${was.name} removed.`, ['Undo', () => X.save(was)]); });
  return html`<${Sheet} title=${was ? 'Edit' : 'Add a supplement'} tall foot=${html`<${Btn} cls="full" disabled=${!ok} onClick=${save}>Save<//>`}>
    <label class="f" style="margin-top:0"><span>Name</span><input type="text" id="supp-name" value=${d.name} maxlength="60" autocomplete="off" onInput=${e => up({ name: e.target.value })} /></label>
    ${!was && html`<div class="chips wrap" style="margin:10px 0 0;padding:0">${Object.keys(NAMES).filter(n => n !== d.name).map(n => html`<button type="button" class="chip" key=${n} onClick=${() => pick(n)}>${n}</button>`)}</div>`}
    <label class="f"><span>How much</span><input type="text" id="supp-dose" value=${d.dose} maxlength="40" autocomplete="off" placeholder="5 g, 2 capsules" onInput=${e => up({ dose: e.target.value })} /><small>As it says on the pack, or as your doctor told you.</small></label>
    <div class="f side"><span>Times a day</span><${Stepper} label="Times a day" value=${d.times} min=${1} max=${6} onChange=${v => up({ times: v })} /></div>
    <div class="f"><span>When</span><${Seg} label="When" value=${d.when} onChange=${v => up({ when: v })} options=${[['all', 'Every day'], ['train', 'Training days'], ['days', 'I choose']]} />${d.when === 'days' && html`<div class="wdays" role="group" aria-label="Days" style="margin-top:10px">${DOW.map((x, i) => html`<button type="button" key=${i} aria-label=${DOW_LONG[i]} aria-pressed=${d.days.includes(i)} onClick=${() => { const v = d.days.includes(i) ? d.days.filter(y => y !== i) : [...d.days, i].sort(); if (v.length) up({ days: v }); }}>${x[0]}</button>`)}</div>`}</div>
    <div class="f"><span>Counts towards your vitamins and minerals</span>${d.n.map(([k, v], i) => html`<div class="flex snut" key=${i}><select aria-label="Vitamin or mineral" value=${k} onChange=${e => row(i, x => [e.target.value, x[1]])}>${St.MICROS.filter(m => m !== 'fib').map(m => html`<option key=${m} value=${m}>${NUTRIENTS[m].name}</option>`)}</select><div class="box"><input type="text" inputmode="decimal" aria-label="Amount in one dose" value=${v} placeholder="0" onInput=${e => row(i, x => [x[0], e.target.value])} /><small>${NUTRIENTS[k]?.unit}</small></div><${IconBtn} n="close" label="Remove" onClick=${() => up({ n: d.n.filter((_, j) => j !== i) })} /></div>`)}
      <div><${Btn} kind="mat" cls="sm" icon="plus" onClick=${() => up({ n: [...d.n, ['vd', '']] })}>Add a vitamin or mineral<//></div><small>Optional, for one dose, from the label.${d.n.some(x => x[0] === 'vd') ? ' For vitamin D, 1,000 IU are 25 µg.' : ''}</small></div>
    ${was && html`<button type="button" class="link small gap2" onClick=${gone}>Remove</button>`}<//>`;
}
