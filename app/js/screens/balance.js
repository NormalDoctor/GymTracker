// Sets per muscle: how a planned week adds up, right under the days while you build it, and the bars that Progress shows for what you did.
import { html, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as T from '../lib/train.js';
import * as nav from '../nav.js';
import { Bodies, Btn, Sec, Seg, Sheet } from '../ui.js';
import { MUSCLES } from '../data/exercises.js';
import { plural, sum, trim } from '../lib/util.js';

export const level = v => (v >= 18 ? 5 : v >= 12 ? 4 : v >= 8 ? 3 : v >= 4 ? 2 : v > 0 ? 1 : 0);              // For the body map: sets a week
export const Scale = () => html`<div class="flex small soft" style="justify-content:center;gap:4px" aria-hidden="true"><span style="margin-right:4px">0 sets</span>${[0, 1, 2, 3, 4, 5].map(i => html`<i key=${i} style=${{ width: '26px', height: '12px', background: `var(--map${i})` }}></i>`)}<span style="margin-left:4px">18 or more</span></div>`;
// The muscles a list shows. These three only turn up when something trains them.
const shown = m => m !== 'neck' && !['adductors', 'abductors'].includes(m), names = l => l.map((m, i) => (i ? MUSCLES[m].toLowerCase() : MUSCLES[m])).join(', ');
// sets: { muscle: number }, extra: how much of it comes from optional workouts. With band it is a week: the range that is enough for most muscles is
// marked, and those without a set are there as well.
export function SetBars({ sets, extra = {}, sel, band = true }) {
  const rows = Object.keys(MUSCLES).filter(m => sets[m] || (band && shown(m))).sort((a, b) => (sets[b] || 0) - (sets[a] || 0)), max = Math.max(band ? 24 : 6, ...Object.values(sets)), pct = v => `${(v / max) * 100}%`;
  return html`<div class="hbars">${rows.map(m => { const all = sets[m] || 0, plus = extra[m] || 0; return html`<span key=${m + 1} style=${sel === m ? 'font-weight:720' : ''}>${MUSCLES[m]}</span><span class="lane" key=${m + 2}>${band && html`<span class="zone" style=${{ left: pct(10), width: pct(10) }}></span>`}${all > plus && html`<i style=${{ width: pct(all - plus) }}></i>`}${plus > 0 && html`<i class="opt-part" style=${{ width: pct(plus) }}></i>`}</span><span class="num" key=${m + 3} style="justify-content:flex-end">${trim(all, 1)}</span>`; })}</div>`;
}

// weeks: the days of one week, or of several in turn, as in a weekly plan or a program. draft: a workout as you are editing it, instead of the saved one.
export function WeekSets({ weeks, draft, h = 230 }) {
  const n = weeks.length, [pick, setPick] = useState('all'), [sel, setSel] = useState(null), one = n > 1 && pick !== 'all' && weeks[+pick], days = one ? one : weeks.flat(), per = one ? 1 : n, all = T.weekSets(days, draft);
  const sets = Object.fromEntries(Object.entries(all).map(([m, [a, b]]) => [m, (a + b) / per])), extra = Object.fromEntries(Object.entries(all).map(([m, [, b]]) => [m, b / per])), opt = Object.values(extra).some(v => v > 0), total = sum(days.map(d => T.workoutOf(d.w, draft)).filter(Boolean).map(w => sum(w.items.map(i => (T.counts(i) ? i.sets.filter(T.isWork).length : 0))))) / per, none = Object.keys(MUSCLES).filter(m => shown(m) && !sets[m]);
  const from = sel ? T.weekSources(days, sel, draft) : [];
  return html`<p class="soft small" style="margin-bottom:12px">${plural(+trim(total, 1), 'set')} a week${opt ? ', with the optional workouts' : ''}. A muscle that only helps counts as half a set. Tap one to see what trains it.</p>
    ${n > 1 && html`<div style="margin-bottom:12px"><${Seg} label="Which week" value=${pick} onChange=${v => { setPick(v); setSel(null); }} options=${[['all', 'Average'], ...weeks.map((_, i) => [String(i), n > 2 ? 'ABCD'[i] : `Week ${'AB'[i]}`])]} /></div>`}
    <div style="padding:4px 0 8px"><${Bodies} h=${h} values=${Object.fromEntries(Object.entries(sets).map(([m, v]) => [m, level(v)]))} onPick=${m => setSel(sel === m ? null : m)} sel=${sel} label="Muscles in this plan" /></div><${Scale} />
    ${sel && html`<p class="cue" role="status"><b>${MUSCLES[sel]}: ${plural(+trim(sets[sel] || 0, 1), 'set')} a week.</b> ${from.length ? `${from.map(([name, v]) => `${name} ${trim(v / per, 1)}`).join(', ')}.` : 'Nothing in this plan trains it.'}</p>`}
    ${none.length > 0 && html`<p class="cue" style="margin-bottom:0"><b>Nothing for:</b> ${names(none)}.</p>`}
    <div style="margin-top:16px"><${SetBars} sets=${sets} extra=${extra} sel=${sel} /></div>
    <p class="small soft gap">The grey band marks 10 to 20 sets a week, the range most research on muscle growth points to. Small muscles also get work from big lifts.${opt ? ' The light part of a bar comes from optional workouts.' : ''}</p>`;
}
// Under the days of an editor, as soon as there is something in them
export const WeekCheck = ({ weeks }) => (weeks.flat().some(d => S.workout(d.w)) ? html`<${Sec} title="Sets per muscle"><${WeekSets} weeks=${weeks} /><//>` : null);

const mine = () => { const m = T.myWeek(); return m ? m.weeks.slice(0, m.two ? 2 : 1) : []; };
// The same as a sheet: for a program (id), for your weekly plan, or for a workout while you edit it, with the week it belongs to
export function WeekSetsSheet({ id, draft }) {
  const c = T.current(), run = c && !c.over && S.feature('programs') ? c.p.pattern : [], has = l => l.flat().some(d => d.w === draft?.id), weeks = id ? S.program(id)?.pattern || [] : !draft ? mine() : has(run) ? run : has(mine()) ? mine() : null, [view, setView] = useState('one'), alone = draft && view === 'one';
  return html`<${Sheet} title="Sets per muscle" tall>${draft && weeks && html`<div style="margin-bottom:14px"><${Seg} label="What to count" value=${view} onChange=${setView} options=${[['one', 'This workout'], ['week', 'Your whole week']]} /></div>`}
    ${alone ? html`<${OneWorkout} w=${draft} />${!weeks && html`<p class="small soft gap">Put it into your weekly plan, and you see here how the whole week adds up.</p>`}` : html`<${WeekSets} key=${view} weeks=${weeks} draft=${draft} h=${250} />`}<//>`;
}
function OneWorkout({ w }) {
  const sets = T.planMuscles(w.items);
  return html`<p class="soft small" style="margin-bottom:12px">What this workout alone gives each muscle. A muscle that only helps counts as half a set.</p><${SetBars} sets=${sets} band=${false} />`;
}
export const setsButton = p => html`<${Btn} kind="mat" cls="sm" icon="chart" onClick=${() => nav.sheet('week-sets', p)}>Sets per muscle<//>`;
