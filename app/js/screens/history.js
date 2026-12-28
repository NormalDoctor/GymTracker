// Finished workouts: the summary after training, one past workout, the calendar and list.
import { html, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as T from '../lib/train.js';
import * as nav from '../nav.js';
import { start } from '../actions.js';
import { all as allGyms, byUse, gym, gymName, gymOf, several } from '../lib/gyms.js';
import { PlaceOf } from './gyms.js';
import { Btn, Chip, Icon, IconBtn, Plate, Row, Sec, Sheet, Stepper, Thumb, Top, WeekBar, openMenu } from '../ui.js';
import { DOW, addDays, ago, big, clone, dow, fmtClock, fmtLong, fmtMin, fmtMonth, fmtW, fromYmd, midnight, plural, sum, toUnit, uid, weekStart, ymd } from '../lib/util.js';
import { Table } from './log.js';
import { SessionRow, barOf } from './today.js';
import { nextColor } from '../lib/plates.js';
import { groupName, grouped } from './train.js';

const Facts = ({ s, unit }) => { const v = T.volume(s); return html`<dl class="facts"><div><dt>Time</dt><dd>${s.end === s.start ? '–' : T.duration(s) < 60 ? '< 1 min' : fmtMin(T.duration(s))}</dd></div><div><dt>Sets</dt><dd>${T.setCount(s)}</dd></div>${v > 0 && html`<div><dt>Total lifted</dt><dd>${big(toUnit(v, unit))}<small>${unit}</small></dd></div>`}</dl>`; };
function Records({ s, unit }) {
  const list = T.sessionRecords(s); if (!list.length) return null;
  return html`<${Sec} title=${plural(list.length, 'record')}><ul>${list.map(r => html`<li key=${r.ex + r.k}><${Row} onClick=${() => nav.go('exercise', { id: r.ex, tab: 'history' })} left=${html`<span style="width:40px;height:40px;border-radius:50%;background:#f5be0b;color:#000;display:grid;place-items:center;flex:none"><${Icon} n="trophy" s=${21} /></span>`} title=${r.name} sub=${`${T.recordLabel(r.k)}: ${T.recordValue(r.k, r.v, unit)}, before ${T.recordValue(r.k, r.old, unit)}`} chevron /></li>`)}</ul><//>`;
}

export function Summary({ id }) {
  S.useData();
  const s = S.session(id), unit = S.settings().unit, [done, setDone] = useState(false);
  if (!s) return html`<div class="screen"><${Top} title="" /></div>`;
  const week = T.weekState(s.start), { goal, left } = week, n = week.done.length, w = s.workoutId && S.workout(s.workoutId), changed = w && !s.deload && T.differs(s, w);
  // Compared with the last time on the same machines, because the same number weighs something else on another one
  const before = S.sessions().find(x => x.start < s.start && s.workoutId && x.workoutId === s.workoutId && !x.deload && !s.items.some(i => T.elsewhere(i.ex, x, gymOf(s)))), v = T.volume(s), v0 = before ? T.volume(before) : 0, diff = v0 && v && !s.deload ? Math.round((v / v0 - 1) * 100) : null;
  const saveNew = () => nav.sheet('text', { title: 'Name for the new workout', value: s.name === 'Workout' ? '' : s.name, placeholder: 'Sunday session', onSave: n => { const c = S.save('workouts', { id: uid('w'), name: n || 'My workout', color: nextColor([...S.workouts().values()].filter(x => !x.preset).length), note: '', items: T.toPlan(s) }); S.save('sessions', { ...clone(S.session(id)), workoutId: c.id, name: c.name, color: c.color }); setDone(true); nav.toast(`“${c.name}” saved to your workouts.`); } });
  const update = () => { const { preset, edited, ...rest } = clone(w); S.save('workouts', { ...rest, items: T.toPlan(s, w) }); setDone(true); nav.toast(`“${w.name}” updated.`); };
  return html`<div class="screen"><${Top} title="" noBack><${Btn} cls="sm" onClick=${() => nav.tab('today')} style="margin:6px 10px 0 0">Done<//><//>
    <h1 class="title" style="font-size:36px">Workout saved</h1><p class="lead">${s.name}, ${fmtLong(s.start)}</p><${PlaceOf} s=${s} />
    <div class="pad" style="padding-top:16px"><${WeekBar} ...${barOf(week)} slideLast=${week.done[n - 1]?.id === s.id} /><p style="font-weight:660;margin-top:6px">${left ? `${goal - left} of ${goal} this week.` : !goal ? `${plural(n, 'workout')} this week, with nothing planned.` : n > goal ? `${plural(n, 'workout')} this week. Your ${week.planned ? 'plan had' : 'goal was'} ${goal}.` : `That's all ${goal} for this week.`}</p></div>
    <div class="sec" style="padding-top:4px"><${Facts} s=${s} unit=${unit} />${diff !== null && html`<p class="small soft">${diff === 0 ? 'The same total' : `${Math.abs(diff)}% ${diff > 0 ? 'more' : 'less'} weight in total`} than last time (${ago(before.start, true)}).</p>`}</div>
    <${Records} s=${s} unit=${unit} />
    ${!done && !s.workoutId && html`<${Sec} title="Do this one again?"><p class="soft" style="margin-bottom:12px">Save it as a workout, and next time your sets are waiting for you.</p><${Btn} kind="line" cls="full" onClick=${saveNew}>Save as a workout<//><//>`}
    ${!done && changed && html`<${Sec} title=${`Update “${w.name}”?`}><p class="soft" style="margin-bottom:12px">You trained a little differently from the plan. Keep today's exercises and number of sets for next time?</p><div class="btns"><${Btn} onClick=${update}>Update the plan<//><${Btn} kind="line" onClick=${() => setDone(true)}>Leave it<//></div><//>`}
    <div class="pad gap2"><button type="button" class="link" onClick=${() => nav.go('session', { id })}>See every set</button></div></div>`;
}

export function SessionPage({ id }) {
  S.useData();
  const s = S.session(id), unit = S.settings().unit;
  if (!s) return html`<div class="screen"><${Top} title="" /><p class="empty pad">This workout has been deleted.</p></div>`;
  const fix = () => nav.go('session-edit', { id }), w = s.workoutId && S.workout(s.workoutId);
  const again = () => (w ? start({ workoutId: w.id }) : start({ name: s.name, items: T.toPlan(s) }));
  const more = () => openMenu(s.name, [
    ['edit', 'Correct sets', fix], ['today', 'Date and time', () => nav.sheet('when', { id })], allGyms().length > 1 && ['pin', 'Gym', () => nav.sheet('session-gym', { id }), false, gymName(gymOf(s))],
    ['note', s.note ? 'Edit note' : 'Add a note', () => nav.sheet('text', { title: 'Note', value: s.note, onSave: v => S.save('sessions', { ...clone(S.session(id)), note: v }) })],
    !w && ['copy', 'Save as a workout', () => { const c = S.save('workouts', { id: uid('w'), name: s.name, color: s.color === 'steel' ? 'blue' : s.color, note: '', items: T.toPlan(s) }); nav.go('workout-edit', { id: c.id }); }],
    ['trash', 'Delete', async () => { if (await nav.ask({ title: 'Delete this workout?', body: `${s.name} on ${fmtLong(s.start)} will be gone for good, along with any records it set.`, ok: 'Delete', bad: true })) { S.remove('sessions', id); nav.back(); } }, true]]);
  return html`<div class="screen"><${Top} title=""><${IconBtn} n="edit" label="Correct sets" onClick=${fix} /><${IconBtn} n="more" label="More" onClick=${more} /><//>
    <div class="pad flex" style="gap:14px;align-items:flex-start;padding-bottom:4px"><${Plate} c=${s.color} s=${52} /><div class="grow"><h1>${s.name}</h1><p class="soft" style="margin-top:4px">${fmtLong(s.start)}, ${fmtClock(s.start)}${s.deload ? ', lighter week' : ''}</p></div></div><${PlaceOf} s=${s} />${s.note && html`<p class="pad" style="padding-top:8px">${s.note}</p>`}
      <div class="sec" style="margin-top:14px;padding-top:4px"><${Facts} s=${s} unit=${unit} /></div>
    <${Sec} title="Exercises">${grouped(s.items).map((g, k) => { const rows = g.items.map(([it]) => { const ex = S.exercise(it.ex), won = T.trail(it.ex, it.sets, s.start, gymOf(s)); return html`<li key=${it.id}><div class="row" style="align-items:flex-start"><button type="button" onClick=${() => nav.go('exercise', { id: it.ex, tab: 'history' })} aria-label=${`Open ${it.name}`}><${Thumb} ex=${ex} /></button><span class="grow"><b>${it.name}</b>${it.sets.map((x, n) => html`<span class="flex small" key=${x.id} style="gap:10px;padding-top:3px"><span class="soft" style="width:14px">${x.k === 'work' ? it.sets.slice(0, n + 1).filter(T.isWork).length : { warm: 'W', drop: 'D', fail: 'F' }[x.k]}</span><span class="num" style="font-size:16px;font-weight:620">${T.setText(ex, x, unit, true)}</span>${x.rpe && html`<span class="soft">effort ${x.rpe}</span>`}${won[n].length > 0 && html`<span class="pr-tag" style="font-size:13px;padding:1px 7px 1px 5px"><${Icon} n="trophy" />Record</span>`}</span>`)}${it.note && html`<span class="s" style="margin-top:5px">${it.note}</span>`}</span></div></li>`; });
      return g.items.length > 1 ? html`<div class="linked" key=${k}><div class="lab">${groupName(g.items.length)}</div><ul style="padding-left:16px">${rows}</ul></div>` : html`<ul key=${k} style=${k ? 'border-top:1px solid var(--line)' : ''}>${rows}</ul>`; })}<//>
      <div class="pad gap"><${Btn} kind="line" cls="full" icon="repeat" onClick=${again}>Do it again<//></div></div>`;
}
export function SessionEdit({ id }) {
  S.useData();
  const saved = S.session(id), [x, change, my] = nav.useDraft(() => clone(saved || null));
  if (!saved) return html`<div class="screen"><${Top} title="" /></div>`;
  const done = () => { if (my.dirty()) S.save('sessions', my.get()); nav.back(); };
  return html`<div class="screen"><${Top} title="Correct sets"><${Btn} cls="sm" onClick=${done} style="margin-right:8px">Done<//><//><${Table} sess=${x} edit=${f => change(y => { f(y); })} past /></div>`;
}

export function WhenSheet({ id }) {
  const s = S.session(id), d = new Date(s.start), [date, setDate] = useState(ymd(d)), [time, setTime] = useState(`${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`), [min, setMin] = useState(Math.max(5, Math.round(T.duration(s) / 60))); nav.useAsk([date, time, min]);
  const save = () => { const at = new Date(`${date}T${time || '12:00'}`).getTime(); if (!Number.isFinite(at)) return; S.save('sessions', { ...clone(s), start: at, end: at + min * 60000 }); nav.back(); };
  return html`<${Sheet} title="Date and time" foot=${html`<${Btn} cls="full" onClick=${save}>Save<//>`}><div class="btns"><label class="f" style="margin:0"><span>Date</span><input type="date" id="when-date" value=${date} max=${ymd()} onInput=${e => setDate(e.target.value)} /></label><label class="f" style="margin:0"><span>Started at</span><input type="time" id="when-time" value=${time} onInput=${e => setTime(e.target.value)} /></label></div><div class="f"><span>Length</span><${Stepper} label="Length" value=${min} min=${5} max=${400} step=${5} unit="min" onChange=${setMin} /></div><//>`;
}

export function History() {
  S.useData();
  const all = S.sessions(), [m, setM] = useState(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1).getTime(); }), first = new Date(m), days = {};
  all.forEach(s => { const k = ymd(s.start); (days[k] = days[k] || []).push(s); });
  const n = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate(), list = all.filter(s => { const d = new Date(s.start); return d.getFullYear() === first.getFullYear() && d.getMonth() === first.getMonth(); }), shift = k => setM(new Date(first.getFullYear(), first.getMonth() + k, 1).getTime()), now = ymd(), oldest = all.length ? all[all.length - 1].start : m, streak = weeks(all);
  const tap = d => { const k = ymd(d), hit = days[k]; if (hit?.length === 1) nav.go('session', { id: hit[0].id }); else if (hit) nav.sheet('day', { day: k }); else if (d <= new Date()) nav.sheet('past', { day: k }); };
  return html`<div class="screen"><${Top} title=""><${Btn} kind="line" cls="sm" icon="plus" onClick=${() => nav.sheet('past', {})} style="margin-right:10px">Add a past workout<//><//><h1 class="title">History</h1>
    ${all.length > 0 && html`<p class="lead">${plural(all.length, 'workout')} so far${streak > 1 ? `, and at least one a week for ${streak} weeks in a row` : ''}.</p>`}
    <div class="sec" style="margin-top:18px"><header style="align-items:center"><label class="grow jump"><h2>${fmtMonth(m)}</h2><input type="date" id="history-date" aria-label="Choose a month" min=${ymd(oldest)} max=${now} value=${ymd(first)} onChange=${e => { if (!e.target.value) return; const d = fromYmd(e.target.value); setM(new Date(d.getFullYear(), d.getMonth(), 1).getTime()); }} /></label><${IconBtn} n="left" label="Month before" disabled=${m <= oldest} onClick=${() => shift(-1)} /><${IconBtn} n="right" label="Month after" disabled=${first.getFullYear() === new Date().getFullYear() && first.getMonth() === new Date().getMonth()} onClick=${() => shift(1)} /></header>
      <div class="cal">${DOW.map(d => html`<span key=${d}>${d}</span>`)}${Array.from({ length: dow(first) }, (_, i) => html`<div key=${'x' + i}></div>`)}${Array.from({ length: n }, (_, i) => { const d = new Date(first.getFullYear(), first.getMonth(), i + 1), k = ymd(d), hit = days[k]; return html`<button type="button" key=${k} disabled=${!hit && d > midnight()} class=${k === now ? 'now' : ''} style="opacity:1" aria-label=${`${fmtLong(d)}${hit ? `: ${hit.map(s => s.name).join(', ')}` : ''}`} onClick=${() => tap(d)}>${hit ? html`<span class="disc" data-c=${hit[0].color}>${i + 1}${hit.length > 1 && html`<i data-c=${hit[1].color}></i>`}</span>` : html`<span class=${d > midnight() ? 'soft' : ''}>${i + 1}</span>`}</button>`; })}</div></div>
    <${Sec} title=${list.length ? plural(list.length, 'workout') : 'No workouts this month'} right=${list.length > 0 && html`<span class="soft small">${fmtMin(sum(list.map(T.duration)))} in all</span>`}><ul>${list.map(s => html`<li key=${s.id}><${SessionRow} s=${s} /></li>`)}</ul>${!all.length && html`<p class="empty">Finish a workout and it shows up here with every set.</p>`}<//></div>`;
}
// How many weeks in a row, up to now, have at least one workout.
export function weeks(all) { const set = new Set(all.map(s => ymd(weekStart(s.start)))); let w = weekStart(), n = 0; if (!set.has(ymd(w))) w = addDays(w, -7); while (set.has(ymd(w))) { n++; w = addDays(w, -7); } return n; }

export function DaySheet({ day }) { return html`<${Sheet} title=${fmtLong(new Date(day + 'T12:00'))}><ul>${S.sessions().filter(s => ymd(s.start) === day).map(s => html`<li key=${s.id}><${Row} onClick=${() => nav.closeSheets(() => nav.go('session', { id: s.id }))} left=${html`<${Plate} c=${s.color} />`} title=${s.name} sub=${fmtClock(s.start)} chevron /></li>`)}</ul><//>`; }
// Log something you did earlier: pick the day and the workout, then fill in the sets.
export function PastSheet({ day }) {
  const [date, setDate] = useState(day || ymd(addDays(new Date(), -1))), [time, setTime] = useState('18:00'), [at, setAt] = useState(gym().id);
  const go = w => nav.closeSheets(() => { if (S.active()) { nav.toast('Finish the workout that is running first.'); return; } const when = new Date(`${date}T${time || '18:00'}`).getTime(), a = T.startSession({ workoutId: w?.id || null, name: w ? undefined : 'Workout', start: when, at }); a.manual = true; S.setActive(a); nav.go('log'); });
  const used = [...S.workouts().values()].filter(w => w.items.length && (S.isMine(w) || S.showReady('workouts') || T.lastDone(w.id))).sort((a, b) => (T.lastDone(b.id) || 0) - (T.lastDone(a.id) || 0));
  return html`<${Sheet} title="Add a past workout" tall><div class="btns"><label class="f" style="margin:0"><span>Date</span><input type="date" id="past-date" value=${date} max=${ymd()} onInput=${e => setDate(e.target.value)} /></label><label class="f" style="margin:0"><span>Started at</span><input type="time" id="past-time" value=${time} onInput=${e => setTime(e.target.value)} /></label></div>
    ${several() && html`<div class="f"><span>Where?</span><div class="chips wrap" role="group" aria-label="Where?" style="margin:0;padding:0">${byUse().map(g => html`<${Chip} key=${g.id} on=${at === g.id} onClick=${() => setAt(g.id)}>${gymName(g.id)}<//>`)}</div></div>`}
    <h3 style="margin:22px 0 0">What did you do?</h3><ul><li><${Row} onClick=${() => go(null)} left=${html`<span style="width:44px;display:grid;place-items:center"><${Icon} n="plus" /></span>`} title="Something else" sub="Start empty and add exercises" /></li>${used.map(w => html`<li key=${w.id}><${Row} onClick=${() => go(w)} left=${html`<${Plate} c=${w.color} />`} title=${w.name} sub=${plural(w.items.length, 'exercise')} /></li>`)}</ul><//>`;
}
export { fmtW };
