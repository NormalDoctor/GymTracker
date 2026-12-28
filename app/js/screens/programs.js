// Multi-week programs: the list, one program as a grid of plates, and the builder.
import { html, useEffect, useRef, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as T from '../lib/train.js';
import * as nav from '../nav.js';
import { startPlanned } from '../actions.js';
import { ReadyMade } from './train.js';
import { WeekCheck, setsButton } from './balance.js';
import { Btn, Chip, Icon, IconBtn, Plate, Row, Sec, Seg, Sheet, Stepper, Top, openMenu } from '../ui.js';
import { DOW, DOW_LONG, addDays, ago, byName, clone, dow, fmtShort, fmtLong, fromYmd, midnight, plural, uid, weekStart, ymd } from '../lib/util.js';

const perWeek = p => Math.round(p.pattern.reduce((a, w) => a + w.filter(d => !d.opt).length, 0) / p.pattern.length), extras = p => Math.max(...p.pattern.map(w => w.filter(d => d.opt).length));
const summary = p => `${plural(p.weeks, 'week')}, ${plural(perWeek(p), 'day')} a week${extras(p) ? ` and ${extras(p)} optional` : ''}${p.deload?.length ? `, ${plural(p.deload.length, 'lighter week')}` : ''}`;

// The Plan part of Train: what is running, your week, and the programs.
export function Plan() {
  const c = S.feature('programs') ? T.current() : null, busy = c && !c.over && !c.before;
  const now = c && html`<${Sec} title="Running now"><${Row} cls="last" onClick=${() => nav.go('program', { id: c.p.id })} left=${html`<${Cluster} p=${c.p} />`} title=${c.p.name} sub=${c.before ? `Starts on ${fmtLong(c.start)}` : c.over ? 'Finished. Time to pick the next one.' : `Week ${c.week} of ${c.p.weeks}${T.isDeload(c.p, c.week) ? ', lighter week' : ''}`} chevron /><//>`;
  return html`${now}<${YourWeek} c=${busy ? c : null} />${S.feature('programs') && html`<${Programs} />`}`;
}
function Programs() {
  const all = [...S.programs().values()], mine = all.filter(p => S.isMine(p) && (p.name || p.pattern.flat().length)), ready = all.filter(p => !S.isMine(p));
  const line = p => html`<li key=${p.id}><${Row} onClick=${() => nav.go('program', { id: p.id })} left=${html`<${Cluster} p=${p} />`} title=${p.name || 'Untitled program'} sub=${summary(p)} chevron /></li>`;
  return html`<${Sec} title="Your programs" right=${html`<span class="flex" style="gap:8px"><${Btn} kind="mat" cls="sm" onClick=${() => nav.sheet('import')}>Import<//><${Btn} kind="line" cls="sm" icon="plus" onClick=${newProgram}>New<//></span>`}>${mine.length ? html`<ul>${mine.map(line)}</ul>` : html`<p class="empty">A program puts workouts on the days of your week for a set number of weeks, with lighter weeks in between.</p>`}<//>
    <${ReadyMade} kind="programs" list=${ready.map(line)} />`;
}

// ---------- Your week: no end date, the same every week or two weeks in turn ----------
const Repeats = ({ m, change = T.saveWeek }) => html`<${Seg} label="How your week repeats" value=${m.two ? '2' : '1'} onChange=${v => change(x => { x.two = v === '2'; if (x.two) { x.first = ymd(weekStart()); if (!x.weeks[1].length) x.weeks[1] = clone(x.weeks[0]); } })} options=${[['1', 'Every week'], ['2', 'Every two weeks']]} />`;
function YourWeek({ c }) {
  const m = T.myWeek(), edit = () => nav.go('week-edit');
  if (!T.hasWeek()) return html`<${Sec} title="Weekly plan"><p class="soft" style="padding:2px 0 14px">Put your workouts on the days you train. The plan repeats for as long as you like, and Today shows which workout is next.</p><${Btn} kind="line" cls="full" icon="calendar" onClick=${edit}>Plan your week<//><//>`;
  const used = [...new Set(m.weeks.slice(0, m.two ? 2 : 1).flat().map(d => d.w))].map(S.workout).filter(Boolean), opt = m.weeks.slice(0, m.two ? 2 : 1).flat().some(d => d.opt && S.workout(d.w)), side = T.weekSide(new Date(), m), rows = m.two ? [side, 1 - side] : [0];
  return html`<${Sec} title="Weekly plan" right=${html`<${Btn} kind="line" cls="sm" icon="edit" onClick=${edit}>Edit<//>`}>
    ${c && html`<p class="cue" style="margin:0 0 14px">“${c.p.name}” counts while it runs. Your weekly plan is back on ${fmtLong(addDays(c.start, c.p.weeks * 7))}.</p>`}
    <${Repeats} m=${m} />
    <div class="grid-prog" style="margin-top:10px"><span class="dh"></span>${DOW.map(d => html`<span class="dh" key=${d}>${d}</span>`)}
      ${rows.map((s, k) => { const mon = addDays(weekStart(), k * 7), real = !c && T.planOf(mon); return html`<div class=${`wk ${k || c ? '' : 'nowk'}`} key=${'w' + s}><span>${c ? (m.two ? `Week ${'AB'[s]}` : 'Week') : k ? 'Next' : 'Now'}${m.two && !c && html`<small>week ${'AB'[s]}</small>`}</span></div>${DOW.map((_, day) => { const d = m.weeks[s].find(x => x.day === day), w = d && S.workout(d.w), on = real && real.find(x => x.day === day), missed = on && !on.done && !d.opt && !on.early && on.date < midnight();
        return html`<div key=${s + '-' + day} class=${k || c ? '' : 'nowk'}>${w ? html`<${DayPlate} w=${w} opt=${d.opt} done=${on?.done} faint=${missed} label=${`${c ? 'Weekly plan' : k ? 'Next week' : 'This week'}, ${DOW_LONG[day]}: ${w.name}${d.opt ? ', optional' : ''}${on?.done ? ', done' : missed ? ', missed' : ''}`} onClick=${() => (on?.done ? nav.go('session', { id: on.done.id }) : nav.sheet('week-day', { date: ymd(addDays(mon, day)) }))} />` : html`<span class="off"></span>`}</div>`; })}`; })}</div>
    <${Key} used=${used} opt=${opt} /><div class="under" style="margin-top:14px">${setsButton({})}</div><//>`;
}
const Key = ({ used, opt }) => html`<ul class="small" style="display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:12px">${used.map(w => html`<li key=${w.id} class="flex" style="gap:7px"><${Plate} c=${w.color} s=${20} />${w.name}</li>`)}</ul>${opt && html`<p class="small soft gap">A dashed ring marks an optional workout. It isn't part of your weekly goal, and you can't miss it.</p>`}`;
// One day of a plan as a plate: full, small in a lighter week, with a dashed ring when it's optional, with a tick when it's done.
function DayPlate({ w, opt, done, faint, light, label, onClick }) {
  const s = (light ? 24 : 36) - (opt ? 8 : 0), t = light ? 14 : 20;
  return html`<button type="button" aria-label=${label} style=${{ opacity: faint ? 0.28 : 1, position: 'relative', minHeight: '44px', display: 'grid', placeItems: 'center', width: '100%' }} onClick=${onClick}><span class=${opt ? 'opt' : null}><${Plate} c=${w.color} s=${s} /></span>${done && html`<span style="position:absolute;inset:0;display:grid;place-items:center;color:#000"><span style=${{ background: '#fff', borderRadius: '50%', width: t + 'px', height: t + 'px', display: 'grid', placeItems: 'center', boxShadow: '0 0 0 1.6px #000' }}><${Icon} n="check" s=${light ? 11 : 15} /></span></span>`}</button>`;
}
export function WeekDay({ date }) {
  const d = T.plannedOn(fromYmd(date)) || (m => m && { ...m.weeks[T.weekSide(fromYmd(date), m)].find(x => x.day === dow(fromYmd(date))) })(T.myWeek()), w = S.workout(d?.w); if (!w) return null;
  return html`<${Sheet} title=${w.name}><p class="soft" style="margin-bottom:14px">${fmtLong(fromYmd(date))}${d.opt ? ', optional' : ''}</p><p>${w.items.map(i => S.exercise(i.ex)?.name).filter(Boolean).join(', ')}</p>
    <div class="btns gap2"><${Btn} icon="play" onClick=${() => nav.closeSheets(() => startPlanned({ ...d, w: w.id }))}>Start<//><${Btn} kind="line" onClick=${() => nav.closeSheets(() => nav.go('workout', { id: w.id }))}>Open workout<//></div><//>`;
}
export function WeekEdit() {
  S.useData();
  const [m, change, my] = nav.useDraft(() => clone(T.myWeek() || T.EMPTY_WEEK())), side = T.weekSide(new Date(), m), [wk, setWk] = useState(side), cur = m.two ? wk : 0;
  const done = () => { const x = my.get(); if (my.dirty()) S.setKV('myWeek', x.weeks.flat().length ? { ...x, since: ymd() } : null); nav.back(); };
  return html`<div class="screen"><${Top} title="Weekly plan"><${IconBtn} n="more" label="More" onClick=${() => openMenu('Weekly plan', [['reset', 'Undo changes', () => { my.undo(); nav.toast('Changes undone.'); }], m.weeks.flat().length > 0 && ['trash', 'Take all workouts off', () => change(x => { x.weeks = [[], []]; }), true]])} /><${Btn} cls="sm" onClick=${done} style="margin-right:8px">Done<//><//>
    <div class="pad" style="padding-top:4px"><${Repeats} m=${m} change=${change} /><p class="small soft" style="margin-top:10px">${m.two ? 'Week A and week B take turns, for as long as you like.' : 'The same workouts on the same days, for as long as you like.'}</p></div>
    <${Sec} title=${m.two ? `Week ${'AB'[cur]}` : 'Workouts'} right=${m.two && html`<span class="flex" style="gap:6px">${[0, 1].map(i => html`<${Chip} key=${i} on=${cur === i} onClick=${() => setWk(i)}>Week ${'AB'[i]}<//>`)}</span>`}>
      <${Days} list=${m.weeks[cur]} change=${f => change(x => { f(x.weeks[cur]); })} />
      ${m.two && html`<div class="under" style="align-items:center"><p class="small soft grow">This week is week ${'AB'[side]}.</p><${Btn} kind="mat" cls="sm" icon="swap" onClick=${() => change(x => { x.first = ymd(addDays(fromYmd(x.first), 7)); })}>Make it week ${'BA'[side]}<//></div>`}
      <p class="small soft gap">Optional workouts are offered on their day, but they don't count towards your week.${S.feature('programs') ? ' While a program runs, the program counts instead.' : ''}</p><//>
    <${WeekCheck} weeks=${m.weeks.slice(0, m.two ? 2 : 1)} /></div>`;
}
// The seven days with their workouts, for your week and for programs. change gets a function that edits the list of days.
function Days({ list, change }) {
  const choose = day => nav.sheet('choose-workout', { day, now: list.find(d => d.day === day)?.w, onPick: w => nav.back(() => change(l => { const i = l.findIndex(d => d.day === day), was = l[i]; if (i >= 0) l.splice(i, 1); if (w) l.push({ day, w, ...(was?.opt ? { opt: true } : {}) }); l.sort((a, b) => a.day - b.day); })) });
  return html`<ul>${DOW_LONG.map((d, day) => { const slot = list.find(x => x.day === day), w = slot && S.workout(slot.w); return html`<li key=${d}><div class="rowx"><${Row} onClick=${() => choose(day)} left=${w ? html`<${Plate} c=${w.color} s=${38} />` : html`<span style="width:38px;height:38px;display:grid;place-items:center" class="grid-prog"><span class="off" style="min-height:0"></span></span>`} title=${w ? w.name : html`<span class="soft" style="font-weight:500">Rest</span>`} sub=${d} chevron=${!w} />
    ${w && html`<button type="button" class="chip" aria-pressed=${!!slot.opt} aria-label=${`${d}, optional`} onClick=${() => change(l => { const x = l.find(q => q.day === day); if (x.opt) delete x.opt; else x.opt = true; })}>Optional</button>`}</div></li>`; })}</ul>`;
}
const Cluster = ({ p }) => { const cs = [...new Set(p.pattern.flat().map(d => S.workout(d.w)?.color).filter(Boolean))].slice(0, 3); return html`<span style="width:58px;height:44px;position:relative;flex:none;display:block">${(cs.length ? cs : ['steel']).map((c, i) => html`<span key=${c} style=${{ position: 'absolute', left: i * 11 + 'px', top: '4px' }}><${Plate} c=${c} s=${36} /></span>`)}</span>`; };
const newProgram = () => nav.go('program-edit', { fresh: true });

export function ProgramPage({ id }) {
  S.useData();
  const p = S.program(id), c = T.current(), run = c?.p.id === id ? c : null;
  if (!p) return html`<div class="screen"><${Top} title="" /><p class="empty pad">This program has been deleted.</p></div>`;
  const used = [...new Set(p.pattern.flat().map(d => d.w))].map(S.workout).filter(Boolean), empty = !used.length, today = run && T.plannedOn(new Date());
  const copy = () => { const { preset, edited, created, updated, ...r } = clone(p); const n = S.save('programs', { ...r, id: uid('p'), name: `${p.name} (copy)` }); nav.go('program-edit', { id: n.id }); };
  const stop = async () => { if (await nav.ask({ title: `Stop “${p.name}”?`, body: 'The workouts you logged stay in your history. You can start the program again later.', ok: 'Stop program' })) S.setKV('activeProgram', null); };
  const more = () => openMenu(p.name, [['edit', 'Edit', () => nav.go('program-edit', { id })], ['copy', 'Copy', copy], p.edited && ['reset', 'Restore the original', () => S.restore('programs', id)], run && ['stop', 'Stop program', stop], ['trash', 'Delete', async () => { if (await nav.ask({ title: `Delete “${p.name}”?`, body: 'Workouts you logged stay in your history.', ok: 'Delete', bad: true })) { if (run) S.setKV('activeProgram', null); S.removeOrHide('programs', id); nav.back(); } }, true]]);
  return html`<div class="screen"><${Top} title=""><${IconBtn} n="edit" label="Edit" onClick=${() => nav.go('program-edit', { id })} /><${IconBtn} n="copy" label="Copy" onClick=${copy} /><${IconBtn} n="share" label="Share" disabled=${empty} onClick=${() => nav.sheet('share', { kind: 'programs', id })} /><${IconBtn} n="more" label="More" onClick=${more} /><//>
    <h1 class="title">${p.name || 'Untitled program'}</h1><p class="lead">${p.note}</p><p class="pad" style="font-weight:640;margin:6px 0 14px">${summary(p)}</p>
    <div class="pad">${run ? (run.over ? html`<div class="btns"><${Btn} onClick=${() => nav.sheet('start-program', { id })}>Start again<//><${Btn} kind="line" onClick=${() => S.setKV('activeProgram', null)}>Finish<//></div>` : today && !today.done && today.workout ? html`<${Btn} cls="full" icon="play" onClick=${() => startPlanned(today)}>Start today's ${today.workout.name}<//>` : html`<p class="small soft">${run.before ? `Starts on ${fmtLong(run.start)}.` : today?.done ? "Today's workout is done." : 'No workout planned for today.'}</p>`)
      : html`<${Btn} cls="full" disabled=${empty} onClick=${() => nav.sheet('start-program', { id })}>Start this program<//>`}</div>
    ${!empty && html`<${Sec} title="Plan"><${Grid} p=${p} run=${run} />
      <${Key} used=${used} opt=${p.pattern.flat().some(d => d.opt)} />
      ${p.deload?.length > 0 && html`<p class="small soft gap">Small plates mark lighter weeks: about 40% fewer sets with 15% less weight, so you recover and come back stronger.</p>`}<div class="under" style="margin-top:14px">${setsButton({ id })}</div><//>
    <${Sec} title="Workouts"><ul>${used.map(w => html`<li key=${w.id}><${Row} onClick=${() => nav.go('workout', { id: w.id })} left=${html`<${Plate} c=${w.color} />`} title=${w.name} sub=${w.items.map(i => S.exercise(i.ex)?.name).filter(Boolean).join(', ')} chevron /></li>`)}</ul><//>`}
    ${empty && html`<div class="pad"><p class="empty">No workouts on the calendar yet.</p><${Btn} kind="line" onClick=${() => nav.go('program-edit', { id })}>Plan the week<//></div>`}</div>`;
}

// Weeks down, days across. Done days are full plates, days ahead are outlined in their colour, missed days are faint.
function Grid({ p, run }) {
  const today = midnight();
  return html`<div class="grid-prog"><span class="dh"></span>${DOW.map(d => html`<span class="dh" key=${d}>${d}</span>`)}
    ${Array.from({ length: p.weeks }, (_, k) => { const week = k + 1, now = run?.week === week && !run.before, light = T.isDeload(p, week), plan = T.weekPlan(p, week); return html`<div class=${`wk ${now ? 'nowk' : ''}`} key=${'w' + week}><span>${now ? 'Now' : `Week ${week}`}${light && html`<small>lighter</small>`}</span></div>${DOW.map((_, day) => { const d = plan.find(x => x.day === day), w = d && S.workout(d.w), date = run && addDays(run.start, k * 7 + day), done = run && T.doneOn(run.run, week, day), past = run && date < today && !done;
      return html`<div key=${week + '-' + day} class=${now ? 'nowk' : ''}>${w ? html`<${DayPlate} w=${w} opt=${d.opt} done=${done} faint=${past && !d.opt} light=${light} label=${`Week ${week}, ${DOW_LONG[day]}: ${w.name}${d.opt ? ', optional' : ''}${done ? ', done' : past && !d.opt ? ', missed' : ''}`} onClick=${() => (done ? nav.go('session', { id: done.id }) : nav.sheet('program-day', { id: p.id, week, day }))} />` : html`<span class="off"></span>`}</div>`; })}`; })}</div>`;
}
export function ProgramDay({ id, week, day }) {
  const p = S.program(id), c = T.current(), run = c?.p.id === id ? c : null, d = T.weekPlan(p, week).find(x => x.day === day), w = S.workout(d?.w), date = run && addDays(run.start, (week - 1) * 7 + day);
  if (!w) return null;
  return html`<${Sheet} title=${w.name}><p class="soft" style="margin-bottom:14px">${date ? fmtLong(date) : DOW_LONG[day]}, week ${week}${T.isDeload(p, week) ? ', lighter week' : ''}${d.opt ? ', optional' : ''}</p><p>${w.items.map(i => S.exercise(i.ex)?.name).filter(Boolean).join(', ')}</p>
    <div class="btns gap2">${run && html`<${Btn} icon="play" onClick=${() => nav.closeSheets(() => startPlanned({ w: w.id, week, day, run: run.run, deload: T.isDeload(p, week) }))}>Start<//>`}<${Btn} kind="line" onClick=${() => nav.closeSheets(() => nav.go('workout', { id: w.id }))}>Open workout<//></div><//>`;
}
export function StartProgram({ id }) {
  const p = S.program(id), c = T.current(), mon = weekStart(), first = Math.min(...(p.pattern[0].length ? p.pattern[0].map(d => d.day) : [0]));
  const opts = [[mon, dow(new Date()) <= first ? 'This week' : 'This week, joining in part-way'], [addDays(mon, 7), 'Next Monday']], [at, set] = useState(dow(new Date()) <= first + 1 ? ymd(mon) : ymd(addDays(mon, 7)));
  return html`<${Sheet} title=${`Start ${p.name}`} foot=${html`<${Btn} cls="full" onClick=${() => nav.back(() => { S.setKV('activeProgram', { id, start: at, since: ymd() }); nav.toast('Program started. The next workout is on Today.'); })}>Start<//>`}>
    ${c && c.p.id !== id && html`<p class="cue" style="margin:0 0 14px">This replaces “${c.p.name}”. Your history stays.</p>`}
    ${T.hasWeek() && html`<p class="soft" style="margin:0 0 14px">While it runs, it takes the place of your weekly plan, which comes back afterwards.</p>`}
    <p style="font-weight:640;margin-bottom:8px">When does week 1 begin?</p><div class="chips wrap" style="margin:0;padding:0" role="radiogroup">${opts.map(([d, t]) => html`<button type="button" class="chip" role="radio" aria-checked=${at === ymd(d)} key=${t} onClick=${() => set(ymd(d))}>${t} (${fmtShort(d)})</button>`)}</div>
    <p class="small soft gap2">Week ${p.weeks} ends on ${fmtLong(addDays(fromYmd(at), p.weeks * 7 - 1))}.</p><//>`;
}

// ---------- Builder ----------
export function ProgramEdit({ id, fresh }) {
  S.useData();
  const saved = id && S.program(id), [p, save, my] = nav.useDraft(() => (saved ? clone(saved) : { id: uid('p'), name: '', weeks: 6, deload: [], note: '', pattern: [[]] })), ref = useRef(), [wk, setWk] = useState(0);
  useEffect(() => { if (fresh && !my.dirty()) setTimeout(() => ref.current?.focus(), 200); }, []);
  if (id && !saved) return html`<div class="screen"><${Top} title="" /></div>`;
  const done = () => { const { preset, edited, ...x } = my.get(); if (my.dirty() && (saved || x.name.trim() || x.pattern.flat().length)) S.save('programs', x); nav.back(); };
  const n = p.pattern.length, cur = Math.min(wk, n - 1);
  return html`<div class="screen"><${Top} title=${fresh ? 'New program' : 'Edit program'}><${IconBtn} n="more" label="More" onClick=${() => openMenu('Program', [['reset', 'Undo changes', () => { my.undo(); nav.toast('Changes undone.'); }]])} /><${Btn} cls="sm" onClick=${done} style="margin-right:8px">Done<//><//>
    <div class="pad"><label class="sr" for="p-name">Program name</label><input class="name-in" type="text" id="p-name" ref=${ref} value=${p.name} placeholder="Program name" autocomplete="off" onInput=${e => save(x => { x.name = e.target.value; })} />
      <label class="f"><span class="sr">Description</span><textarea id="p-note" rows="2" style="min-height:64px" value=${p.note || ''} placeholder="What is it for? (optional)" onInput=${e => save(x => { x.note = e.target.value; })}></textarea></label>
      <div class="f"><span>How many weeks</span><${Stepper} label="Weeks" value=${p.weeks} min=${1} max=${26} onChange=${v => save(x => { x.weeks = v; x.deload = (x.deload || []).filter(d => d <= v); })} /></div></div>
    <${Sec} title="Training days" right=${n > 1 ? html`<span class="flex" style="gap:6px">${p.pattern.map((_, i) => html`<${Chip} key=${i} on=${cur === i} onClick=${() => setWk(i)}>Week ${'ABCD'[i]}<//>`)}</span>` : null}>
      <${Days} list=${p.pattern[cur]} change=${f => save(x => { f(x.pattern[cur]); })} />
      <div class="under"><${Btn} kind="mat" cls="sm" icon="repeat" disabled=${n >= 4} onClick=${() => { save(x => { x.pattern.push(clone(x.pattern[cur])); }); setWk(n); }}>${n > 1 ? 'Add another week' : 'Alternate with a different week'}<//>${n > 1 && html`<${Btn} kind="mat" cls="sm" icon="trash" onClick=${() => { save(x => { x.pattern.splice(cur, 1); }); setWk(0); }}>Remove week ${'ABCD'[cur]}<//>`}</div>
      ${n > 1 && html`<p class="small soft gap">The weeks repeat in turn: ${Array.from({ length: Math.min(p.weeks, 6) }, (_, i) => 'ABCD'[i % n]).join(', ')}${p.weeks > 6 ? ' and so on' : ''}.</p>`}<//>
    <${Sec} title="Lighter weeks"><p class="small soft" style="margin-bottom:10px">Every fourth to eighth week, most people do well with less weight and fewer sets. Tap the weeks you want lighter.</p>
      <div class="chips wrap" style="margin:0;padding:0">${Array.from({ length: p.weeks }, (_, i) => i + 1).map(k => html`<${Chip} key=${k} on=${T.isDeload(p, k)} onClick=${() => save(x => { x.deload = T.isDeload(x, k) ? x.deload.filter(d => d !== k) : [...(x.deload || []), k].sort((a, b) => a - b); })}>Week ${k}<//>`)}</div><//>
    <${WeekCheck} weeks=${p.pattern} /></div>`;
}
export function ChooseWorkout({ day, now, onPick }) {
  const all = [...S.workouts().values()].filter(w => w.items.length && (S.isMine(w) || S.showReady('workouts') || w.id === now)).sort((a, b) => (S.isMine(b) ? 1 : 0) - (S.isMine(a) ? 1 : 0) || (S.isMine(a) ? byName(a, b) : 0));
  return html`<${Sheet} title=${DOW_LONG[day]} tall><ul>${now && html`<li><${Row} onClick=${() => onPick(null)} left=${html`<span style="width:44px;display:grid;place-items:center"><${Icon} n="close" /></span>`} title="Rest day" sub="Take the workout off this day" /></li>`}${all.map(w => html`<li key=${w.id}><${Row} onClick=${() => onPick(w.id)} left=${html`<${Plate} c=${w.color} />`} title=${w.name} sub=${w.items.map(i => S.exercise(i.ex)?.name).filter(Boolean).slice(0, 3).join(', ')} right=${now === w.id && html`<${Icon} n="check" />`} /></li>`)}</ul><//>`;
}
export { ago };
