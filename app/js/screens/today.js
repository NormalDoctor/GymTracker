// Today: the next workout as a big colour field, the week as a loaded bar, and what you did last.
import { html } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as T from '../lib/train.js';
import * as F from '../lib/food.js';
import * as nav from '../nav.js';
import { start, startPlanned, startWorkout } from '../actions.js';
import * as W from '../lib/weight.js';
import { Btn, Icon, IconBtn, Ink, Plate, Row, Sec, Spark, WeekBar, useTick } from '../ui.js';
import { EnergyBar, ShareLine } from '../food-ui.js';
import { DOW, DOW_LONG, ago, big, dow, fmtLong, fmtMin, fmtTime, plural, ymd } from '../lib/util.js';
import { whiteOn } from '../lib/plates.js';
import { InstallNote, OfflineNote, Welcome } from './about.js';
import { BackupNote } from './data.js';
import { AutoBackupNote, MakerNote } from './android.js';
import { Entry, add, openDay, setWater } from './food.js';
import { openProgress } from './progress.js';
import { kgText, weigh } from './weight.js';
import { Supps } from './supps.js';
import { RecapNote } from './recap.js';

function Hero() {
  const a = S.active(); useTick(1000, !!a);
  const next = T.nextPlanned(), turn = next ? null : T.rotation(), w = next?.workout || turn;
  const color = a ? a.color : w ? w.color : 'black';
  const names = (a ? a.items.map(i => i.name) : (w?.items || []).map(i => S.exercise(i.ex)?.name)).filter(Boolean);
  const art = (a ? a.items : w?.items || [{ ex: 'back-squat' }]).map(i => S.exercise(i.ex)?.img).find(Boolean) || 'back-squat';
  const when = a ? `Running for ${fmtTime(T.duration(a))}`
    : !w ? 'Ready when you are'
    : !next ? 'Next in turn'
    : next.when === 'today' ? `${next.opt ? 'Optional today' : next.p ? 'Today' : 'Planned for today'}${next.deload ? ', lighter week' : ''}${next.p ? `, week ${next.week} of ${next.p.weeks}` : next.two ? `, week ${'AB'[next.side]}` : ''}`
    : next.when === 'missed' ? `Missed on ${DOW_LONG[next.day]}`
    : `${next.doneToday ? 'Done for today' : 'Rest day'}. Next on ${DOW_LONG[dow(next.date)]}${next.opt ? ', optional' : ''}`;
  const dark = !whiteOn(color);
  return html`<div class=${`field hero ${dark ? 'on-black-ink' : 'on-white-ink'}`} data-c=${color}>
    <div class="flex"><span class="grow when">${fmtLong(new Date())}</span><${IconBtn} n="settings" label="Settings" onClick=${() => nav.go('settings')} style="margin:-4px -8px -4px 0" /></div>
    <h1>${a ? a.name : w ? w.name : 'Pick your first workout'}</h1>
    <p class="when" style="margin-top:8px">${when}</p>
    <div class="mid"><ul>${names.slice(0, names.length > 5 ? 4 : 5).map((n, i) => html`<li key=${i}>${n}</li>`)}${names.length > 5 && html`<li>and ${names.length - 4} more</li>`}</ul><div class="art"><${Ink} img=${art} /></div></div>
    ${a ? html`<${Btn} cls="full" icon="play" onClick=${() => nav.go('log')}>Continue workout<//>`
      : w ? html`<div class="btns"><${Btn} icon="play" onClick=${() => (next ? startPlanned(next) : startWorkout(w.id))}>${next?.when === 'later' ? 'Do it today' : 'Start workout'}<//><${Btn} kind="line" cls="shrink" onClick=${() => nav.go('workout', { id: w.id })} style="flex:0 1 auto">Details<//></div>`
      : html`<div class="btns"><${Btn} onClick=${() => nav.tab('train')}>Choose a workout<//><${Btn} kind="line" onClick=${() => start({ name: 'Workout' })}>Start empty<//></div>`}
  </div>`;
}

// What you've eaten so far, the next meal you planned, and the shortest way to log one.
function Eaten() {
  const date = ymd(), t = F.dayTotals(date), g = F.targets(date), n = t.n, left = (g.kcal || 0) - n.kcal, now = F.mealNow(), order = F.mealsList(date), next = order.map(m => [m, t.plan.filter(e => F.inMeal(e, m.id))]).find(x => x[1].length), glass = S.settings().glass, drunk = F.water(date);
  const protein = g.p ? (n.p >= g.p ? `${Math.round(n.p)} g protein, target reached` : `${Math.round(g.p - n.p)} g protein to go`) : `${Math.round(n.p)} g protein`;
  return html`<${Sec} title="Food today" right=${g.set ? html`<span class="soft small">${big(n.kcal)} of ${big(g.kcal)} kcal</span>` : g.p ? html`<span class="soft small">${big(n.p)} of ${big(g.p)} g protein</span>` : !g.use && html`<button type="button" class="link small" onClick=${() => nav.go('targets')}>Set targets</button>`}>
    <button type="button" class="eatcard" onClick=${() => openDay(date)}><span class="line"><b class="huge">${g.set ? big(Math.abs(left)) : big(n.kcal)}<small> kcal${g.set ? (left >= 0 ? ' left' : ' over') : ''}</small></b><span class="grow"></span><span class="soft">${protein}</span></span><${EnergyBar} n=${n} target=${g.kcal} planned=${t.planned} /></button><${ShareLine} n=${n} goal=${g} />
    ${next && html`<h3 class="lh">Planned for ${next[0].name.toLowerCase()}</h3><ul>${next[1].slice(0, 4).map(e => html`<li key=${e.id}><${Entry} e=${e} /></li>`)}</ul>`}
    <div class="btns gap"><${Btn} kind="line" icon="plus" onClick=${() => add(date, now)}>Add to ${F.low(F.mealName(now))}<//>${S.feature('water') && html`<${Btn} kind="line" style="flex:0 1 auto;padding:0 18px" icon="glass" aria-label=${`Add ${glass} ml of water`} onClick=${() => { setWater(date, drunk + glass); nav.toast(`Water: ${big(drunk + glass)} of ${big(g.water)} ml.`, ['Undo', () => setWater(date, drunk)]); }}>${glass} ml<//>`}</div><//>`;
}

// The trend of the last weeks, and the shortest way to log today's weight.
function Weighed() {
  const l = W.latest(), today = S.weightOn(ymd()), t = W.trend().slice(-24), week = W.change(7);
  return html`<${Sec} title="Weight" right=${l && html`<button type="button" class="link small" onClick=${() => openProgress('weight')}>Trend</button>`}><div class="flex" style="gap:14px;min-height:58px">${l ? html`<button type="button" class="grow flex" style="gap:14px" onClick=${() => openProgress('weight')}><span><b class="wnum">${kgText(l.t)}</b><span class="soft small">${week == null ? 'Your trend' : Math.abs(week) < 0.05 ? 'Steady for 7 days' : `${kgText(Math.abs(week))} ${week < 0 ? 'down' : 'up'} in 7 days`}</span></span><${Spark} ys=${t.map(p => p.t)} w=${72} h=${36} /></button>` : html`<p class="grow soft small">Weigh yourself now and then to see where it's going.</p>`}<${Btn} kind=${today ? 'mat' : 'line'} cls="sm" icon=${today ? 'check' : 'plus'} onClick=${() => weigh()}>${today ? kgText(today.kg) : 'Log'}<//></div><//>`;
}

// A week for the loaded bar: done, still open in your plan, and optional.
export const barOf = w => { const plan = x => (x.workout ? { color: x.workout.color, day: DOW[x.day], date: x.date } : {}); return { goal: w.goal, list: w.done.map(s => ({ id: s.id, color: s.color, day: DOW[dow(s.start)] })), open: w.open.map(plan), extra: w.extra.map(plan) }; };

export function Today() {
  S.useData();
  const week = T.weekState(), recent = S.sessions().slice(0, 4);
  return html`<div class="screen"><${Hero} />
    ${!S.isPersistent() && html`<div class="note"><span>This browser isn't letting the app save. What you log now is gone when you close the page.</span></div>`}
    <${OfflineNote} /><${InstallNote} /><${Welcome} /><${BackupNote} /><${RecapNote} /><${AutoBackupNote} /><${MakerNote} />
    ${S.hasSample() && html`<div class="note"><span class="grow">You're looking at sample data, so every screen has something to show.</span><button type="button" class="link" onClick=${() => nav.sheet('sample')}>Start fresh</button></div>`}
    <${Sec} title="This week" right=${html`<span class="soft small">${week.left ? (week.left === 1 ? 'One to go' : `${week.left} to go`) : week.goal ? 'Goal reached' : 'Nothing planned'}</span>`}>
      <div style="padding:12px 0 2px"><${WeekBar} ...${barOf(week)} onPick=${p => (p.kind ? nav.sheet('week-day', { date: ymd(p.date) }) : nav.go('session', { id: p.id }))} /></div>
    <//>
    <${Eaten} />
    <${Supps} date=${ymd()} />
    ${S.feature('weight') && html`<${Weighed} />`}
    <${Sec} title="Recent workouts" right=${recent.length > 0 && html`<button type="button" class="link small" onClick=${() => nav.go('history')}>All workouts</button>`}>
      ${recent.length ? html`<ul>${recent.map(s => html`<li key=${s.id}><${SessionRow} s=${s} /></li>`)}</ul>` : html`<p class="empty">Workouts you finish show up here.</p>`}
    <//>
    ${!S.active() && html`<div class="pad gap2"><${Btn} kind="line" cls="full" icon="plus" onClick=${() => start({ name: 'Workout' })}>Start an empty workout<//></div>`}
  </div>`;
}

export function SessionRow({ s }) {
  const pr = T.sessionRecords(s).length;
  return html`<${Row} onClick=${() => nav.go('session', { id: s.id })} left=${html`<${Plate} c=${s.color} />`} title=${s.name}
    sub=${`${ago(s.start)}, ${plural(T.setCount(s), 'set')}${s.end === s.start ? '' : ` in ${fmtMin(T.duration(s))}`}`}
    right=${pr > 0 && html`<span class="pr-tag"><${Icon} n="trophy" />${pr}<span class="sr"> ${pr === 1 ? 'record' : 'records'}</span></span>`} chevron />`;
}
