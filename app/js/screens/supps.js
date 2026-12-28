// Supplements: ticking them off on Today and on the Stack page under Food, and putting the stack together there.
import { html, useRef, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as X from '../lib/supps.js';
import * as St from '../lib/stats.js';
import * as nav from '../nav.js';
import * as phone from '../phone.js';
import { Btn, Icon, IconBtn, Plate, Row, Sec, Seg, Shaft, Sheet, SidePlate, Stepper, Toggle } from '../ui.js';
import { NUTRIENTS } from '../data/nutrients.js';
import { nextColor } from '../lib/plates.js';
import { DOW, DOW_LONG, cx, fmtShort, fromYmd, parseNum, plural, plus, trim, ymd } from '../lib/util.js';
import { clock, offerReminder, remindOf } from './android.js';
import { openDay } from './food.js';

// Every supplement has a plate, by its place in the stack
const colors = () => new Map(X.list().map((s, i) => [s.id, nextColor(i)]));

// ---------- Ticking off ----------
function Ticks({ date, list }) {
  const c = colors();
  return html`<div class="supps">${list.map(s => { const n = X.taken(date, s.id), ok = n >= s.times, of = s.times > 1 && `${n} of ${s.times}`; return html`<button type="button" key=${s.id} data-c=${c.get(s.id)} aria-pressed=${ok} aria-label=${[s.name, s.dose, of].filter(Boolean).join(', ')} onClick=${() => { navigator.vibrate?.(ok ? 6 : 12); X.tap(date, s); }}><span class="tick">${ok ? html`<${Icon} n="check" />` : n > 0 ? n : ''}</span><span class="grow"><b>${s.name}</b>${(s.dose || of) && html`<small>${s.dose}${s.dose && of && ', '}${of && html`<span class="nowrap">${of}</span>`}</small>`}</span></button>`; })}</div>`;
}
// On Today, as long as there is something to take
export function Supps({ date }) {
  const l = X.onDay(date), done = l.filter(s => X.full(date, s)).length;
  if (!l.length) return null;
  return html`<${Sec} title="Supplements" right=${html`<span class="flex" style="gap:12px"><span class="soft small">${done === l.length ? 'All taken' : `${done} of ${l.length}`}</span><button type="button" class="link small" onClick=${() => openDay(date, 'stack')}>Your stack</button></span>`}><${Ticks} date=${date} list=${l} /><//>`;
}

// ---------- The Stack page ----------
// For the week on top: how much of a day's stack you took
export const tookOn = d => {
  const l = X.onDay(d), n = l.filter(s => X.full(d, s)).length, share = l.length ? n / l.length : 0;
  return { say: !l.length ? 'nothing to take' : d > ymd() ? `${l.length} to take` : `${n} of ${l.length} taken`, col: html`${share > 0 && html`<i class="took" style=${{ height: share * 100 + '%' }}></i>`}${share < 1 && l.length > 0 && html`<i class="pl" style=${{ height: (1 - share) * 100 + '%' }}></i>`}` };
};
// The stack as plates on a bar: what you took is on it, the rest waits as outlines.
function StackBar({ date, list }) {
  const c = colors(), on = list.filter(s => X.full(date, s)), left = list.filter(s => !on.includes(s)), n = list.length, w = Math.min(38, 286 / n - 5), x = i => 54 + i * (w + 5), was = useRef({}), before = was.current.date === date ? was.current.on : null, slid = before && on.find(s => !before.includes(s.id));
  was.current = { date, on: on.map(s => s.id) };
  return html`<svg class="bar stackbar" viewBox="0 0 360 88" role="img" aria-label=${`${on.length} of ${n} on the bar`}><${Shaft} y=${44} sleeveEnd=${354} />
    ${left.map((s, i) => html`<rect key=${s.id} data-c=${c.get(s.id)} x=${x(on.length + i)} y="4" width=${w} height="80" rx="6" fill="var(--paper)" stroke="var(--edge)" stroke-width="2" stroke-dasharray="4 4" />`)}
    ${on.map((s, i) => html`<g key=${s.id} data-c=${c.get(s.id)} class=${s === slid ? 'slide' : null}><${SidePlate} c=${c.get(s.id)} x=${x(i)} y=${4} w=${w} /></g>`)}</svg>`;
}
const words = l => (l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}` : l[0] || '');
const whenText = s => { const often = s.times === 2 ? ', twice a day' : s.times > 2 ? `, ${s.times} times a day` : ''; return (s.when === 'train' ? 'On training days' : s.when === 'days' && s.days.length < 7 ? words(s.days.map(d => DOW[d])) : 'Every day') + often; };
const pauseText = ([from, to]) => (to ? `Paused, starts again on ${fmtShort(fromYmd(plus(to, 1)))}` : `Paused since ${fmtShort(fromYmd(from))}`);
const edit = p => nav.sheet('supp', p);

export function Stack({ date, head }) {
  const all = X.list(), later = date > ymd(), l = X.onDay(date), open = l.filter(s => !X.full(date, s)), done = l.length - open.length;
  if (!all.length) return html`<div class="pad" style="padding-top:14px"><p class="lead" style="padding:0">Creatine, vitamin D, whatever you take: put your stack together once, then tick it off here or on Today.</p>
    <h2 style="margin:26px 0 12px">What do you take?</h2><div class="chips wrap" style="margin:0;padding:0">${Object.keys(NAMES).map(n => html`<button type="button" class="chip" key=${n} onClick=${() => edit({ name: n })}>${n}</button>`)}</div>
    <div class="gap2"><${Btn} kind="line" cls="full" icon="plus" onClick=${() => edit({})}>Something else<//></div><p class="small soft gap2">The app doesn't recommend any of them, and no amounts. Go by the label.</p></div>`;
  const takeAll = () => { const was = S.day(date); navigator.vibrate?.(12); open.forEach(s => X.take(date, s, s.times)); nav.toast(`${plural(open.length, 'supplement')} ticked off.`, ['Undo', () => S.save('days', was)]); };
  return html`${head}<div class="pad energy">${!l.length ? html`<p class="empty" style="padding:6px 0 0">Nothing to take on this day.</p>`
      : html`<div class="flex" style="align-items:flex-end;min-height:56px"><p class="grow"><b class="huge">${later ? l.length : done}<small>${later ? ' to take' : ` of ${l.length} taken`}</small></b></p>${!later && open.length > 1 && html`<${Btn} kind="line" cls="sm" onClick=${takeAll}>Take all<//>`}</div>
        <${StackBar} date=${date} list=${l} />${later ? html`<ul class="bullets gap">${l.map(s => html`<li key=${s.id}><b>${s.name}</b>${s.dose ? `, ${s.dose}` : ''}</li>`)}</ul>` : html`<${Ticks} date=${date} list=${l} />`}`}</div>
    ${all.some(s => !X.pauseOn(s) && (s.when === 'train' || (s.when === 'days' && s.days.length < 7))) && html`<${WeekPlan} date=${date} list=${all.filter(s => X.week(date).some(d => !X.pauseOn(s, d) || X.taken(d, s.id)))} />`}
    <${Sec} title="Your stack" right=${html`<${Btn} kind="line" cls="sm" icon="plus" onClick=${() => edit({})}>Add<//>`}><p class="soft small">One square for each day it was due, in the last 30 days.</p><ul>${[...all.filter(s => !X.pauseOn(s)), ...all.filter(s => X.pauseOn(s))].map(s => html`<li key=${s.id}><${Line} s=${s} /></li>`)}</ul><//>
    ${phone.android && html`<${Sec} title="Reminder"><${Reminder} /><//>`}`;
}
// One supplement of the stack: when, and how regularly in the last 30 days
function Line({ s }) {
  const r = X.record(s), off = X.pauseOn(s);
  return html`<div class=${cx('suppl', off && 'off')}><button type="button" class="go" aria-label=${`${s.name}. ${off ? pauseText(off) : whenText(s)}${r.due ? `. ${r.done} of the last ${plural(r.due, 'day')}` : ''}. Edit`} onClick=${() => edit({ id: s.id })}><${Plate} c=${colors().get(s.id)} s=${38} /><span class="grow"><b>${s.name}${s.dose && html`<span class="soft">, ${s.dose}</span>`}</b><span class="small soft">${off ? pauseText(off) : `${whenText(s)}${r.run > 2 ? `. ${r.run} in a row` : ''}`}</span>${r.due > 0 && !off && html`<span class="sdots">${r.dots.map((d, i) => html`<i key=${i} class=${d ? 'on' : ''}></i>`)}<b>${r.done} of ${r.due}</b></span>`}</span>${!off && html`<${Icon} n="right" s=${20} />`}</button>
    ${off && html`<${Btn} kind="mat" cls="sm" onClick=${() => { X.save({ ...s, off: X.pauses(s, false) }); nav.toast(`${s.name} is back on your list.`, ['Undo', () => X.save(s)]); }}>Start again<//>`}</div>`;
}
// The week as a plan, once something isn't daily: a plate for what you took, a ring for what is due.
function WeekPlan({ date, list }) {
  const days = X.week(date), today = ymd(), c = colors(), mark = (d, more) => cx(more, d === today && 'now');
  return html`<${Sec} title=${days.includes(today) ? 'This week' : `Week of ${fmtShort(fromYmd(days[0]))}`}><div class="sweek"><span></span>${days.map((d, i) => html`<span key=${d} class=${mark(d, 'dh')}>${DOW[i][0]}</span>`)}
    ${list.map((s, k) => html`<button type="button" key=${s.id} class="nm" onClick=${() => edit({ id: s.id })}>${s.name}</button>${days.map((d, i) => { const is = X.due(s, d), n = X.taken(d, s.id), ok = n >= s.times; return html`<span key=${s.id + d} data-c=${c.get(s.id)} class=${mark(d, k === list.length - 1 && 'end')} role="img" aria-label=${`${DOW_LONG[i]}: ${ok ? 'taken' : is ? (d < today ? 'not taken' : 'to take') : 'nothing'}`}>${ok ? html`<i class="yes"><${Icon} n="check" s=${14} /></i>` : is || n ? html`<i class=${cx('due', d < today && 'miss')}>${n > 0 ? n : ''}</i>` : html`<i class="no"></i>`}</span>`; })}`)}</div><//>`;
}
function Reminder() {
  const r = remindOf('supps'), quiet = X.list().filter(s => X.quiet(s) && !X.pauseOn(s)).map(s => s.name);
  return html`<${Row} cls="last" onClick=${() => nav.go('reminders', { at: 'supps' })} title=${r.on ? `At ${clock(r.at)}` : 'Off'} sub=${r.on && !phone.info.notify ? 'Your phone doesn\'t let GymTracker show notifications. Tap to allow it' : r.on ? `Only if something is still open${quiet.length ? `. Without ${words(quiet)}` : ''}` : `Your phone can remind you at ${clock(r.at)} of what is still open`} chevron />`;
}

// ---------- Adding and changing one ----------
// Names to pick from, with the vitamin or mineral each of them holds. No amounts: those are on the pack.
const NAMES = { Creatine: null, 'Vitamin D': 'vd', 'Omega-3': 'epa', Magnesium: 'mg', Zinc: 'zn', 'Vitamin B12': 'b12', 'Vitamin C': 'vc', Iron: 'fe', Multivitamin: null, Caffeine: null };
export function SuppEdit({ id, name }) {
  const was = id && X.list().find(s => s.id === id), off = was && X.pauseOn(was), given = n => (NAMES[n] ? [[NAMES[n], '']] : []);
  const [d, set] = useState(() => (was ? { ...was, n: Object.entries(was.n || {}).map(([k, v]) => [k, trim(v, 3)]), paused: !!off, until: off?.[1] ? plus(off[1], 1) : '' } : { name: name || '', dose: '', times: 1, when: 'all', days: [0, 2, 4], n: given(name) })), up = p => set(x => ({ ...x, ...p })), ok = d.name.trim(); nav.useAsk(d);
  const pick = n => up({ name: n, n: d.n.length ? d.n : given(n) }), row = (i, p) => up({ n: d.n.map((x, k) => (k === i ? p(x) : x)) }), r = remindOf('supps');
  const save = () => {
    const { paused, until, ...x } = d;
    nav.back(() => { const now = X.save({ ...(was || {}), ...x, name: d.name.trim(), dose: d.dose.trim(), n: Object.fromEntries(d.n.map(([k, v]) => [k, parseNum(v)]).filter(y => y[0] && y[1] > 0)), ...(was && (off || paused) ? { off: X.pauses(was, paused, until) } : {}) }); if (!X.quiet(now) && !X.pauseOn(now)) offerReminder(); });
  };
  const gone = () => nav.back(() => { const list = S.getKV('supps'); X.remove(id); nav.toast(`${was.name} removed.`, ['Undo', () => S.setKV('supps', list)]); });
  return html`<${Sheet} title=${was ? 'Edit' : 'Add a supplement'} tall foot=${html`<${Btn} cls="full" disabled=${!ok} onClick=${save}>Save<//>`}>
    <label class="f" style="margin-top:0"><span>Name</span><input type="text" id="supp-name" value=${d.name} maxlength="60" autocomplete="off" onInput=${e => up({ name: e.target.value })} /></label>
    ${!was && !name && html`<div class="chips wrap" style="margin:10px 0 0;padding:0">${Object.keys(NAMES).filter(n => n !== d.name).map(n => html`<button type="button" class="chip" key=${n} onClick=${() => pick(n)}>${n}</button>`)}</div>`}
    <label class="f"><span>How much</span><input type="text" id="supp-dose" value=${d.dose} maxlength="40" autocomplete="off" placeholder="5 g, 2 capsules" onInput=${e => up({ dose: e.target.value })} /><small>As it says on the pack, or as your doctor told you.</small></label>
    <div class="f side"><span>Times a day</span><${Stepper} label="Times a day" value=${d.times} min=${1} max=${6} onChange=${v => up({ times: v })} /></div>
    <div class="f"><span>When</span><${Seg} label="When" value=${d.when} onChange=${v => up({ when: v })} options=${[['all', 'Every day'], ['train', 'Training days'], ['days', 'I choose']]} />${d.when === 'days' && html`<div class="wdays" role="group" aria-label="Days" style="margin-top:10px">${DOW.map((x, i) => html`<button type="button" key=${i} aria-label=${DOW_LONG[i]} aria-pressed=${d.days.includes(i)} onClick=${() => { const v = d.days.includes(i) ? d.days.filter(y => y !== i) : [...d.days, i].sort(); if (v.length) up({ days: v }); }}>${x[0]}</button>`)}</div>`}</div>
    ${phone.android && ok && html`<div style="margin-top:10px"><${Toggle} on=${!X.quiet(d)} onChange=${v => up({ quiet: !v })} title="Remind me of it" sub=${X.wakes(d.name) && X.quiet(d) ? `Off, because ${clock(r.at)} is late for it.` : r.on ? `At ${clock(r.at)}, if it isn't ticked off by then.` : 'Once the reminder is on. It is in Settings, under Reminders.'} /></div>`}
    <div class="f"><span>Counts towards your vitamins and minerals</span>${d.n.map(([k, v], i) => html`<div class="flex snut" key=${i}><select aria-label="Vitamin or mineral" value=${k} onChange=${e => row(i, x => [e.target.value, x[1]])}>${St.MICROS.filter(m => m !== 'fib').map(m => html`<option key=${m} value=${m}>${NUTRIENTS[m].name}</option>`)}</select><div class="box"><input type="text" inputmode="decimal" aria-label="Amount in one dose" value=${v} placeholder="0" onInput=${e => row(i, x => [x[0], e.target.value])} /><small>${NUTRIENTS[k]?.unit}</small></div><${IconBtn} n="close" label="Remove" onClick=${() => up({ n: d.n.filter((_, j) => j !== i) })} /></div>`)}
      <div><${Btn} kind="mat" cls="sm" icon="plus" onClick=${() => up({ n: [...d.n, ['vd', '']] })}>Add a vitamin or mineral<//></div><small>Optional, for one dose, from the label.${d.n.some(x => x[0] === 'vd') ? ' For vitamin D, 1,000 IU are 25 µg.' : ''}</small></div>
    ${was && html`<div style="margin-top:14px"><${Toggle} on=${d.paused} onChange=${v => up({ paused: v })} title="Pause it" sub="Off your list for a while, such as vitamin D in summer. What you ticked so far stays." />
      ${d.paused && html`<label class="f side" style="margin-top:6px"><span>Starts again on</span><input type="date" id="supp-until" style="width:auto" value=${d.until} min=${plus(ymd(), 1)} onInput=${e => up({ until: e.target.value })} /></label><p class="small soft" style="margin-top:6px">Leave the day empty if you don't know yet.</p>`}</div>
      <button type="button" class="link small gap2" onClick=${gone}>Remove from your stack</button>`}<//>`;
}
