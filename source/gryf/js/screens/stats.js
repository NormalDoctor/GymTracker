// Food statistics: one day, week or month at a time, with what stands out, and how it changed over time.
import { html, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as F from '../lib/food.js';
import * as St from '../lib/stats.js';
import * as nav from '../nav.js';
import { Btn, IconBtn, Row, Sec, Seg, Sheet, openMenu } from '../ui.js';
import { Facts4, FoodThumb, NutrientBar } from '../food-ui.js';
import { DayColumns, DotStrip, Matrix, MealBars, MonthGrid, PeriodBars } from '../charts.js';
import { NUTRIENTS, NUTRIENT_LIST } from '../data/nutrients.js';
import { big, cx, fmtLong, fmtShort, fromYmd, plural, plus, sum, trim, ymd } from '../lib/util.js';
import { openDay } from './food.js';
import { PriceStats } from './prices.js';

// What is open. It stays while the app runs, so you come back to where you were.
const open = { kind: 'week', date: null, from: 'kcal', over: 'kcal' };
export const showStats = patch => { Object.assign(open, patch); };
const weekday = d => fromYmd(d).toLocaleDateString('en-GB', { weekday: 'short' });
const METRICS = [['kcal', 'Calories'], ['p', 'Protein'], ['c', 'Carbs'], ['f', 'Fat'], ['fib', 'Fibre']];
const Chips = ({ list, value, onChange, label }) => html`<div class="chips" style="margin-top:2px" role="radiogroup" aria-label=${label}>${list.map(([k, t]) => html`<button type="button" class="chip" role="radio" key=${k} aria-checked=${value === k} onClick=${() => onChange(k)}>${t}</button>`)}</div>`;

export function FoodStats() {
  const [, draw] = useState(0), [sel, setSel] = useState(null), [allMicro, setAll] = useState(false), up = x => { Object.assign(open, x); setSel(null); draw(n => n + 1); }, today = ymd(), first = St.firstDay();
  if (!first) return html`<p class="lead" style="padding-top:10px">Log your meals and this page fills up: averages for the day, the week and the month, protein, vitamins, and what stands out.</p><div class="pad gap"><${Btn} icon="plus" onClick=${() => openDay(today)}>Log a meal<//></div>`;
  const p = St.period(open.kind, open.date || today), list = St.counted(p.days), n = list.length, a = St.average(list), [head, sub] = St.title(p), day = p.kind === 'day', live = p.now && n && list[0].d === today, target = St.targetOver(list), diff = a.n.kcal - target;
  const before = St.counted(day ? Array.from({ length: 28 }, (_, i) => plus(p.from, -1 - i)) : St.shift(p, -1).days), b = St.average(before), move = a.n.kcal - b.n.kcal, than = day ? 'your average of the four weeks before' : p.kind === 'week' ? 'the week before' : 'the month before';
  const at = d => { const x = St.dayStat(d), g = F.targets(d); return { d, label: weekday(d), sub: fromYmd(d).getDate(), kcal: d <= today ? x.n.kcal * (x.logged ? 1 : 0) : 0, planned: d >= today ? x.planned.kcal : 0, parts: x.parts, goal: g.set ? g.kcal : 0, skip: x.skip }; };
  const skipped = p.days.filter(d => St.dayStat(d).skip && St.dayStat(d).logged), picked = sel && St.dayStat(sel), stands = St.standouts(p, list, before), go = m => up({ date: St.shift(p, m).from }), pick = d => setSel(sel === d ? null : d);
  const skip = (d, on) => { S.save('days', { ...S.day(d), skip: on || undefined }); nav.toast(on ? `${fmtShort(fromYmd(d))} is left out of the averages.` : `${fmtShort(fromYmd(d))} counts again.`, ['Undo', () => S.save('days', { ...S.day(d), skip: on ? undefined : true })]); };
  const menu = () => openMenu(`${head}${sub ? `, ${sub}` : ''}`, [n > 0 && ['list', 'Show as a table', () => nav.sheet('stats-table', { kind: p.kind, from: p.from })], n > 0 && ['download', 'Save as a spreadsheet file', () => saveCsv(p), false, 'CSV, opens in Excel, with every nutrient'], ['target', 'Daily targets', () => nav.go('targets')], !p.now && ['today', { day: 'Go to today', week: 'Go to this week', month: 'Go to this month' }[p.kind], () => up({ date: null })]]);
  const weeksIn = day ? [] : p.days.reduce((l, d) => { const w = St.period('week', d).from; if (!l.length || l[l.length - 1].w !== w) l.push({ w, days: [] }); l[l.length - 1].days.push(d); return l; }, []);
  return html`<div class="pad" style="padding-top:10px"><${Seg} label="Period" value=${p.kind} onChange=${k => up({ kind: k, date: p.now ? null : p.to > today ? null : k === 'day' || p.kind !== 'day' ? (k === 'day' ? p.to : p.from) : p.from })} options=${[['day', 'Day'], ['week', 'Week'], ['month', 'Month']]} /></div>
    <div class="dayhead"><${IconBtn} n="left" label="Earlier" disabled=${p.from <= first} onClick=${() => go(-1)} /><label class="grow"><b>${head}</b>${sub && html`<span class="soft small">${sub}</span>`}<input type="date" id="stats-date" aria-label="Choose a date" max=${today} value=${p.now ? today : p.from} onChange=${e => e.target.value && up({ date: e.target.value > today ? null : e.target.value })} /></label><${IconBtn} n="right" label="Later" disabled=${p.now} onClick=${() => go(1)} /><${IconBtn} n="more" label="More" onClick=${menu} /></div>
    ${!n ? html`<p class="empty pad">Nothing is logged ${day ? 'on this day' : `in this ${p.kind}`}.</p>` : html`
    <div class="pad energy"><div class="flex" style="align-items:flex-end"><p class="grow"><b class="huge">${big(a.n.kcal)}<small> kcal</small></b></p>${target ? html`<button type="button" class="right goalbtn" onClick=${() => nav.go('targets')}><b>${Math.abs(diff) < target * 0.03 ? 'On target' : `${big(Math.abs(diff))} ${diff < 0 ? (live ? 'left' : 'under') : 'over'}`}</b><span class="soft small">of ${big(target)}</span></button>` : html`<${Btn} kind="line" cls="sm" onClick=${() => nav.go('targets')}>Set targets<//>`}</div>
      <p class="small soft" style="margin-top:2px">${day ? (live ? 'So far today. ' : '') : n === 1 ? (live ? 'Only today is logged so far. ' : `Only ${fmtLong(fromYmd(list[0].d))} is logged. `) : `A day on average, from ${plural(n, 'day')}${p.now && !live && St.dayStat(today).logged ? ". Today counts once it's over" : ''}. `}${before.length >= (day ? 5 : 2) && !live ? `${Math.abs(move) < b.n.kcal * 0.02 ? 'About the same as' : `${big(Math.abs(move))} kcal ${move < 0 ? 'less' : 'more'} than`} ${than}.` : ''}</p>
      ${skipped.map(d => html`<p class="small soft" key=${d}>${fmtLong(fromYmd(d))} is left out. <button type="button" class="link small" onClick=${() => skip(d, false)}>Count it again</button></p>`)}</div>
    <div class="pad" style="margin-top:14px">${p.kind === 'week' ? html`<${DayColumns} days=${p.days.map(at)} sel=${sel} onPick=${pick} />` : p.kind === 'month' ? html`<${MonthGrid} p=${p} at=${at} sel=${sel} onPick=${pick} all=${a} weekAvg=${ds => St.average(St.counted(ds))} dayAvg=${St.byWeekday(list)} /><p class="small soft" style="margin-top:8px">Calories and protein: the average of each week on the right, of each weekday below.</p>` : html`<${MealBars} meals=${St.byMeal(list)} dose=${St.protein()} />`}</div>
    <div class="pad readout" role="status"><div class="flex"><b class="grow">${picked ? fmtLong(fromYmd(sel)) : day ? 'The whole day' : n === 1 ? fmtLong(fromYmd(list[0].d)) : `Average of ${plural(n, 'day')}`}</b>${(picked || day) && html`<button type="button" class="link small" onClick=${() => openDay(day ? p.from : sel)}>Open the day</button>`}</div><${Facts4} n=${picked ? picked.n : a.n} /></div>
    <${Sec} title="Protein, carbs and fat">${n > 1 && html`<p class="small soft">The bar is the average, each ring is one day, the line is your target.</p>`}<ul class="mrows">${METRICS.slice(1).map(([k, name]) => { const g = St.goalOver(list, k), h = ['p', 'fib'].includes(k) ? St.hits(list, k) : null, e = F.energyParts(a.n)[k] / (a.n.kcal || 1); return html`<li key=${k}><button type="button" onClick=${() => nav.go('nutrient', { k, date: day ? p.from : list[n - 1].d })}><span class="flex"><b class="grow">${name}</b><span class="num">${F.fmtN(k, a.n[k])} g</span></span><${DotStrip} c=${NUTRIENTS[k].c} avg=${a.n[k]} goal=${F.targets().set || k === 'fib' ? g : 0} days=${list.map(x => ({ v: x.n[k] }))} label=${name} /><span class="small soft">${[F.targets().set || k === 'fib' ? `Target ${big(g)} g${h != null && n > 1 ? `, reached on ${h} of ${n} days` : ''}` : '', `${Math.round(e * 100)}% of the energy`].filter(Boolean).join('. ')}</span></button></li>`; })}</ul><//>
    ${stands.length > 0 && !(day && stands.length < 2) && html`<${Sec} title="What stands out"><ul class="stand">${stands.map((s, i) => html`<li key=${i}><b class="num">${s.v}</b><span>${s.text} ${s.skip ? html`<button type="button" class="link small" onClick=${() => skip(s.skip, true)}>Leave that day out</button>` : s.k && s.k !== 'kcal' ? html`<button type="button" class="link small" onClick=${() => nav.go('nutrient', { k: s.k, date: list[n - 1].d })}>Details</button>` : s.d && !day ? html`<button type="button" class="link small" onClick=${() => openDay(s.d)}>Open</button>` : ''}</span></li>`)}</ul><//>`}
    <${Micros} p=${p} list=${list} a=${a} weeksIn=${weeksIn} all=${allMicro} setAll=${setAll} />
    ${!day && html`<${Sec} title="Your meals"><p class="small soft" style="margin-bottom:8px">Averages of the days you had them. ${`Around ${St.protein()} g of protein at a time is a full dose for your muscles.`}</p><${MealBars} meals=${St.byMeal(list).map(m => ({ ...m, note: m.days < n ? `on ${m.days} of ${n} days` : '' }))} dose=${St.protein()} /><//>`}
    <${Sources} list=${list} n=${n} metric=${open.from} onMetric=${k => { open.from = k; draw(x => x + 1); }} />
    <${PriceStats} p=${p} list=${list} />`}
    <${Over} p=${p} metric=${open.over} onMetric=${k => { open.over = k; draw(x => x + 1); }} onPick=${d => { up({ date: d }); window.scrollTo({ top: 0, behavior: 'smooth' }); }} first=${first} />`;
}

// ---------- Vitamins and minerals ----------
function Micros({ p, list, a, weeksIn, all, setAll }) {
  const day = p.kind === 'day', cols = p.kind === 'week' ? p.days.map(d => [d]) : weeksIn.map(w => w.days), names = p.kind === 'week' ? p.days.map(d => weekday(d)[0]) : weeksIn.map(w => fromYmd(w.days[0]).getDate()), have = new Set(list.map(x => x.d));
  const rows = St.MICROS.map(k => { const l = list.map(x => St.share(x, k) ?? 0); return { k, name: NUTRIENTS[k].name.replace(/ \(.*\)/, m => (/B\d/.test(m) ? m : '')).replace(/-/g, '-\u2060'), avg: sum(l) / (l.length || 1), miss: a.miss[k], cells: day ? [] : cols.map(ds => { const v = ds.filter(d => have.has(d)).map(d => St.share(St.dayStat(d), k) ?? 0); return v.length ? sum(v) / v.length : null; }) }; }).sort((x, y) => x.avg - y.avg), shown = all ? rows : rows.slice(0, 8), full = rows.filter(r => r.avg >= 0.97).length, go = k => nav.go('nutrient', { k, date: list[list.length - 1].d });
  return html`<${Sec} title="Vitamins and minerals" right=${html`<span class="soft small nowrap">${full} of ${rows.length} reached</span>`}><p class="small soft" style="margin-bottom:8px">Lowest first.${rows.some(r => r.miss) ? ' A plus means some foods have no figure for it, so it can be more.' : ''}</p>
    ${day ? html`<ul class="nlist">${shown.map(r => html`<li key=${r.k}><button type="button" class="nrow" onClick=${() => go(r.k)}><span class="grow">${r.name}<${NutrientBar} k=${r.k} v=${a.n[r.k]} g=${{ v: a.n[r.k] / (r.avg || 1e-9) || 1 }} /></span><b>${F.withUnit(r.k, a.n[r.k])}</b><span class="pc">${Math.round(r.avg * 100)}%${r.miss ? '+' : ''}</span></button></li>`)}</ul>` : html`<${Matrix} rows=${shown} cols=${names} corner=${p.kind === 'month' ? 'Week from' : ''} onPick=${go} />`}
    <button type="button" class="link small" style="margin-top:6px" onClick=${() => setAll(!all)}>${all ? 'Show only the lowest' : `Show all ${rows.length}`}</button>
    <ul class="mrows" style="margin-top:12px">${St.LIMITS.map(k => { const lim = St.goalOver(list, k); return html`<li key=${k}><button type="button" onClick=${() => go(k)}><span class="flex"><b class="grow">${NUTRIENTS[k].name}</b><span class="num">${F.withUnit(k, a.n[k])}</span></span><${DotStrip} avg=${a.n[k]} goal=${lim} days=${list.map(x => ({ v: x.n[k] }))} label=${NUTRIENTS[k].name} /><span class="small soft">${a.n[k] > lim ? `${F.withUnit(k, a.n[k] - lim)} over the ${F.withUnit(k, lim)} limit` : `Under the ${F.withUnit(k, lim)} limit`}</span></button></li>`; })}</ul><//>`;
}

// ---------- Which foods it came from ----------
function Sources({ list, n, metric, onMetric }) {
  const { all, list: l } = St.sources(list, metric), top = l.slice(0, 7), max = top[0]?.v || 1;
  return html`<${Sec} title="Where it came from"><${Chips} label="Nutrient" list=${[...METRICS, ['salt', 'Salt'], ['sat', 'Saturated fat']]} value=${metric} onChange=${onMetric} />
    ${top.length ? html`<ul>${top.map(x => { const f = F.entryFood(x.e) || (x.e.r && S.recipe(x.e.r)) || { name: '', cat: 'dish', n: x.e.n }; return html`<li key=${x.id}><${Row} onClick=${() => (x.e.f ? nav.go('food', { id: x.e.f }) : x.e.r && S.recipe(x.e.r) ? nav.go('recipe', { id: x.e.r }) : null)} left=${html`<${FoodThumb} f=${f} small />`} title=${F.entryName(x.e)} sub=${html`<span class="src" data-c=${NUTRIENTS[metric].c || null}><i style=${{ width: (x.v / max) * 100 + '%' }}></i></span>${n > 1 || x.times > 1 ? plural(x.times, 'time') : F.entryAmount(x.e)}`} right=${html`<span class="amt"><b>${Math.round((x.v / all) * 100)}%</b><span>${metric === 'kcal' ? `${big(x.v)} kcal` : F.withUnit(metric, x.v)}</span></span>`} /></li>`; })}</ul>` : html`<p class="empty">No food you logged holds a known amount.</p>`}<//>`;
}

// ---------- Over time ----------
function Over({ p, metric, onMetric, onPick, first }) {
  const n = { day: 14, week: 12, month: 12 }[p.kind], now = St.period(p.kind), back = i => St.shift(now, -i); let count = 1; while (count < n && back(count - 1).from > first) count++;
  const last = p.from < back(count - 1).from ? St.shift(p, Math.min(count - 1, 3)) : now, l = St.series(p.kind, Math.max(count, 2), last); if (l.filter(x => x.count).length < 2) return null;
  const k = metric, mine = l.find(x => x.p.from === p.from), goal = k === 'kcal' ? F.targets().kcal || 0 : F.targets().set || k === 'fib' ? F.goal(k)?.v || 0 : 0, unit = k === 'kcal' ? 'kcal' : 'g';
  return html`<${Sec} title=${{ day: 'Day by day', week: 'Week by week', month: 'Month by month' }[p.kind]}><${Chips} label="What to compare" list=${METRICS} value=${k} onChange=${onMetric} /><p class="flex small" style="margin-top:6px"><span class="grow soft">${St.title(p)[0]}${p.kind === 'day' ? '' : ', a day on average'}</span><b class="num" style="font-size:17px">${mine?.count ? `${big(mine.n[k])} ${unit}` : '–'}</b></p>
    <${PeriodBars} label="Over time" c=${k === 'kcal' ? 'ink' : NUTRIENTS[k].c} goal=${goal} unit=${unit} sel=${p.from} onPick=${onPick} list=${l.map(x => ({ id: x.p.from, v: x.count ? x.n[k] : 0, label: p.kind === 'day' ? fromYmd(x.p.from).getDate() : St.tick(x.p), text: St.title(x.p).filter(Boolean).join(', ') }))} /><//>`;
}

// ---------- As a table, and as a file ----------
export function StatsTable({ kind, from }) {
  const p = St.period(kind, from), today = ymd(), list = St.counted(p.days), a = St.average(list), [head, sub] = St.title(p), cols = [['kcal', 'kcal'], ['p', 'Protein'], ['c', 'Carbs'], ['f', 'Fat'], ['fib', 'Fibre']], rows = kind === 'day' ? St.byMeal(list).map(m => [m.name, m.n]) : p.days.filter(d => d <= today).map(d => { const x = St.dayStat(d); return [`${weekday(d)} ${fromYmd(d).getDate()}`, x.logged ? x.n : null, x.skip || (d === today && list[0]?.d !== today)]; });
  const cell = v => (v == null ? '–' : big(v));
  return html`<${Sheet} title=${head} tall right=${html`<${IconBtn} n="download" label="Save as a spreadsheet file" onClick=${() => saveCsv(p)} />`}>${sub && html`<p class="soft">${sub}</p>`}<table class="tbl"><thead><tr><th>${kind === 'day' ? 'Meal' : 'Day'}</th>${cols.map(([k, t]) => html`<th key=${k}>${t}</th>`)}</tr></thead><tbody>${rows.map(([t, x, out], i) => html`<tr key=${i} class=${cx(out && 'out')}><th>${t}</th>${cols.map(([k]) => html`<td key=${k}>${x ? cell(x[k]) : '–'}</td>`)}</tr>`)}</tbody>
      <tfoot><tr><th>${kind === 'day' ? 'Total' : 'Average'}</th>${cols.map(([k]) => html`<td key=${k}>${cell(a.n[k])}</td>`)}</tr>${F.targets().set && html`<tr><th>Target</th>${cols.map(([k]) => html`<td key=${k}>${cell(k === 'kcal' ? St.targetOver(list) : St.goalOver(list, k))}</td>`)}</tr>`}</tfoot></table>
    <p class="small soft gap">Macros in grams.${rows.some(r => r[2]) ? ' Grey days are not part of the average.' : ''}</p><//>`;
}
// One line per day, every nutrient in its own column. Uses the comma or the point, whichever your phone uses, so Excel reads the numbers.
export function csv(p) {
  const comma = (1.5).toLocaleString().includes(','), sep = comma ? ';' : ',', num = v => (v == null ? '' : String(+(+v).toFixed(2)).replace('.', comma ? ',' : '.')), q = t => (/[";,\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t), keys = NUTRIENT_LIST.map(x => x.id), days = p.days.filter(d => d <= ymd() && St.dayStat(d).logged);
  return '\ufeff' + [['Date', ...NUTRIENT_LIST.map(x => q(`${x.name} (${x.unit})`)), 'Target (kcal)', 'Counted'].join(sep), ...days.map(d => { const x = St.dayStat(d); return [d, ...keys.map(k => num(x.n[k])), num(F.targets(d).kcal), x.skip ? 'no' : 'yes'].join(sep); })].join('\r\n');
}
const saveCsv = p => nav.sheet('file', { title: 'Spreadsheet file', text: 'Every nutrient, one line for each day. It opens in Excel, Numbers and Google Sheets.', name: `gymtracker-food-${p.kind === 'month' ? p.from.slice(0, 7) : p.from}.csv`, type: 'text/csv', make: () => csv(p) });
export { trim };
