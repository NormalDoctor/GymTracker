// The setup of an exercise: the line over the sets while you train, the sheet to change it, and the section on the page of an exercise.
import { html, useEffect, useRef, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as M from '../lib/machines.js';
import * as nav from '../nav.js';
import { Btn, Icon, IconBtn, Row, Sec, Sheet } from '../ui.js';
import { all, gymName, gyms, matesOf, several } from '../lib/gyms.js';
import { fold } from '../lib/util.js';

export const editMachine = (ex, at) => nav.sheet('machine', { id: ex, at });
// How everything has to be, or a way to note it. For anything that is no machine only once there is something to say.
export function MachineLine({ ex, at, ask }) {
  if (!S.feature('machine')) return null; const text = M.settingsText(ex.id, at);
  if (text) return html`<button type="button" class="mline" aria-label=${`Setup: ${text}. Change`} onClick=${() => editMachine(ex.id, at)}><${Icon} n="filter" /><b>${text}</b></button>`;
  return ask && M.isMachine(ex) ? html`<button type="button" class="mline none" onClick=${() => editMachine(ex.id, at)}><${Icon} n="filter" /><span>Add your setup</span></button>` : null;
}
const asRows = list => list.map(([n, v]) => ({ n, v }));
export function MachineSheet({ id, at = M.here() }) {
  const ex = S.exercise(id), from = M.sourceOf(id, at), [rows, set] = useState(() => asRows(M.settingsOf(id, at))), [name, setName] = useState(''), box = useRef(), fresh = useRef(false); nav.useAsk([rows, name.trim()]);
  const change = (i, p) => set(rows.map((r, k) => (k === i ? { ...r, ...p } : r))), first = useRef(JSON.stringify(rows)), taken = rows.map(r => r.n), ideas = M.proposals(ex, taken, name), others = several() && !rows.length ? M.elsewhere(id, at) : [], mates = matesOf(all().find(g => g.id === at)).filter(g => !g.gone && M.sourceOf(id, g.id) === at);
  // A new one is ready for its value right away
  const add = n => { const t = M.up(n.trim()); setName(''); if (!t) return; if (taken.some(x => fold(x) === fold(t))) { nav.toast(`${t} is already there.`); return; } fresh.current = true; set([...rows, { n: t, v: '' }]); };
  useEffect(() => { if (!fresh.current) return; fresh.current = false; const l = box.current?.querySelectorAll('.val input'); l?.[l.length - 1]?.focus(); }, [rows.length]);
  const save = () => { const t = M.up(name.trim()), l = [...rows, ...(t && !taken.some(x => fold(x) === fold(t)) ? [{ n: t, v: '' }] : [])]; nav.back(() => { if (JSON.stringify(l) !== first.current) M.keep(id, l.map(r => [r.n, String(r.v).trim()]), at); }); };
  return html`<${Sheet} title="Setup" foot=${html`<${Btn} cls="full" onClick=${save}>Save<//>`}><p class="soft" style="margin-bottom:12px">${ex.name}${all().length > 1 ? `, in ${gymName(at)}` : ''}. ${from && from !== at ? `This is the one from ${gymName(from)}. Change it, and ${gymName(at)} has its own.` : mates.length ? `${mates.map(g => gymName(g.id)).join(' and ')} ${mates.length > 1 ? 'show it too, until they have their own' : 'shows it too, until it has its own'}.` : several() ? 'Each of your gyms has its own.' : 'You see it whenever you do this exercise.'}</p>
    ${others.map(([g, l]) => html`<div class="hint" key=${g.id} style="margin-bottom:12px"><p class="grow"><b style="color:var(--ink)">${gymName(g.id)}</b><br />${M.inWords(l)}</p><${Btn} kind="line" cls="sm" onClick=${() => set(asRows(l))}>Take over<//></div>`)}
    <div ref=${box}>${rows.map((r, i) => html`<div class="mrow" key=${r.n}><span class="grow">${r.n}</span><div class="step" role="group" aria-label=${r.n}><button type="button" aria-label=${`${r.n}: less`} disabled=${!String(r.v).trim()} onClick=${() => change(i, { v: M.step(r.v, -1) })}><${Icon} n="minus" s=${20} /></button>
      <label class="val"><input type="text" aria-label=${r.n} autocomplete="off" maxlength="12" enterkeyhint="done" value=${r.v} placeholder="–" style=${{ width: Math.max(2, String(r.v).length) + 0.6 + 'ch' }} onFocus=${e => { const t = e.target; setTimeout(() => document.activeElement === t && t.select(), 0); }} onInput=${e => change(i, { v: e.target.value })} /></label><button type="button" aria-label=${`${r.n}: more`} onClick=${() => change(i, { v: M.step(r.v, 1) })}><${Icon} n="plus" s=${20} /></button></div><${IconBtn} n="close" label=${`Remove ${r.n}`} onClick=${() => set(rows.filter((_, k) => k !== i))} /></div>`)}</div>
    <form onSubmit=${e => { e.preventDefault(); add(name); }}><label class="f"><span>${rows.length ? 'Something else' : 'What do you set?'}</span><div class="flex" style="gap:8px"><input type="text" id="setup-name" class="grow" maxlength="40" autocomplete="off" enterkeyhint="done" value=${name} placeholder="Type it, or pick one" onInput=${e => setName(e.target.value)} /><button class="btn line" disabled=${!name.trim()}>Add</button></div></label></form>
    ${ideas.length > 0 && html`<div class="chips wrap" role="group" aria-label="Suggested names" style="margin:12px 0 0;padding:0">${ideas.map(n => html`<button type="button" class="chip" key=${n} onClick=${() => add(n)}>${n}</button>`)}</div>`}
    <p class="small soft gap">A number is optional. “Wide grip” is fine on its own.</p><//>`;
}
// On the page of an exercise: one line for each gym
export function MachineSection({ ex }) {
  if (!S.feature('machine')) return null; const list = gyms(), any = list.some(g => M.settingsOf(ex.id, g.id).length); if (!any && !M.isMachine(ex)) return null;
  return html`<${Sec} title="Setup">${list.map((g, i) => { const t = M.settingsText(ex.id, g.id); return html`<${Row} key=${g.id} cls=${i === list.length - 1 ? 'last' : ''} onClick=${() => editMachine(ex.id, g.id)} left=${html`<${Icon} n="filter" />`} title=${t || 'Not noted yet'} sub=${list.length > 1 ? gymName(g.id) : t ? 'Shown while you train' : 'Seat, pads, rack: whatever you set before you start'} chevron />`; })}<//>`;
}
