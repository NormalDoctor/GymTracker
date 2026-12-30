// Export and import: sending something to someone, adding what you were sent, and moving parts of your log yourself.
import { html, useEffect, useMemo, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as X from '../share.js';
import * as F from '../lib/food.js';
import * as nav from '../nav.js';
import { RangeCal, nextDays, spanText } from '../calendar.js';
import { showInPlan } from './plan.js';
import { dayMark } from './move.js';
import { openFood } from './food.js';
import { openTrain } from './train.js';
import * as T from '../lib/train.js';
import { fixText, GROUPS, prompt } from '../lib/plain.js';
import { Btn, Icon, Row, SearchBox, Sec, Sheet, Toggle, Top } from '../ui.js';
import { big, byName, fmtFull, fold, fromYmd, plural, plus, ymd } from '../lib/util.js';
import { Busy, HandOver } from './data.js';
import { addressOf, canCode, drawn, isCode } from '../code.js';
import * as phone from '../phone.js';
import * as I from '../install.js';

const copyIt = async text => { if (phone.android) phone.copyText(text); else await navigator.clipboard.writeText(text); };
const WHAT = { workouts: 'workout', programs: 'program', exercises: 'exercise', recipes: 'recipe', foods: 'food' };
// One item (kind and id), or a collection put together on the page below (pick and title).
export function ShareSheet({ kind, id, pick, title }) {
  const [p] = useState(() => (pick ? X.collect(pick, title) : X.pack(kind, id))), pics = X.photoCount(p), [photos, setPhotos] = useState(true), [copied, setCopied] = useState(false), own = p.exercises.length - (kind === 'exercises' ? 1 : 0), foods = p.foods.length - (kind === 'foods' ? 1 : 0), eat = ['recipes', 'foods'].includes(kind), parts = useMemo(() => X.partsIn(p), []);
  const [file, setFile] = useState(null), logs = p.sessions.length || p.meals.length || p.weights.length;
  useEffect(() => { let on = true; setFile(null); X.toFile(p, photos).then(t => on && setFile(t)); return () => { on = false; }; }, [photos]);
  const copy = async () => { const t = await X.toText(p, false); try { await copyIt(t); setCopied(true); } catch (e) { nav.toast("Couldn't copy here. Save the file instead."); } };
  // As a code only what is small enough for one, and nothing from a log
  const [code, setCode] = useState(null); useEffect(() => { if (canCode && !logs && !p.days.length) addressOf(p).then(a => setCode({ a, fits: !!drawn(a) })).catch(() => {}); }, []);
  return html`<${Sheet} title=${pick ? 'Your file' : `Share this ${WHAT[kind]}`}>
    ${pick ? html`<p>Anyone with GymTracker can add this to theirs${logs ? '. It holds parts of your own log, so think about who you give it to' : ''}.</p><ul class="bullets gap">${parts.map(x => html`<li key=${x.id}><b>${x.text}</b>${x.sub && x.id !== 'plan' ? `: ${x.sub}` : ''}</li>`)}</ul>`
      : html`<p>Anyone with this app can add “${p.name}” to theirs. ${kind === 'programs' ? `${plural(p.workouts.length, 'workout')} and ` : ''}${own > 0 ? `${plural(own, 'exercise')} you created ${own === 1 ? 'goes' : 'go'} along with it.` : kind === 'programs' ? 'every exercise in them come along.' : foods > 0 ? `${plural(foods, 'food')} you created or changed ${foods === 1 ? 'goes' : 'go'} along with it.` : eat ? 'What you eat stays private.' : 'Your logged sets stay private.'}</p>`}
    ${pics > 0 && html`<${Toggle} on=${photos} onChange=${setPhotos} title=${`Include ${plural(pics, 'photo')}`} sub="Makes the file larger. Copied text never includes photos." />`}
    <div style="display:grid;gap:10px;margin-top:18px">${code?.fits && html`<${Btn} cls="full" icon="qr" onClick=${() => nav.sheet('qr', { address: code.a, name: p.name, photos: pics > 0 })}>Show a QR code<//>`}<${HandOver} second=${code?.fits} name=${X.fileName(p)} title=${p.name} file=${file} onDone=${() => nav.back(() => nav.toast('Done.'))} />${!logs && html`<${Btn} kind="line" cls="full" icon=${copied ? 'check' : 'copy'} onClick=${copy}>${copied ? 'Copied. Paste it into a message' : 'Copy as text'}<//>`}</div>
    ${code && !code.fits && html`<p class="small soft gap">It is too much for a QR code. A file has room for all of it.</p>`}
    <p class="small soft gap">To open it, tap Import under ${pick ? 'Settings, Export and import' : eat ? 'Food, Recipes' : 'Train'}.</p><//>`;
}

// ---------- Import ----------
const OPENS = [['program', 'program'], ['workout', 'workout'], ['recipe', 'recipe'], ['exercise', 'exercise'], ['food', 'food']];
// What didn't fit in the answer of a chatbot, or needs a look, in words it can work with
function Notes({ list = [], error, say }) {
  const [copied, set] = useState(false), [all, setAll] = useState(false), shown = all ? list : list.slice(0, 3), copy = async () => { try { await copyIt(say || fixText(list)); set(true); } catch (e) { nav.toast("Couldn't copy here."); } };
  return html`<div class="cue" role=${error ? 'alert' : 'note'} style="background:var(--mat)"><b>${error || (list.length === 1 ? 'One thing to check' : `${list.length} things to check`)}</b>${list.length > 0 && html`<ul class="bullets" style="font-weight:460;margin-top:4px">${shown.map(n => html`<li key=${n}>${n}</li>`)}</ul>`}
    <div style="display:flex;flex-wrap:wrap;gap:0 18px">${list.length > 3 && html`<button type="button" class="link" aria-expanded=${all} onClick=${() => setAll(!all)}>${all ? 'Show fewer' : 'Show all'}</button>`}<button type="button" class="link" onClick=${copy}>${copied ? 'Copied. Paste it into the chatbot' : 'Copy this for the chatbot'}</button></div></div>`;
}
// file: what somebody opened, as a file or as text. link: it came with the address of the web version, from a phone's camera.
export function ImportSheet({ file: given, link }) {
  const [text, setText] = useState(''), [err, setErr] = useState(''), [fix, setFix] = useState(null), [p, setP] = useState(null), [busy, setBusy] = useState(false), [off, setOff] = useState([]), [start, setStart] = useState(plus(ymd(), 1)), [clear, setClear] = useState(false);
  const load = async t => { setErr(''); setFix(null); setP(null); setOff([]); if (typeof t === 'string') { setText(isCode(t) ? '' : t); if (!t.trim()) return; } else setBusy(true); try { setP(await X.open(t)); } catch (e) { setErr(e.message); setFix(e.notes ? { list: e.notes } : e.fix ? { say: e.fix } : null); } setBusy(false); };
  useEffect(() => { if (given) load(given); }, []);
  const file = e => { const f = e.target.files[0]; e.target.value = ''; if (f) load(f); }, parts = useMemo(() => (p ? X.partsIn(p) : []), [p]), many = parts.length > 1 || parts[0]?.id === 'plan', on = parts.filter(x => x.fresh && !off.includes(x.id)).map(x => x.id);
  const add = async () => {
    setBusy(true); let r; try { r = await X.add(p, { only: many ? on : undefined, start, replace: clear }); } catch (e) { setErr(`That didn't work: ${e.message}`); setBusy(false); return; }
    const undo = ['Undo', () => { r.undo(); nav.toast('Taken back.'); }], one = !many || (parts.length === 1 && parts[0].n === 1), to = !p.backup && OPENS.find(([k]) => r[k]);
    nav.closeSheets(() => { nav.toast(r.added ? `Added: ${p.name}` : one ? 'You already have it.' : 'Nothing new to add.', r.added ? undo : undefined); if (r.week) openTrain('plan'); else if (r.plan) { showInPlan(r.plan); openFood('plan'); } else if (to && nav.topScreen().name !== 'exchange') nav.go(to[1], { id: r[to[0]] }); });
  };
  const [says, fresh] = useMemo(() => (p ? [X.summary(p), many ? [] : X.news(p)] : ['', []]), [p]), needs = many && on.length === 0;
  return html`<${Sheet} title="Import" foot=${p && html`<${Btn} cls="full" disabled=${busy || needs} onClick=${add}>${!many && !parts[0].fresh ? 'Open it' : 'Add to my app'}<//>`}>
    ${!p && !link && html`<p class="soft">Add something that was exported from GymTracker: workouts, programs, recipes, foods, meal plans, lists or logs. A backup works too, if you only want some parts of it.</p><p class="soft" style="margin-top:8px">Is it in another app, a spreadsheet or your notes? <button type="button" class="link" style="min-height:0" onClick=${() => nav.sheet('prompt')}>Let a chatbot turn it into a file</button> first.</p>`}
    ${link && html`<${InTheBrowser} />`}
    ${!link && html`<${Btn} kind="line" cls="full" icon="qr" style="margin-top:14px" onClick=${() => nav.sheet('scan', { qr: true, title: 'Scan a QR code', onCode: load })}>${p ? 'Scan another code' : 'Scan a QR code'}<//>`}
    ${!link && html`<label class="btn line full" style="cursor:pointer;margin-top:10px"><${Icon} n="upload" s=${22} /><span>${p ? 'Choose another file' : 'Choose a file'}</span><input type="file" id="import-file" accept=".json,.txt,application/json,text/plain" class="sr" onChange=${file} /></label>`}
    ${!p && !link && html`<label class="f"><span>Or paste the text</span><textarea id="import-text" rows="3" value=${text} placeholder="Starts with {" onInput=${e => load(e.target.value)}></textarea></label>`}
    ${busy && !p && html`<${Busy} text="Reading the file" />`}
    ${err && (fix ? html`<${Notes} ...${fix} error=${err} />` : html`<p class="cue" role="alert" style="background:var(--mat)">${err}</p>`)}
    ${p && html`<div class="cue" role="status"><b style="font-size:18px;font-stretch:108%">${p.name}</b><p style="font-weight:460;margin-top:2px">${says || (many ? 'You already have everything in it.' : `Nothing new: you already have ${parts[0]?.n > 1 && WHAT[parts[0].id] ? `these ${plural(parts[0].n, WHAT[parts[0].id])}` : `this ${WHAT[parts[0]?.id] || 'one'}`}.`)}</p>${!many && p.workouts.map(w => html`<p class="small" style="font-weight:460;margin-top:6px"><b>${w.name}</b>: ${plural(w.items.length, 'exercise')}</p>`)}${!many && p.recipes.map(r => html`<p class="small" style="font-weight:460;margin-top:6px"><b>${r.name}</b>: ${plural(r.items.length, 'ingredient')}, ${plural(r.serves, 'portion')}</p>`)}${fresh.length > 0 && html`<p class="small" style="font-weight:460;margin-top:6px"><b>New for you</b>: ${fresh.length > 14 ? `${fresh.slice(0, 12).join(', ')} and ${big(fresh.length - 12)} more` : fresh.join(', ')}</p>`}</div>`}
    ${many && html`<div style="margin-top:8px">${parts.map(x => html`<${Toggle} key=${x.id} on=${on.includes(x.id)} onChange=${v => x.fresh && setOff(v ? off.filter(y => y !== x.id) : [...off, x.id])} title=${x.text} sub=${!x.fresh ? 'You already have all of it' : [x.fresh < x.n && `${big(x.n - x.fresh)} of them you already have.`, x.sub].filter(Boolean).join(' ')} />`)}</div>`}
    ${p?.plan?.list.length > 0 && on.includes('plan') && html`<label class="f"><span>The plan starts on</span><input type="date" id="plan-start" value=${start} onInput=${e => e.target.value && setStart(e.target.value)} /><small>It runs to ${fmtFull(fromYmd(plus(start, p.plan.days - 1)))}. Their meals go into the matching sections of your day.</small></label><${Toggle} on=${clear} onChange=${setClear} title="Replace what is planned on those days" sub="Otherwise it's added to it. What you ate always stays." />`}
    ${p?.notes?.length > 0 && html`<${Notes} list=${p.notes} />`}
    ${p?.backup && html`<p class="small soft gap">This only adds to what you have. To go back to everything as it was in the backup, use Restore in Settings.</p>`}<//>`;
}

// The camera of a phone opens these codes in the browser. Whoever has the app wants it there, and an iPhone keeps the two apart.
const InTheBrowser = () => (I.installed() || phone.android ? null : html`<p class="cue"><b>Is GymTracker on this phone already?</b> Then open it there, tap Import and scan the code again. What you add here stays in this browser.</p>`);

// ---------- Data from somewhere else, with the help of a chatbot ----------
const parts = { on: GROUPS.map(g => g[0]) };                                     // What the prompt explains, until the app is closed
function Prompt({ open }) {
  const [on, set] = useState(parts.on), [copied, setCopied] = useState(false), flip = k => { parts.on = on.includes(k) ? on.filter(x => x !== k) : GROUPS.map(g => g[0]).filter(x => x === k || on.includes(x)); set(parts.on); setCopied(false); };
  const copy = async () => { try { await copyIt(prompt(on)); setCopied(true); } catch (e) { nav.sheet('prompt-text', { on }); } };
  return html`<ol class="how"><li>Copy the prompt. It explains to the chatbot what the file has to look like.</li><li>Paste it into a chatbot, such as ChatGPT, Claude or Gemini, and add what you have: a file, a photo, a table or plain text.</li><li>Import its answer here, as a file or as text.</li></ol>
    <h3 id="prompt-for" style="margin:16px 0 10px">What do you want to bring over?</h3><div class="chips wrap" role="group" aria-labelledby="prompt-for" style="margin:0;padding:0">${GROUPS.map(([k, t]) => html`<button type="button" class="chip" key=${k} aria-pressed=${on.includes(k)} onClick=${() => flip(k)}>${t}</button>`)}</div>
    <div class="gap2"><${Btn} cls="full" kind=${open ? undefined : 'line'} icon=${copied ? 'check' : 'copy'} disabled=${!on.length} onClick=${copy}>${copied ? 'Copied. Paste it into the chatbot' : 'Copy the prompt'}<//></div>
    <button type="button" class="link" style="margin-top:6px" disabled=${!on.length} onClick=${() => nav.sheet('prompt-text', { on })}>Read it first</button>
    <p class="small soft">It holds the format and the names of the exercises, foods, workouts and recipes in your app, but nothing from your log. GymTracker itself stays offline. What you give the chatbot after that goes to the company behind it.</p>`;
}
export const PromptSheet = () => html`<${Sheet} title="With the help of a chatbot"><${Prompt} open /><//>`;
export function PromptText({ on }) {
  const [t] = useState(() => prompt(on)), [copied, setCopied] = useState(false), copy = async () => { try { await copyIt(t); setCopied(true); } catch (e) { const el = document.getElementById('prompt-text'); el.focus(); el.select(); nav.toast('Hold the text to copy it.'); } };
  return html`<${Sheet} title="The prompt" tall foot=${html`<${Btn} cls="full" icon=${copied ? 'check' : 'copy'} onClick=${copy}>${copied ? 'Copied. Paste it into the chatbot' : 'Copy the prompt'}<//>`}><textarea id="prompt-text" readonly aria-label="The prompt" style="height:60vh;font-size:14px;line-height:1.45;margin-top:4px">${t}</textarea><//>`;
}

// ---------- Settings, Export and import ----------
const mineOf = map => [...map().values()].filter(o => S.isMine(o) && !o.draft).sort((a, b) => byName(a, b));
const PICKS = [['workouts', 'Workouts', () => mineOf(S.workouts)], ['programs', 'Programs', () => mineOf(S.programs)], ['exercises', 'Exercises', () => mineOf(S.exercises)], ['recipes', 'Recipes', () => mineOf(S.recipes)], ['foods', 'Foods and products', () => mineOf(S.foods)]];
const LOGS = [['sessions', 'Workouts done', () => { const l = S.sessions(); return l.length && [ymd(l[l.length - 1].start), ymd(l[0].start), l.length]; }], ['meals', 'Food log', () => { const d = [...S.loggedDays().keys()].filter(x => x <= ymd()).sort(); return d.length && [d[0], d[d.length - 1], d.length]; }], ['weights', 'Weigh-ins', () => { const l = S.weights(); return l.length && [l[0].id, l[l.length - 1].id, l.length]; }]];
const picked = {};                                                               // What is chosen on the page, until the app is closed
export function Exchange() {
  S.useData(); const [, draw] = useState(0), set = (k, v) => { if (v && (!Array.isArray(v) || v.length)) picked[k] = v; else delete picked[k]; draw(n => n + 1); }, buy = S.shopping().filter(x => !x.done).length;
  const lists = PICKS.map(([k, t, get]) => [k, t, get()]), logs = LOGS.map(([k, t, get]) => [k, t, get()]), keys = Object.keys(picked), what = keys.map(k => { const v = picked[k], n = Array.isArray(v) ? v.length : 0; return n ? plural(n, WHAT[k]) : { plan: 'a meal plan', shopping: 'the shopping list', week: 'your weekly plan', sessions: 'workouts done', meals: 'the food log', weights: 'weigh-ins' }[k]; });
  const title = keys.length === 1 && Array.isArray(picked[keys[0]]) && picked[keys[0]].length === 1 ? F.label({ workouts: S.workout, programs: S.program, exercises: S.exercise, recipes: S.recipe, foods: S.foodById }[keys[0]](picked[keys[0]][0])) : keys.length === 1 && keys[0] === 'plan' ? `Meal plan, ${spanText(picked.plan)}` : keys.length === 1 && keys[0] === 'week' ? 'Weekly plan' : `GymTracker, ${fmtFull(new Date())}`;
  const mark = on => html`<span class="tickbox" data-on=${!!on}><${Icon} n="check" s=${18} /></span>`, csv = (k, t) => () => nav.sheet('file', { title: t, text: 'It opens in Excel, Numbers and Google Sheets.', name: `gymtracker-${{ sessions: 'workouts', meals: 'food', weights: 'weight' }[k]}.csv`, type: 'text/csv', make: () => X.sheet(k) });
  return html`<div class="screen"><${Top} title="" /><h1 class="title">Export and import</h1>
    <div class="pad"><p class="soft">Share parts of your app with someone, or move them yourself. New phone? Then save <button type="button" class="link" style="min-height:0" onClick=${() => nav.sheet('backup')}>a backup</button> instead: it takes everything along.</p><div class="gap"><${Btn} kind="line" cls="full" icon="upload" onClick=${() => nav.sheet('import')}>Import a file or text<//></div></div>
    <${Sec} title="From another app or your notes"><${Prompt} /><//>
    <${Sec} title="Export" right=${keys.length > 0 && html`<button type="button" class="link small" onClick=${() => { for (const k of keys) delete picked[k]; draw(n => n + 1); }}>Clear</button>`}><p class="soft small" style="margin-bottom:4px">Choose what goes into the file. What it needs comes along: your own exercises with a workout, your own foods with a recipe.</p>
      ${lists.map(([k, t, l]) => html`<${Row} key=${k} disabled=${!l.length} onClick=${() => nav.sheet('choose-items', { title: t, items: l.map(o => [o.id, F.label(o)]), value: picked[k] || [], onDone: v => set(k, v) })} left=${mark(picked[k])} title=${t} sub=${!l.length ? 'None of your own yet' : picked[k] ? `${picked[k].length} of ${l.length} chosen` : `${l.length} of your own`} chevron=${l.length > 0} />`)}
      <${Row} disabled=${!T.hasWeek()} aria-pressed=${!!picked.week} onClick=${() => set('week', !picked.week)} left=${mark(picked.week)} title="Weekly plan" sub=${T.hasWeek() ? 'Your training days, with their workouts' : 'Not planned yet'} />
      ${S.feature('planner') && html`<${Row} onClick=${() => nav.sheet('choose-days', { title: 'Days of the meal plan', value: picked.plan || nextDays(7), on: !!picked.plan, onDone: v => set('plan', v) })} left=${mark(picked.plan)} title="Meal plan" sub=${picked.plan ? spanText(picked.plan) : 'Any days, planned or eaten'} chevron /><${Row} disabled=${!buy} aria-pressed=${!!picked.shopping} onClick=${() => set('shopping', !picked.shopping)} left=${mark(picked.shopping)} title="Shopping list" sub=${buy ? `${plural(buy, 'thing')} to buy` : 'The list is empty'} />`}<//>
    <${Sec} title="Your log"><p class="soft small" style="margin-bottom:4px">For moving parts of it to another phone, or giving them to a coach who uses GymTracker.</p>${logs.map(([k, t, l]) => html`<${Row} key=${k} disabled=${!l} onClick=${() => nav.sheet('choose-span', { title: t, first: l[0], last: l[1], value: picked[k], onDone: v => set(k, v) })} left=${mark(picked[k])} title=${t} sub=${!l ? 'Nothing yet' : picked[k] ? `${fmtFull(fromYmd(picked[k].from))} to ${fmtFull(fromYmd(picked[k].to))}` : `${k === 'sessions' ? big(l[2]) : k === 'meals' ? plural(l[2], 'day') : big(l[2])}, since ${fmtFull(fromYmd(l[0]))}`} chevron=${!!l} />`)}
      <div class="gap2"><${Btn} cls="full" icon="box" disabled=${!keys.length} onClick=${() => nav.sheet('share', { pick: { ...picked }, title })}>${keys.length ? 'Make the file' : 'Choose something first'}<//>${keys.length > 0 && html`<p class="soft small" style="margin-top:8px;text-align:center">With ${what.length > 1 ? `${what.slice(0, -1).join(', ')} and ${what[what.length - 1]}` : what[0]}</p>`}</div><//>
    <${Sec} title="As a spreadsheet"><p class="soft small" style="margin-bottom:4px">Your whole log as a CSV file, for Excel, Numbers or Google Sheets. These can't be imported again.</p>${logs.map(([k, t, l]) => html`<${Row} key=${k} disabled=${!l} onClick=${csv(k, t)} left=${html`<${Icon} n="sheet" />`} title=${t} sub=${{ sessions: 'One line for each set', meals: 'One line for each food', weights: 'One line for each day' }[k]} right=${html`<${Icon} n="download" s=${20} />`} />`)}<//></div>`;
}
export function ChooseItems({ title, items, value, onDone }) {
  const [on, set] = useState(() => new Set(value)), [q, setQ] = useState(''); nav.useAsk([...on].sort()); const f = fold(q), shown = items.filter(([, t]) => fold(t).includes(f)), all = shown.length > 0 && shown.every(([id]) => on.has(id));
  const flip = ids => set(o => { const n = new Set(o), full = ids.every(id => n.has(id)); ids.forEach(id => (full ? n.delete(id) : n.add(id))); return n; });
  return html`<${Sheet} title=${title} tall foot=${html`<${Btn} cls="full" onClick=${() => nav.back(() => onDone([...on]))}>${on.size ? `Take ${on.size}` : 'Take none'}<//>`}>${items.length > 12 && html`<${SearchBox} value=${q} onInput=${setQ} placeholder="Search" />`}
    <button type="button" class="link gap" onClick=${() => flip(shown.map(x => x[0]))}>${all ? 'Choose none' : `Choose all${q ? ' of these' : ''}`}</button>
    <ul>${shown.slice(0, 400).map(([id, t]) => html`<li key=${id}><button type="button" class="row" role="checkbox" aria-checked=${on.has(id)} onClick=${() => flip([id])}><span class="tickbox" data-on=${on.has(id)}><${Icon} n="check" s=${18} /></span><b class="grow">${t || 'Untitled'}</b></button></li>`)}</ul>${shown.length > 400 && html`<p class="soft small gap">Search to see more.</p>`}<//>`;
}
export function ChooseDays({ title, value, on, onDone }) {
  const [v, set] = useState(value), n = Array.from({ length: 400 }, (_, i) => plus(v.from, i)).filter(d => d <= v.to).reduce((a, d) => a + S.mealsOn(d).length, 0); nav.useAsk(v);
  return html`<${Sheet} title=${title} tall foot=${html`<div class="btns">${on && html`<${Btn} kind="line" onClick=${() => nav.back(() => onDone(null))}>Leave out<//>`}<${Btn} disabled=${!n} onClick=${() => nav.back(() => onDone(v))}>${n ? `Take ${plural(n, 'entry', 'entries')}` : 'Nothing on these days'}<//></div>`}><p class="soft">What is planned or eaten on these days goes into the file as a plan. The other person chooses when it starts.</p><${RangeCal} value=${v} onChange=${set} mark=${dayMark} quick label="Days for the file" /><//>`;
}
export function ChooseSpan({ title, first, last, value, onDone }) {
  const [v, set] = useState(value || { from: first, to: last }), today = ymd(), quick = [['Everything', first], ['Last 12 months', plus(today, -365)], ['Last 30 days', plus(today, -30)]], day = (k, t) => html`<label class="f"><span>${t}</span><input type="date" id=${`span-${k}`} value=${v[k]} min=${first} max=${today} onInput=${e => e.target.value && set({ ...v, [k]: e.target.value })} /></label>`; nav.useAsk(v);
  return html`<${Sheet} title=${title} foot=${html`<div class="btns">${value && html`<${Btn} kind="line" onClick=${() => nav.back(() => onDone(null))}>Leave out<//>`}<${Btn} disabled=${v.from > v.to} onClick=${() => nav.back(() => onDone(v))}>Take these days<//></div>`}><div class="chips wrap" style="margin:0;padding:0">${quick.filter(([, d], i) => !i || d > first).map(([t, d]) => html`<button type="button" class="chip" key=${t} aria-pressed=${v.from === d && v.to >= last} onClick=${() => set({ from: d, to: today })}>${t}</button>`)}</div><div class="cols2">${day('from', 'From')}${day('to', 'To')}</div><//>`;
}
