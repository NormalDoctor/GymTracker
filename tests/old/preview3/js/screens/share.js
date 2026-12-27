// Sending a workout, program, exercise, recipe or food to someone, and adding one you were sent.
import { html, useEffect, useState } from '../vendor/preact-htm.js';
import * as X from '../share.js';
import * as nav from '../nav.js';
import { saveFile, saveProblem } from '../actions.js';
import { Btn, Icon, Sheet, Toggle } from '../ui.js';
import { plural } from '../lib/util.js';

const WHAT = { workouts: 'workout', programs: 'program', exercises: 'exercise', recipes: 'recipe', foods: 'food' };
export function ShareSheet({ kind, id }) {
  const [p] = useState(() => X.pack(kind, id)), pics = X.photoCount(p), [photos, setPhotos] = useState(true), [copied, setCopied] = useState(false), own = p.exercises.length - (kind === 'exercises' ? 1 : 0), foods = p.foods.length - (kind === 'foods' ? 1 : 0), eat = ['recipes', 'foods'].includes(kind);
  const [canSend, setCanSend] = useState(null);
  // Phones hand a file straight to WhatsApp, mail and so on. Some only accept it with a .txt name, and the app reads both.
  useEffect(() => { try { const f = n => new File(['{}'], n, { type: n.endsWith('.json') ? 'application/json' : 'text/plain' }); setCanSend(navigator.canShare?.({ files: [f('a.json')] }) ? 'json' : navigator.canShare?.({ files: [f('a.txt')] }) ? 'txt' : null); } catch (e) { setCanSend(null); } }, []);
  const send = async () => { const t = await X.toText(p, photos), name = X.fileName(p).replace(/json$/, canSend); try { await navigator.share({ title: p.name, files: [new File([t], name, { type: canSend === 'json' ? 'application/json' : 'text/plain' })] }); nav.back(); } catch (e) { if (e.name !== 'AbortError') nav.toast("Your phone didn't accept the file. Save it or copy the text instead."); } };
  const save = async () => { try { await saveFile(X.fileName(p), await X.toText(p, photos)); nav.back(() => nav.toast('File saved.')); } catch (e) { nav.toast(saveProblem(e)); } };
  const copy = async () => { const t = await X.toText(p, false); try { await navigator.clipboard.writeText(t); setCopied(true); } catch (e) { nav.toast("Couldn't copy here. Save the file instead."); } };
  return html`<${Sheet} title=${`Share this ${WHAT[kind]}`}>
    <p>Anyone with this app can add “${p.name}” to theirs. ${kind === 'programs' ? `${plural(p.workouts.length, 'workout')} and ` : ''}${own > 0 ? `${plural(own, 'exercise')} you created ${own === 1 ? 'goes' : 'go'} along with it.` : kind === 'programs' ? 'every exercise in them come along.' : foods > 0 ? `${plural(foods, 'food')} you created or changed ${foods === 1 ? 'goes' : 'go'} along with it.` : eat ? 'What you eat stays private.' : 'Your logged sets stay private.'}</p>
    ${pics > 0 && html`<${Toggle} on=${photos} onChange=${setPhotos} title=${`Include ${plural(pics, 'photo')}`} sub="Makes the file larger. Copied text never includes photos." />`}
    <div style="display:grid;gap:10px;margin-top:18px">${canSend && html`<${Btn} cls="full" icon="upload" onClick=${send}>Send<//>`}<${Btn} kind=${canSend ? 'line' : 'main'} cls="full" icon="download" onClick=${save}>Save as a file<//><${Btn} kind="line" cls="full" icon=${copied ? 'check' : 'copy'} onClick=${copy}>${copied ? 'Copied. Paste it into a message' : 'Copy as text'}<//></div>
    <p class="small soft gap">To open it, the other person taps Import under ${eat ? 'Food, Recipes' : 'Train'}.</p><//>`;
}

export function ImportSheet() {
  const [text, setText] = useState(''), [err, setErr] = useState(''), [p, setP] = useState(null), [busy, setBusy] = useState(false);
  const load = t => { setText(t); setErr(''); setP(null); if (!t.trim()) return; try { setP(X.read(t)); } catch (e) { setErr(e.message); } };
  const file = async e => { const f = e.target.files[0]; e.target.value = ''; if (f) load(await f.text()); };
  const add = async () => { setBusy(true); const r = await X.add(p); nav.closeSheets(() => { nav.toast(`Added: ${p.name}`); if (r.program) nav.go('program', { id: r.program }); else if (r.workout) nav.go('workout', { id: r.workout }); else if (r.recipe) nav.go('recipe', { id: r.recipe }); else if (r.exercise) nav.go('exercise', { id: r.exercise }); else if (r.food) nav.go('food', { id: r.food }); }); };
  const fresh = p ? X.news(p) : [];
  return html`<${Sheet} title="Import" foot=${p && html`<${Btn} cls="full" disabled=${busy} onClick=${add}>Add to my app<//>`}>
    <p class="soft">Add something that was shared with you: a workout, program, exercise, recipe or food.</p>
    <label class="btn line full" style="cursor:pointer;margin-top:14px"><${Icon} n="upload" s=${22} /><span>Choose a file</span><input type="file" id="import-file" accept=".json,.txt,application/json,text/plain" class="sr" onChange=${file} /></label>
    <label class="f"><span>Or paste the text</span><textarea id="import-text" rows="3" value=${p ? '' : text} placeholder="Starts with {" onInput=${e => load(e.target.value)}></textarea></label>
    ${err && html`<p class="cue" role="alert" style="background:var(--mat)">${err}</p>`}
    ${p && html`<div class="cue" role="status"><b style="font-size:18px;font-stretch:108%">${p.name}</b><p style="font-weight:460;margin-top:2px">${X.summary(p) || `Nothing new: you already have this ${p.foods.length ? 'food' : 'exercise'}.`}</p>${p.workouts.slice(0, 6).map(w => html`<p class="small" style="font-weight:460;margin-top:6px"><b>${w.name}</b>: ${plural(w.items.length, 'exercise')}</p>`)}${p.recipes.slice(0, 6).map(r => html`<p class="small" style="font-weight:460;margin-top:6px"><b>${r.name}</b>: ${plural(r.items.length, 'ingredient')}, ${plural(r.serves, 'portion')}</p>`)}${fresh.length > 0 && html`<p class="small" style="font-weight:460;margin-top:6px"><b>New for you</b>: ${fresh.join(', ')}</p>`}</div>`}<//>`;
}
