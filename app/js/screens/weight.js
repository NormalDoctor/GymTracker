// The weight tracker: log it in two taps, see the trend, the weeks with average and median, the pace and a goal.
import { html, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as T from '../lib/train.js';
import * as W from '../lib/weight.js';
import * as F from '../lib/food.js';
import * as nav from '../nav.js';
import { Btn, Chip, Icon, IconBtn, LoadedBar, Sec, Seg, Sheet, Stepper, Thumb, Top, useGrow } from '../ui.js';
import { WeekRanges, WeightChart } from '../charts.js';
import { LB, big, cx, fmtLong, fmtMonth, fmtShort, fromYmd, gap, plural, plus, toKg, trim, ymd } from '../lib/util.js';
import { gear } from '../lib/gyms.js';

const open = { span: '3m' };
const unit = () => S.settings().unit, inU = kg => (unit() === 'lb' ? kg / LB : kg);
// Body weight always shows one decimal, so the figures line up.
export const kgText = (kg, u = true) => (kg == null ? '–' : `${inU(kg).toFixed(1)}${u ? ` ${unit()}` : ''}`);
const signed = (kg, d = 1) => { const v = inU(kg).toFixed(d); return +v === 0 ? (0).toFixed(d) : +v > 0 ? `+${v}` : `−${v.slice(1)}`; };
const day0 = d => { const [y, m, x] = d.split('-').map(Number); return Date.UTC(y, m - 1, x) / 864e5; }, near = d => ({ 0: 'today', 1: 'yesterday' }[gap(d, ymd())] || fmtShort(fromYmd(d)));
export const weigh = date => nav.sheet('weigh', { date });

export function WeightPage() {
  S.useData();
  const list = W.all(), l = W.latest(), today = S.weightOn(ymd()), [sel, setSel] = useState(null), [, draw] = useState(0);
  if (!l) return html`<div class="pad" style="padding-top:12px"><p class="lead" style="padding:0">Weigh yourself a few times a week and this page shows where it is going: the trend behind the daily ups and downs, weekly averages and medians, and your pace.</p><${Tips} /><div class="gap2"><${Btn} cls="full" icon="weight" onClick=${() => weigh()}>Log your weight<//></div></div>`;
  const last = list[list.length - 1], t = W.trend(), spans = [['1m', '1 month', 31], ['3m', '3 months', 92], ['6m', '6 months', 183], ['1y', '1 year', 366], ['all', 'All', 1e6]], age = gap(t[0].d, l.d), fit = spans.filter((s, i) => i === 0 || age > spans[i - 1][2] || (s[0] === 'all' && age > 366)).filter(s => s[0] !== 'all' || age > 366), cur = fit.find(s => s[0] === open.span) || fit[fit.length - 1], pts = t.filter(p => gap(p.d, l.d) < cur[2]).map(p => ({ d: p.d, x: p.x, y: inU(p.y), t: inU(p.t) })), week = W.change(7), goal = W.goal(), picked = sel && list.find(e => e.id === sel), pt = picked && t.find(p => p.d === sel);
  const bar = gear().bar, side = asBar(l.t, bar);
  return html`<div class="pad energy"><div class="flex" style="align-items:flex-end"><p class="grow"><span class="soft">Trend</span><b class="huge">${kgText(l.t, false)}<small> ${unit()}</small></b></p>${week != null && html`<p class="right goalbtn"><b>${Math.abs(week) < 0.05 ? 'Steady' : `${signed(week)} ${unit()}`}</b><span class="soft small">in 7 days</span></p>`}</div>
      ${S.feature('bodybar') && side?.plates.length > 0 && html`<div class="bodybar" role="img" aria-label=${`As heavy as a ${trim(bar)} kg bar with ${side.plates.map(p => trim(p)).join(', ')} on each side`}><${LoadedBar} plates=${side.plates} h=${76} /></div><p class="small soft">About as heavy as this bar: ${trim(bar)} kg, with ${side.plates.map(p => trim(p)).join(' + ')} on each side.</p>`}
      <div class="btns gap"><${Btn} icon=${today ? 'edit' : 'weight'} onClick=${() => weigh()}>${today ? `Today: ${kgText(today.kg)}` : 'Log your weight'}<//><${IconBtn} n="list" label="All weigh-ins" onClick=${() => nav.go('weights')} style="flex:0 0 50px;height:50px;background:var(--mat)" /></div>
      <p class="small soft" style="margin-top:8px">${today ? 'The scale shows today only, the trend is the better guide.' : `Last weigh-in: ${kgText(last.kg)}, ${near(last.id)}.`}</p></div>
    <${Sec} title="Your trend">${fit.length > 1 && html`<${Seg} label="Period" value=${cur[0]} onChange=${v => { open.span = v; setSel(null); draw(x => x + 1); }} options=${fit.map(s => [s[0], s[1]])} />`}
      ${pts.length > 1 ? html`<div style="margin-top:12px"><${WeightChart} points=${pts} goal=${goal ? inU(goal.kg) : null} fmt=${v => trim(v, 1)} dates=${x => new Date(x * 864e5).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })} pick=${sel} onPick=${setSel} /></div>` : html`<p class="empty">The chart starts with your second weigh-in.</p>`}
      <div class="flex wread" role="status">${picked ? html`<p class="grow"><b>${fmtLong(fromYmd(sel))}</b><span class="small soft">${kgText(picked.kg)}, trend ${kgText(pt.t)}${picked.note ? `. ${picked.note}` : ''}</span></p><button type="button" class="link small" onClick=${() => weigh(sel)}>Edit</button>` : html`<p class="small soft">Dots are weigh-ins, the line is the trend. It evens out water, salt and what's in your stomach. Slide across to read a day.</p>`}</div><//>
    <${Weeks} /><${Numbers} l=${l} t=${t} list=${list} />
    <${Goal} l=${l} t=${t} /><${WithFood} /><${Ratio} l=${l} />`;
}
// The loaded bar that comes closest to a weight, with the plates of your gym.
function asBar(kg, bar) { const sizes = gear().plates; return [0, ...sizes].map(p => T.platesFor(kg + p, bar, sizes)).filter(x => x?.plates.length).map(x => ({ ...x, off: Math.abs(bar + 2 * x.plates.reduce((a, b) => a + b, 0) - kg) })).sort((a, b) => a.off - b.off || a.plates.length - b.plates.length)[0]; }
const Tips = () => html`<ul class="tips2" style="margin-top:14px"><li><b>Same time each day.</b> In the morning, after the toilet and before breakfast, works best.</li><li><b>Don't mind single days.</b> A kilogram up or down overnight is water, not fat. That's what the trend is for.</li><li><b>Skip days if you like.</b> Three or four weigh-ins a week are plenty.</li></ul>`;

// ---------- Weeks ----------
function Weeks() {
  const all = W.weeks(), [sel, setSel] = useState(null), [more, setMore] = useState(false); if (!all.length) return null;
  const show = all.slice(-10).map(w => ({ ...w, min: inU(w.min), max: inU(w.max), avg: inU(w.avg), median: inU(w.median), label: fmtShort(fromYmd(w.from)), text: `Week of ${fmtShort(fromYmd(w.from))}: average ${kgText(w.avg)}, median ${kgText(w.median)}` })), rows = [...all].reverse().slice(0, more ? 999 : 6), x = all.find(w => w.from === sel), now = all[all.length - 1], here = now.to >= ymd();
  return html`<${Sec} title="Week by week"><dl class="facts"><div><dt>Average, ${here ? 'this week' : fmtShort(fromYmd(now.from))}</dt><dd>${kgText(now.avg, false)}<small style="display:inline"> ${unit()}</small></dd></div><div><dt>Median</dt><dd>${kgText(now.median, false)}<small style="display:inline"> ${unit()}</small></dd></div><div><dt>Against the week before</dt><dd>${now.change == null ? '–' : signed(now.change)}<small style="display:inline"> ${now.change == null ? '' : unit()}</small></dd></div></dl>
    ${show.length > 1 && html`<div style="margin-top:12px"><${WeekRanges} weeks=${show} fmt=${v => trim(v, 1)} sel=${sel} onPick=${setSel} /></div><p class="small soft" style="margin-top:6px" role="status">${x ? html`<b style="color:var(--ink)">${fmtShort(fromYmd(x.from))} to ${fmtShort(fromYmd(x.to))}</b>: average ${kgText(x.avg)}, median ${kgText(x.median)}, from ${kgText(x.min, false)} to ${kgText(x.max)}, ${plural(x.n, 'weigh-in')}.` : 'Each box runs from the lowest to the highest weigh-in of the week. The red dot is the average, the line across is the median.'}</p>`}
    <table class="tbl" style="margin-top:14px"><thead><tr><th>Week of</th><th>Average</th><th>Median</th><th>Change</th><th>Weigh-ins</th></tr></thead><tbody>${rows.map(w => html`<tr key=${w.from}><th>${fmtShort(fromYmd(w.from))}</th><td>${kgText(w.avg, false)}</td><td>${kgText(w.median, false)}</td><td>${w.change == null ? '–' : signed(w.change)}</td><td>${w.n}</td></tr>`)}</tbody></table>${all.length > 6 && html`<button type="button" class="link small" style="margin-top:8px" onClick=${() => setMore(!more)}>${more ? 'Show fewer' : `Show all ${all.length} weeks`}</button>`}<//>`;
}

// ---------- Figures ----------
function Numbers({ l, t, list }) {
  const p = W.pace(), sw = W.swing(), lo = list.reduce((a, e) => (e.kg < a.kg ? e : a)), hi = list.reduce((a, e) => (e.kg > a.kg ? e : a)), m = W.change(30), q = W.change(90), start = t[0], D = (k, v, s) => html`<div><dt>${k}</dt><dd>${v}<small>${s}</small></dd></div>`, u = html`<small style="display:inline"> ${unit()}</small>`;
  return html`<${Sec} title="In numbers"><dl class="facts wfacts">${p ? D('Pace', html`${signed(p.week, 2)}${u}`, `a week, over ${plural(Math.round(gap(p.from, l.d) / 7), 'week')}`) : D('Pace', '–', 'needs two weeks of weigh-ins')}${m != null && D('Last 30 days', html`${signed(m)}${u}`, 'by the trend')}${q != null && D('Last 90 days', html`${signed(q)}${u}`, 'by the trend')}${gap(start.d, l.d) > 13 && D('Since you started', html`${signed(l.t - start.t)}${u}`, fmtShort(fromYmd(start.d)))}${D('Lowest', html`${kgText(lo.kg, false)}${u}`, fmtShort(fromYmd(lo.id)))}${D('Highest', html`${kgText(hi.kg, false)}${u}`, fmtShort(fromYmd(hi.id)))}${sw != null && D('Usual swing', html`±${inU(Math.max(0.1, sw)).toFixed(1)}${u}`, 'from day to day')}${D('Weigh-ins', String(list.length), `${trim(list.length / Math.max(1, gap(start.d, l.d) / 7), 1)} a week`)}</dl>
    ${p && p.pct < -1 && html`<p class="cue">You're losing ${trim(-p.pct, 1)}% of your weight a week. Up to 1% keeps more of your muscle, so eating a bit more would help.</p>`}<//>`;
}

// ---------- Goal ----------
function Goal({ l, t }) {
  const g = W.goal(), e = W.eta(), p = W.pace(); if (!g) return html`<${Sec} title="Goal"><p class="soft" style="padding:2px 0 12px">Set a weight to work towards, and the app tells you when you'd get there at your pace.</p><${Btn} kind="line" cls="full" icon="target" onClick=${() => nav.sheet('weight-goal')}>Set a goal<//><//>`;
  const all = Math.abs(g.kg - g.start) || 1, done = Math.max(0, Math.min(1, 1 - Math.abs(g.kg - l.t) / all)), right = (g.kg - g.start) * (l.t - g.start) >= 0;
  return html`<${Sec} title="Goal" right=${html`<button type="button" class="link small" onClick=${() => nav.sheet('weight-goal')}>Change</button>`}><div class="flex" style="align-items:baseline"><b class="grow" style="font-size:23px;font-weight:760;font-stretch:112%">${kgText(g.kg)}</b><span class="soft small">${e?.there ? 'You are there' : `${kgText(Math.abs(e?.left ?? 0))} to go`}</span></div>
    <span class="track" style="height:14px;margin-top:8px"><i style=${{ width: (e?.there ? 100 : right ? done * 100 : 0) + '%' }}></i></span><div class="flex small soft" style="justify-content:space-between;margin-top:5px"><span>${kgText(g.start)} on ${fmtShort(fromYmd(g.from))}</span><span>${kgText(g.kg)}</span></div>
    <p style="margin-top:10px">${e?.there ? 'The trend is within half a kilo of it. Set a new goal, or switch your daily targets to staying the same.' : e?.date ? html`At the pace of the last weeks, <b>around ${fromYmd(e.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', ...(e.weeks > 26 ? { year: 'numeric' } : {}) })}</b>.` : e?.far ? 'At this pace it would take more than three years.' : e?.away ? 'Right now the trend goes the other way.' : e?.still ? 'Your weight is steady right now.' : 'After two weeks of weigh-ins you also see when you would get there.'}</p><//>`;
}
export function WeightGoal() {
  const g = W.goal(), l = W.latest(), low = W.floor(), u = unit(), [kg, set] = useState(g?.kg ?? Math.round(Math.max(low, l?.t ?? F.bodyKg() ?? 75))), lowest = Math.ceil(inU(low) * 10) / 10, now = l?.t ?? F.bodyKg(); nav.useAsk(kg);
  const save = () => { S.setKV('weightGoal', { kg, start: g && Math.abs(g.kg - kg) < 0.01 ? g.start : now ?? kg, from: g && Math.abs(g.kg - kg) < 0.01 ? g.from : ymd() }); nav.back(); };
  return html`<${Sheet} title="Weight goal" right=${g && html`<${IconBtn} n="trash" label="Remove the goal" onClick=${() => nav.back(() => { S.setKV('weightGoal', null); nav.toast('Goal removed.', ['Undo', () => S.setKV('weightGoal', g)]); })} />`} foot=${html`<${Btn} cls="full" onClick=${save}>Save<//>`}><${Stepper} cls="big" label="Weight goal" id="goal-kg" value=${+inU(kg).toFixed(1)} min=${lowest} max=${u === 'lb' ? 660 : 300} step=${0.5} decimal live unit=${u} onChange=${v => set(toKg(v, u))} />
    <p class="soft small gap">${now ? `Your trend is ${kgText(now)} now, so that is ${signed(kg - now)} ${u}. ` : ''}${inU(kg) <= lowest + 0.01 && low > 40 ? `${kgText(low)} is the bottom of the healthy range for your height, so the goal stops there.` : ''}</p><p class="soft small gap">A goal here doesn't change your calories. Those come from Daily targets.</p><//>`;
}

// ---------- Weight next to food, and next to your lifts ----------
function WithFood() {
  const b = W.burn(), used = F.body().weight, now = W.latest()?.t, off = F.saved()?.mode === 'calc' && used && now && Math.abs(now - used) >= Math.max(2, used * 0.025); if (!b && !off) return null;
  return html`<${Sec} title="Weight and food">${b && html`<ul class="stand"><li><b class="num">${big(b.eaten)}</b><span>kcal a day is what you ate over the last four weeks, from ${b.days} logged days.</span></li><li><b class="num">${signed(b.week, 2)}</b><span>${unit()} a week is what the scale did in that time.</span></li><li><b class="num">${big(Math.round(b.burn / 10) * 10)}</b><span>kcal a day is what you burn, going by those two. It is an estimate: anything you forgot to log makes it too low.</span></li></ul>`}
    ${off && html`<p class="cue">Your daily targets were worked out for ${kgText(used)}. You're at ${kgText(now)} now. <button type="button" class="link small" onClick=${() => nav.go('targets')}>Work them out again</button></p>`}<//>`;
}
function Ratio({ l }) {
  const ids = [...new Set(['bench-press', 'back-squat', 'deadlift', ...[...S.exercises().values()].filter(e => T.ormOn(e) && e.star).map(e => e.id)])].filter(id => T.ormOn(S.exercise(id))), rows = ids.map(id => ({ ex: S.exercise(id), m: T.currentMax(id) })).filter(x => x.m).slice(0, 5); if (!rows.length) return null;
  const max = Math.max(...rows.map(r => r.m.e / l.t), 1);
  return html`<${Sec} title="Strength for your weight"><p class="small soft" style="margin-bottom:4px">Your estimated one-rep max, as a multiple of what you weigh.</p><ul>${rows.map(({ ex, m }) => html`<li key=${ex.id}><button type="button" class="row" onClick=${() => nav.go('exercise', { id: ex.id, tab: 'history' })}><${Thumb} ex=${ex} small /><span class="grow"><b>${ex.name}</b><span class="src"><i style=${{ width: (m.e / l.t / max) * 100 + '%' }}></i></span></span><span class="amt"><b>${(m.e / l.t).toFixed(2)}×</b><span>${trim(Math.round(inU(m.e) * 2) / 2)} ${unit()}</span></span></button></li>`)}</ul><//>`;
}

// ---------- Logging ----------
export function Weigh({ date }) {
  S.useData();
  const [d, setD] = useState(date || ymd()), was = S.weightOn(d), before = [...W.all()].reverse().find(e => e.id < d), start = was?.kg ?? before?.kg ?? W.all()[0]?.kg ?? F.body().weight ?? 75, [kg, set] = useState(null), v = kg ?? start, [note, setNote] = useState(null), text = note ?? was?.note ?? '', [asks, setAsks] = useState(false), u = unit(), dif = before ? v - before.kg : 0, odd = before && Math.abs(dif) > Math.max(5, before.kg * 0.07); nav.useAsk([Math.abs(v - start) > 0.001 && v, text !== (was?.note ?? '')]);
  const save = () => { S.save('weights', { ...(was || {}), id: d, kg: v, note: text.trim() || undefined, at: Date.now(), sample: undefined }); nav.back(() => nav.toast(`${kgText(v)} saved${d === ymd() ? '' : ` for ${fmtShort(fromYmd(d))}`}.`, ['Undo', () => (was ? S.save('weights', was) : S.remove('weights', d))])); };
  const drop = () => nav.back(() => { S.remove('weights', d); nav.toast('Weigh-in removed.', ['Undo', () => S.save('weights', was)]); });
  return html`<${Sheet} title=${was ? 'Change weigh-in' : 'Log your weight'} right=${was && html`<${IconBtn} n="trash" label="Remove" onClick=${drop} />`} foot=${html`<${Btn} cls="full" onClick=${save}>Save<//>`}>
    <${Stepper} key=${d} cls="big" label="Weight" id="weigh-kg" value=${+inU(v).toFixed(1)} min=${u === 'lb' ? 55 : 25} max=${u === 'lb' ? 770 : 350} step=${0.1} decimal live unit=${u} onChange=${x => set(toKg(x, u))} />
    ${before && html`<p class=${odd ? 'cue' : 'soft small gap'} role="status">${odd ? `That's ${kgText(Math.abs(dif))} ${dif < 0 ? 'less' : 'more'} than on ${fmtShort(fromYmd(before.id))}. Check for a typo.` : `${Math.abs(dif) < 0.05 ? 'The same as' : `${kgText(Math.abs(dif))} ${dif < 0 ? 'less' : 'more'} than`} ${gap(before.id, ymd()) < 2 ? near(before.id) : `on ${near(before.id)}`}.`}</p>`}
    <div class="f side"><span>Day</span><label class="datebtn"><b>${d === ymd() ? 'Today' : fmtLong(fromYmd(d))}</b><${Icon} n="calendar" s=${20} /><input type="date" id="weigh-day" aria-label="Day" max=${ymd()} value=${d} onChange=${e => { if (e.target.value && e.target.value <= ymd()) { setD(e.target.value); set(null); setNote(null); } }} /></label></div>
    ${asks || text ? html`<label class="f"><span>Note</span><input type="text" id="weigh-note" value=${text} maxlength="120" autocomplete="off" placeholder="After the holidays" onInput=${e => setNote(e.target.value)} /></label>` : html`<button type="button" class="link small" style="margin-top:14px" onClick=${() => setAsks(true)}>Add a note</button>`}<//>`;
}
export function Weights() {
  S.useData();
  const all = [...W.all()].reverse(), years = [...new Set(all.map(e => e.id.slice(0, 4)))], [year, setYear] = useState(null), t = new Map(W.trend().map(p => [p.d, p.t])), l = all.map((e, i) => ({ e, b: all[i + 1] })).filter(x => !year || x.e.id.startsWith(year)), [shown, more, again] = useGrow(l.length); let month = '';
  return html`<div class="screen"><${Top} title=""><${IconBtn} n="plus" label="Log a weigh-in" onClick=${() => weigh()} /><//><h1 class="title">Weigh-ins</h1>${!all.length ? html`<p class="lead">Nothing here yet.</p>` : html`${years.length > 1 && html`<div class="pad"><div class="chips" role="group" aria-label="Year"><${Chip} on=${!year} onClick=${() => { setYear(null); again(); }}>All<//>${years.map(y => html`<${Chip} key=${y} on=${year === y} onClick=${() => { setYear(y); again(); }}>${y}<//>`)}</div></div>`}<ul class="pad">${l.slice(0, shown).map(({ e, b }) => { const m = fmtMonth(fromYmd(e.id)), head = m !== month; month = m; return html`${head && html`<li key=${m}><h3 class="lh" style="margin-top:22px">${m}</h3></li>`}<li key=${e.id}><button type="button" class="row" onClick=${() => weigh(e.id)}><span class="grow"><b>${fmtLong(fromYmd(e.id))}</b>${e.note && html`<span class="s">${e.note}</span>`}</span><span class="amt"><b>${kgText(e.kg)}</b><span>${b ? signed(e.kg - b.kg) : ''}${b ? ', ' : ''}trend ${kgText(t.get(e.id), false)}</span></span></button></li>`; })}</ul><div ref=${more}></div>`}</div>`;
}
export { cx, day0, plus };
