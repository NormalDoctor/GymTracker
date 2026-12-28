// Machine settings: the line over the sets while you train, the sheet to change them, and the section on the page of an exercise.
import { html, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as M from '../lib/machines.js';
import * as nav from '../nav.js';
import { Btn, Icon, Row, Sec, Sheet } from '../ui.js';
import { gymName, gyms, several } from '../lib/gyms.js';

export const editMachine = (ex, at) => nav.sheet('machine', { id: ex, at });
// How the machine has to be, or a way to note it. For anything that is no machine only once there is something to say.
export function MachineLine({ ex, at, ask }) {
  if (!S.feature('machine')) return null; const text = M.settingsText(ex.id, at);
  if (text) return html`<button type="button" class="mline" aria-label=${`${M.title(ex)}: ${text}. Change`} onClick=${() => editMachine(ex.id, at)}><${Icon} n="filter" /><b>${text}</b></button>`;
  return ask && M.isMachine(ex) ? html`<button type="button" class="mline none" onClick=${() => editMachine(ex.id, at)}><${Icon} n="filter" /><span>Add machine settings</span></button>` : null;
}
export function MachineSheet({ id, at = M.here() }) {
  const ex = S.exercise(id), was = M.settingsOf(id, at), names = M.namesFor(ex), [d, set] = useState(() => ({ rows: was.length ? was.filter(r => r[0]).map(([n, v]) => ({ n, v })) : names.slice(0, 2).map(n => ({ n, v: '' })), note: was.find(r => !r[0])?.[1] || '' })); nav.useAsk(d);
  const row = (i, p) => set({ ...d, rows: d.rows.map((r, k) => (k === i ? { ...r, ...p } : r)) }), add = r => set({ ...d, rows: [...d.rows, r] }), left = names.filter(n => !d.rows.some(r => r.n === n)), empty = !d.note.trim() && d.rows.every(r => !String(r.v).trim());
  const others = several() && empty ? gyms().filter(g => g.id !== at).map(g => [g, M.settingsOf(id, g.id)]).filter(x => x[1].length) : [];
  const save = () => nav.back(() => M.keep(id, [...d.rows.map(r => [r.n.trim(), String(r.v).trim()]).filter(r => r[0] && r[1]), ...(d.note.trim() ? [['', d.note.trim()]] : [])], at));
  return html`<${Sheet} title=${M.title(ex)} foot=${html`<${Btn} cls="full" onClick=${save}>Save<//>`}><p class="soft" style="margin-bottom:12px">${ex.name}${several() ? `, in ${gymName(at)}. Each of your gyms has its own.` : '. You see it whenever you do this exercise.'}</p>
    ${others.map(([g, l]) => html`<div class="hint" key=${g.id} style="margin-bottom:12px"><p class="grow"><b style="color:var(--ink)">${g.name}</b><br />${M.inWords(l)}</p><${Btn} kind="line" cls="sm" onClick=${() => set({ rows: l.filter(r => r[0]).map(([n, v]) => ({ n, v })), note: l.find(r => !r[0])?.[1] || '' })}>Take over<//></div>`)}
    ${d.rows.map((r, i) => html`<div class="mrow" key=${i}>${r.own ? html`<input type="text" class="grow" aria-label="What is it?" placeholder="What is it?" maxlength="30" value=${r.n} onInput=${e => row(i, { n: e.target.value })} />` : html`<span class="grow">${r.n}</span>`}<div class="step" role="group" aria-label=${r.n || 'Value'}><button type="button" aria-label=${`${r.n || 'Value'}: less`} disabled=${!String(r.v).trim()} onClick=${() => row(i, { v: M.step(r.v, -1) })}><${Icon} n="minus" s=${20} /></button>
      <label class="val"><input type="text" aria-label=${r.n || 'Value'} autocomplete="off" maxlength="12" enterkeyhint="done" value=${r.v} placeholder="–" style=${{ width: Math.max(2, String(r.v).length) + 0.6 + 'ch' }} onFocus=${e => { const t = e.target; setTimeout(() => document.activeElement === t && t.select(), 0); }} onInput=${e => row(i, { v: e.target.value })} /></label><button type="button" aria-label=${`${r.n || 'Value'}: more`} onClick=${() => row(i, { v: M.step(r.v, 1) })}><${Icon} n="plus" s=${20} /></button></div></div>`)}
    <div class="chips wrap" style="margin:14px 0 0;padding:0">${left.map(n => html`<button type="button" class="chip" key=${n} onClick=${() => add({ n, v: '' })}>+ ${n}</button>`)}<button type="button" class="chip" onClick=${() => add({ n: '', v: '', own: true })}>+ Something else</button></div>
    <label class="f"><span>In your own words</span><input type="text" id="machine-note" maxlength="120" autocomplete="off" value=${d.note} placeholder="Second hole, wide grip" onInput=${e => set({ ...d, note: e.target.value })} /></label>
    <p class="small soft gap">Lines without a value are left out.</p><//>`;
}
// On the page of an exercise: one line for each gym
export function MachineSection({ ex }) {
  if (!S.feature('machine')) return null; const list = several() ? gyms().map(g => [g.id, g.name]) : [[M.here(), '']], any = list.some(([id]) => M.settingsOf(ex.id, id).length); if (!any && !M.isMachine(ex)) return null;
  return html`<${Sec} title=${M.title(ex)}>${list.map(([id, name], i) => { const t = M.settingsText(ex.id, id); return html`<${Row} key=${id} cls=${i === list.length - 1 ? 'last' : ''} onClick=${() => editMachine(ex.id, id)} left=${html`<${Icon} n="filter" />`} title=${t || 'Not noted yet'} sub=${name || (t ? 'Shown while you train' : 'Seat, pads, pins: whatever you set before you start')} chevron />`; })}<//>`;
}
