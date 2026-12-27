// Progress in three parts: training (workouts per week, muscles, strength, records), food and body weight.
import { html, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as T from '../lib/train.js';
import * as nav from '../nav.js';
import { Bodies, Icon, LineChart, Row, Sec, Seg, Spark, Thumb, Words } from '../ui.js';
import { FoodStats } from './stats.js';
import { WeightPage } from './weight.js';
import { MUSCLES } from '../data/exercises.js';
import { DAY, addDays, ago, big, cx, fmtMin, fmtShort, fmtW, plural, sum, toUnit, trim, weekStart, ymd } from '../lib/util.js';
import { RecapRows } from './recap.js';

const at = { tab: 'training' };
export function openProgress(tab) { at.tab = tab; if (nav.currentTab() === 'progress' && nav.getStack().length === 2) { S.changed(); window.scrollTo(0, 0); } else nav.tab('progress'); }
export function Progress() {
  S.useData();
  const tabs = [['training', 'Training'], ['food', 'Food'], S.feature('weight') && ['weight', 'Weight']].filter(Boolean), cur = tabs.some(t => t[0] === at.tab) ? at.tab : 'training', all = S.sessions();
  return html`<div class="screen"><div style="padding-top:calc(14px + env(safe-area-inset-top, 0px))"><${Words} label="Progress" value=${cur} onChange=${v => { at.tab = v; S.changed(); window.scrollTo(0, 0); }} options=${tabs} /></div>
    ${cur === 'food' ? html`<${FoodStats} />` : cur === 'weight' ? html`<${WeightPage} />` : !all.length ? html`<p class="lead" style="padding-top:10px">Finish your first workout and this page starts to fill up: weekly workouts, sets per muscle, strength and records.</p>` : html`<${Weeks} all=${all} /><${Muscles} /><${Strength} all=${all} /><${LatestRecords} all=${all} /><${RecapRows} />`}</div>`;
}

function Weeks({ all }) {
  const [span, setSpan] = useState(12), [m, setM] = useState('n'), unit = S.settings().unit, goal = S.settings().goal;
  const now = weekStart(), first = weekStart(all[all.length - 1].start), n = Math.max(6, Math.min(span, Math.round((now - first) / (7 * DAY)) + 1)), ws = Array.from({ length: n }, (_, i) => { const at = addDays(now, (i - n + 1) * 7); return { at, list: [...T.inWeek(at)].reverse() }; });
  const full = ws.slice(0, -1).filter(w => +w.at >= +first), avg = full.length ? sum(full.map(w => w.list.length)) / full.length : ws[n - 1].list.length;
  const val = { v: w => toUnit(sum(w.list.map(T.volume)), unit), t: w => sum(w.list.map(T.duration)) / 60, s: w => sum(w.list.map(T.setCount)) }[m];
  return html`<${Sec} title="Workouts per week" right=${html`<button type="button" class="link small" onClick=${() => nav.go('history')}>History</button>`}>
    <p class="soft small" style="margin-bottom:12px">${trim(avg, 1)} a week on average${goal ? `, goal ${T.goal()}` : ''}.</p>
    <${Seg} label="What to show" value=${m} onChange=${setM} options=${[['n', 'Workouts'], ['s', 'Sets'], ['v', 'Weight'], ['t', 'Time']]} />
    ${m === 'n' ? html`<div style="margin-top:16px"><div class="stacks" style=${{ height: Math.max(4, ...ws.map(w => w.list.length)) * 17 + 10 + 'px' }} role="img" aria-label=${ws.map(w => `Week of ${fmtShort(w.at)}: ${w.list.length}`).join('. ')}>${ws.map(w => html`<div key=${ymd(w.at)}>${w.list.map(s => html`<i key=${s.id} data-c=${s.color} title=${s.name}></i>`)}</div>`)}</div><div class="xl" aria-hidden="true">${ws.map((w, i) => html`<span key=${i}>${i === n - 1 ? 'Now' : (n - 1 - i) % (n > 8 ? 4 : 2) === 0 ? fmtShort(w.at) : ''}</span>`)}</div></div>`
      : html`<div style="margin-top:10px"><p class="small soft">${{ v: `Total ${unit} lifted per week`, t: 'Minutes trained per week', s: 'Working sets per week' }[m]}. The last point is this week so far.</p><${LineChart} points=${ws.filter(w => +w.at >= +first).map(w => ({ x: +w.at, y: val(w) }))} fmt=${v => (m === 'v' && v >= 10000 ? `${trim(v / 1000, 1)}k` : big(v))} dates=${fmtShort} zero label="Weekly total" /></div>`}
    ${all.length > 40 && m === 'n' && html`<div class="gap"><button type="button" class="link small" onClick=${() => setSpan(span === 12 ? 26 : 12)}>${span === 12 ? 'Show half a year' : 'Show 12 weeks'}</button></div>`}<//>`;
}

function Muscles() {
  const [span, setSpan] = useState('7'), [sel, setSel] = useState(null), days = +span, since = +addDays(new Date(new Date().setHours(0, 0, 0, 0)), -days + 1), list = S.sessions().filter(s => s.start >= since), per = days / 7;
  const sets = Object.fromEntries(Object.entries(T.muscleSets(list)).map(([m, v]) => [m, v / per])), lvl = Object.fromEntries(Object.entries(sets).map(([m, v]) => [m, v >= 18 ? 5 : v >= 12 ? 4 : v >= 8 ? 3 : v >= 4 ? 2 : v > 0 ? 1 : 0]));
  const rows = Object.keys(MUSCLES).filter(m => m !== 'neck' && (sets[m] || !['adductors', 'abductors'].includes(m))).sort((a, b) => (sets[b] || 0) - (sets[a] || 0)), max = Math.max(24, ...Object.values(sets)), who = sel && list.flatMap(s => s.items).filter(i => S.exercise(i.ex)?.main?.includes(sel) || S.exercise(i.ex)?.help?.includes(sel)), names = who ? [...new Set(who.map(i => i.name))] : [];
  return html`<${Sec} title="Muscle map"><p class="soft small" style="margin-bottom:12px">Working sets per muscle. Helping muscles count as half a set. Tap a muscle to see what trained it.</p>
    <${Seg} label="Period" value=${span} onChange=${setSpan} options=${[['7', 'Last 7 days'], ['28', '4-week average']]} />
    <div style="padding:16px 0 8px"><${Bodies} h=${300} values=${lvl} onPick=${m => setSel(sel === m ? null : m)} sel=${sel} label="Muscles trained" /></div>
    <div class="flex small soft" style="justify-content:center;gap:4px" aria-hidden="true"><span style="margin-right:4px">0 sets</span>${[0, 1, 2, 3, 4, 5].map(i => html`<i key=${i} style=${{ width: '26px', height: '12px', background: `var(--map${i})` }}></i>`)}<span style="margin-left:4px">18 or more</span></div>
    ${sel && html`<p class="cue" role="status">${MUSCLES[sel]}: ${plural(+trim(sets[sel] || 0, 1), 'set')}${per > 1 ? ' a week' : ''}. ${names.length ? names.join(', ') + '.' : 'Nothing trained it in this period.'}</p>`}
    <div class="hbars" style="margin-top:18px">${rows.map(m => html`<span key=${m + 1} style=${sel === m ? 'font-weight:720' : ''}>${MUSCLES[m]}</span><span class="track" key=${m + 2}><span class="zone" style=${{ left: `${(10 / max) * 100}%`, width: `${(10 / max) * 100}%` }}></span><i style=${{ width: `${((sets[m] || 0) / max) * 100}%`, display: sets[m] ? 'block' : 'none' }}></i></span><span class="num" key=${m + 3} style="justify-content:flex-end">${trim(sets[m] || 0, 1)}</span>`)}</div>
    <p class="small soft gap">The grey band marks 10 to 20 sets a week, the range most research on muscle growth points to. Small muscles also get work from big lifts.</p><//>`;
}

function Strength({ all }) {
  const unit = S.settings().unit, count = {}; all.slice(0, 60).forEach(s => s.items.forEach(i => { const e = S.exercise(i.ex); if (e?.type === 'wr' || e?.type === 'bw') count[i.ex] = (count[i.ex] || 0) + 1 + (e.star ? 50 : 0) + (e.eq === 'bar' ? 0.5 : 0); }));
  const top = Object.entries(count).filter(([id, n]) => n >= 3 && S.exercise(id)).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([id]) => { const ex = S.exercise(id), wr = ex.type === 'wr', orm = T.ormOn(ex), pts = T.itemsOf(id).filter(h => !h.session.deload).slice(0, 16).reverse().map(h => Math.max(...T.workSets(h.item).map(s => (orm ? T.e1rm(s.w, s.r) : wr ? s.w || 0 : s.r || 0)), 0)).filter(v => v > 0); return { ex, wr, orm, pts }; }).filter(x => x.pts.length > 1);
  if (!top.length) return null;
  const f = (x, v) => (x.wr ? `${fmtW(Math.round(v * 2) / 2, unit)} ${unit}` : plural(v, 'rep'));
  return html`<${Sec} title="Strength"><p class="soft small" style="margin-bottom:4px">Your heaviest set, or most reps for body-weight exercises, over your last sessions.${top.some(x => x.orm) ? ' Marked with 1RM: the estimated one-rep max.' : ''}</p><ul>${top.map(x => { const now = x.pts[x.pts.length - 1], d = now - x.pts[0], pct = Math.round((d / x.pts[0]) * 100); return html`<li key=${x.ex.id}><${Row} onClick=${() => nav.go('exercise', { id: x.ex.id, tab: 'history' })} left=${html`<${Thumb} ex=${x.ex} small />`} title=${x.ex.name} sub=${pct === 0 ? 'Holding steady' : `${pct > 0 ? 'Up' : 'Down'} ${x.wr ? `${Math.abs(pct)}%` : plural(Math.abs(d), 'rep')} in ${x.pts.length} sessions`} right=${html`<span class="flex" style="gap:8px"><${Spark} ys=${x.pts} w=${64} /><span class="num right" style="min-width:66px;white-space:nowrap">${f(x, now)}${x.orm && html`<small style="display:block;font-size:13px;font-weight:560;font-stretch:100%;color:var(--soft);line-height:1.1">1RM</small>`}</span></span>`} /></li>`; })}</ul><//>`;
}

function LatestRecords({ all }) {
  const unit = S.settings().unit, list = all.slice(0, 20).flatMap(s => T.sessionRecords(s).map(r => ({ ...r, at: s.start, id: s.id }))).slice(0, 8);
  if (!list.length) return null;
  return html`<${Sec} title="Latest records"><ul>${list.map((r, i) => html`<li key=${i}><${Row} onClick=${() => nav.go('session', { id: r.id })} left=${html`<span style="width:40px;height:40px;border-radius:50%;background:#f5be0b;color:#000;display:grid;place-items:center;flex:none"><${Icon} n="trophy" s=${21} /></span>`} title=${r.name} sub=${`${T.recordLabel(r.k)}, ${ago(r.at, true)}`} right=${html`<span class="num right nowrap">${T.recordValue(r.k, r.v, unit)}</span>`} /></li>`)}</ul><//>`;
}
export { cx, fmtMin };
