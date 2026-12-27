// Multi-week programs: the list, one program as a grid of plates, and the builder.
import { html, useEffect, useRef, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as T from '../lib/train.js';
import * as nav from '../nav.js';
import { startPlanned } from '../actions.js';
import { ReadyMade } from './train.js';
import { Btn, Chip, Icon, IconBtn, Plate, Row, Sec, Sheet, Stepper, Top, openMenu } from '../ui.js';
import { DOW, DOW_LONG, addDays, ago, clone, dow, fmtShort, fmtLong, fromYmd, midnight, plural, uid, weekStart, ymd } from '../lib/util.js';

const perWeek = p => Math.round(p.pattern.reduce((a, w) => a + w.length, 0) / p.pattern.length);
const summary = p => `${plural(p.weeks, 'week')}, ${plural(perWeek(p), 'day')} a week${p.deload?.length ? `, ${plural(p.deload.length, 'lighter week')}` : ''}`;

export function Programs() {
  const c = T.current(), all = [...S.programs().values()], mine = all.filter(p => S.isMine(p) && (p.name || p.pattern.flat().length)), ready = all.filter(p => !S.isMine(p));
  const line = p => html`<li key=${p.id}><${Row} onClick=${() => nav.go('program', { id: p.id })} left=${html`<${Cluster} p=${p} />`} title=${p.name || 'Untitled program'} sub=${summary(p)} chevron /></li>`;
  return html`${c && html`<${Sec} title="Running now"><${Row} cls="last" onClick=${() => nav.go('program', { id: c.p.id })} left=${html`<${Cluster} p=${c.p} />`} title=${c.p.name} sub=${c.before ? `Starts on ${fmtLong(c.start)}` : c.over ? 'Finished. Time to pick the next one.' : `Week ${c.week} of ${c.p.weeks}${T.isDeload(c.p, c.week) ? ', lighter week' : ''}`} chevron /><//>`}
    <${Sec} title="Your programs" right=${html`<span class="flex" style="gap:8px"><${Btn} kind="mat" cls="sm" onClick=${() => nav.sheet('import')}>Import<//><${Btn} kind="line" cls="sm" icon="plus" onClick=${newProgram}>New<//></span>`}>${mine.length ? html`<ul>${mine.map(line)}</ul>` : html`<p class="empty">A program puts workouts on the days of your week and repeats them for several weeks.</p>`}<//>
    <${ReadyMade} kind="programs" list=${ready.map(line)} />`;
}
const Cluster = ({ p }) => { const cs = [...new Set(p.pattern.flat().map(d => S.workout(d.w)?.color).filter(Boolean))].slice(0, 3); return html`<span style="width:58px;height:44px;position:relative;flex:none;display:block">${(cs.length ? cs : ['steel']).map((c, i) => html`<span key=${c} style=${{ position: 'absolute', left: i * 11 + 'px', top: '4px' }}><${Plate} c=${c} s=${36} /></span>`)}</span>`; };
function newProgram() {
  const p = S.save('programs', { id: uid('p'), name: '', weeks: 6, deload: [], note: '', pattern: [[]] });
  nav.go('program-edit', { id: p.id, fresh: true });
}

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
      <ul class="small" style="display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:12px">${used.map(w => html`<li key=${w.id} class="flex" style="gap:7px"><${Plate} c=${w.color} s=${20} />${w.name}</li>`)}</ul>
      ${p.deload?.length > 0 && html`<p class="small soft gap">Small plates mark lighter weeks: about 40% fewer sets with 15% less weight, so you recover and come back stronger.</p>`}<//>
    <${Sec} title="Workouts"><ul>${used.map(w => html`<li key=${w.id}><${Row} onClick=${() => nav.go('workout', { id: w.id })} left=${html`<${Plate} c=${w.color} />`} title=${w.name} sub=${w.items.map(i => S.exercise(i.ex)?.name).filter(Boolean).join(', ')} chevron /></li>`)}</ul><//>`}
    ${empty && html`<div class="pad"><p class="empty">No workouts on the calendar yet.</p><${Btn} kind="line" onClick=${() => nav.go('program-edit', { id })}>Plan the week<//></div>`}</div>`;
}

// Weeks down, days across. Done days are full plates, days ahead are outlined in their colour, missed days are faint.
function Grid({ p, run }) {
  const today = midnight();
  return html`<div class="grid-prog"><span class="dh"></span>${DOW.map(d => html`<span class="dh" key=${d}>${d}</span>`)}
    ${Array.from({ length: p.weeks }, (_, k) => { const week = k + 1, now = run?.week === week && !run.before, light = T.isDeload(p, week), plan = T.weekPlan(p, week); return html`<div class=${`wk ${now ? 'nowk' : ''}`} key=${'w' + week}><span>${now ? 'Now' : `Week ${week}`}${light && html`<small>lighter</small>`}</span></div>${DOW.map((_, day) => { const d = plan.find(x => x.day === day), w = d && S.workout(d.w), date = run && addDays(run.start, k * 7 + day), done = run && T.doneOn(run.run, week, day), past = run && date < today && !done;
      return html`<div key=${week + '-' + day} class=${now ? 'nowk' : ''}>${w ? html`<button type="button" aria-label=${`Week ${week}, ${DOW_LONG[day]}: ${w.name}${done ? ', done' : past ? ', missed' : ''}`} style=${{ opacity: past ? 0.28 : 1, position: 'relative', minHeight: '44px', display: 'grid', placeItems: 'center', width: '100%' }} onClick=${() => (done ? nav.go('session', { id: done.id }) : nav.sheet('program-day', { id: p.id, week, day }))}><${Plate} c=${w.color} s=${light ? 24 : 36} />${done && html`<span style="position:absolute;inset:0;display:grid;place-items:center;color:#000"><span style=${{ background: '#fff', borderRadius: '50%', width: light ? '14px' : '20px', height: light ? '14px' : '20px', display: 'grid', placeItems: 'center', boxShadow: '0 0 0 1.6px #000' }}><${Icon} n="check" s=${light ? 11 : 15} /></span></span>`}</button>` : html`<span class="off"></span>`}</div>`; })}`; })}</div>`;
}
export function ProgramDay({ id, week, day }) {
  const p = S.program(id), c = T.current(), run = c?.p.id === id ? c : null, d = T.weekPlan(p, week).find(x => x.day === day), w = S.workout(d?.w), date = run && addDays(run.start, (week - 1) * 7 + day);
  if (!w) return null;
  return html`<${Sheet} title=${w.name}><p class="soft" style="margin-bottom:14px">${date ? fmtLong(date) : DOW_LONG[day]}, week ${week}${T.isDeload(p, week) ? ', lighter week' : ''}</p><p>${w.items.map(i => S.exercise(i.ex)?.name).filter(Boolean).join(', ')}</p>
    <div class="btns gap2">${run && html`<${Btn} icon="play" onClick=${() => nav.closeSheets(() => startPlanned({ w: w.id, week, day, run: run.run, deload: T.isDeload(p, week) }))}>Start<//>`}<${Btn} kind="line" onClick=${() => nav.closeSheets(() => nav.go('workout', { id: w.id }))}>Open workout<//></div><//>`;
}
export function StartProgram({ id }) {
  const p = S.program(id), c = T.current(), mon = weekStart(), first = Math.min(...(p.pattern[0].length ? p.pattern[0].map(d => d.day) : [0]));
  const opts = [[mon, dow(new Date()) <= first ? 'This week' : 'This week, joining in part-way'], [addDays(mon, 7), 'Next Monday']], [at, set] = useState(dow(new Date()) <= first + 1 ? ymd(mon) : ymd(addDays(mon, 7)));
  return html`<${Sheet} title=${`Start ${p.name}`} foot=${html`<${Btn} cls="full" onClick=${() => nav.back(() => { S.setKV('activeProgram', { id, start: at }); nav.toast('Program started. The next workout is on Today.'); })}>Start<//>`}>
    ${c && c.p.id !== id && html`<p class="cue" style="margin:0 0 14px">This replaces “${c.p.name}”. Your history stays.</p>`}
    <p style="font-weight:640;margin-bottom:8px">When does week 1 begin?</p><div class="chips wrap" style="margin:0;padding:0" role="radiogroup">${opts.map(([d, t]) => html`<button type="button" class="chip" role="radio" aria-checked=${at === ymd(d)} key=${t} onClick=${() => set(ymd(d))}>${t} (${fmtShort(d)})</button>`)}</div>
    <p class="small soft gap2">Week ${p.weeks} ends on ${fmtLong(addDays(fromYmd(at), p.weeks * 7 - 1))}.</p><//>`;
}

// ---------- Builder ----------
export function ProgramEdit({ id, fresh }) {
  S.useData();
  const p = S.program(id), before = useRef(clone(p)), ref = useRef(), [wk, setWk] = useState(0);
  useEffect(() => { if (fresh) setTimeout(() => ref.current?.focus(), 200); return () => { const x = S.program(id); if (x && !x.preset && !x.name && !x.pattern.flat().length) S.remove('programs', id); }; }, []);
  if (!p) return html`<div class="screen"><${Top} title="" /></div>`;
  const save = f => { const { preset, edited, ...rest } = clone(S.program(id)); f(rest); S.save('programs', rest); };
  const undo = () => { const b = before.current; if (b.preset && !b.edited) S.restore('programs', id); else { const { preset, edited, ...r } = b; S.save('programs', r); } nav.toast('Changes undone.'); };
  const n = p.pattern.length, cur = Math.min(wk, n - 1), choose = day => nav.sheet('choose-workout', { day, now: p.pattern[cur].find(d => d.day === day)?.w, onPick: w => nav.back(() => save(x => { x.pattern[cur] = x.pattern[cur].filter(d => d.day !== day); if (w) x.pattern[cur].push({ day, w }); x.pattern[cur].sort((a, b) => a.day - b.day); })) });
  return html`<div class="screen"><${Top} title=${fresh ? 'New program' : 'Edit program'}><${IconBtn} n="more" label="More" onClick=${() => openMenu('Program', [['reset', 'Undo changes', undo]])} /><${Btn} cls="sm" onClick=${() => nav.back()} style="margin-right:8px">Done<//><//>
    <div class="pad"><label class="sr" for="p-name">Program name</label><input class="name-in" type="text" id="p-name" ref=${ref} value=${p.name} placeholder="Program name" autocomplete="off" onInput=${e => save(x => { x.name = e.target.value; })} />
      <label class="f"><span class="sr">Description</span><textarea id="p-note" rows="2" style="min-height:64px" value=${p.note || ''} placeholder="What is it for? (optional)" onInput=${e => save(x => { x.note = e.target.value; })}></textarea></label>
      <div class="f"><span>How many weeks</span><${Stepper} label="Weeks" value=${p.weeks} min=${1} max=${26} onChange=${v => save(x => { x.weeks = v; x.deload = (x.deload || []).filter(d => d <= v); })} /></div></div>
    <${Sec} title="Your week" right=${n > 1 ? html`<span class="flex" style="gap:6px">${p.pattern.map((_, i) => html`<${Chip} key=${i} on=${cur === i} onClick=${() => setWk(i)}>Week ${'ABCD'[i]}<//>`)}</span>` : null}>
      <ul>${DOW_LONG.map((d, day) => { const slot = p.pattern[cur].find(x => x.day === day), w = slot && S.workout(slot.w); return html`<li key=${d}><${Row} onClick=${() => choose(day)} left=${w ? html`<${Plate} c=${w.color} s=${38} />` : html`<span style="width:38px;height:38px;display:grid;place-items:center" class="grid-prog"><span class="off" style="min-height:0"></span></span>`} title=${w ? w.name : html`<span class="soft" style="font-weight:500">Rest</span>`} sub=${d} chevron /></li>`; })}</ul>
      <div class="under"><${Btn} kind="mat" cls="sm" icon="repeat" disabled=${n >= 4} onClick=${() => { save(x => { x.pattern.push(clone(x.pattern[cur])); }); setWk(n); }}>${n > 1 ? 'Add another week' : 'Alternate with a different week'}<//>${n > 1 && html`<${Btn} kind="mat" cls="sm" icon="trash" onClick=${() => { save(x => { x.pattern.splice(cur, 1); }); setWk(0); }}>Remove week ${'ABCD'[cur]}<//>`}</div>
      ${n > 1 && html`<p class="small soft gap">The weeks repeat in turn: ${Array.from({ length: Math.min(p.weeks, 6) }, (_, i) => 'ABCD'[i % n]).join(', ')}${p.weeks > 6 ? ' and so on' : ''}.</p>`}<//>
    <${Sec} title="Lighter weeks"><p class="small soft" style="margin-bottom:10px">Every fourth to eighth week, most people do well with less weight and fewer sets. Tap the weeks you want lighter.</p>
      <div class="chips wrap" style="margin:0;padding:0">${Array.from({ length: p.weeks }, (_, i) => i + 1).map(k => html`<${Chip} key=${k} on=${T.isDeload(p, k)} onClick=${() => save(x => { x.deload = T.isDeload(x, k) ? x.deload.filter(d => d !== k) : [...(x.deload || []), k].sort((a, b) => a - b); })}>Week ${k}<//>`)}</div><//></div>`;
}
export function ChooseWorkout({ day, now, onPick }) {
  const all = [...S.workouts().values()].filter(w => w.items.length && (S.isMine(w) || S.showReady('workouts') || w.id === now)).sort((a, b) => (S.isMine(b) ? 1 : 0) - (S.isMine(a) ? 1 : 0));
  return html`<${Sheet} title=${DOW_LONG[day]} tall><ul>${now && html`<li><${Row} onClick=${() => onPick(null)} left=${html`<span style="width:44px;display:grid;place-items:center"><${Icon} n="close" /></span>`} title="Rest day" sub="Take the workout off this day" /></li>`}${all.map(w => html`<li key=${w.id}><${Row} onClick=${() => onPick(w.id)} left=${html`<${Plate} c=${w.color} />`} title=${w.name} sub=${w.items.map(i => S.exercise(i.ex)?.name).filter(Boolean).slice(0, 3).join(', ')} right=${now === w.id && html`<${Icon} n="check" />`} /></li>`)}</ul><//>`;
}
export { ago };
