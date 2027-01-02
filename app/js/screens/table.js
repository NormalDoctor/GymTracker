// Scanning a nutrition table: the page with the camera, and what the forms for a food do with the numbers.
import { html, useEffect, useRef, useState } from '../vendor/preact-htm.js';
import * as nav from '../nav.js';
import { Btn, Icon, Sheet } from '../ui.js';
import { Torch, useCamera } from './scan.js';
import { canRead, readPicture, watchTable } from '../table.js';
import { FIELDS } from '../lib/label.js';
import { cx, trim } from '../lib/util.js';
import { openSettings } from '../phone.js';

const NAME = { kcal: 'Energy', f: 'Fat', sat: 'Saturates', c: 'Carbs', sug: 'Sugars', fib: 'Fibre', p: 'Protein', salt: 'Salt' };
const shown = v => (v == null ? '' : trim(v, v < 1 ? 3 : 2)), count = r => FIELDS.filter(k => r?.v[k] != null).length;

// It reads picture after picture until the numbers fit together. What it has so far stands below the camera, and can be taken over at any time.
export function TableSheet({ onDone }) {
  const video = useRef(), over = useRef(false), photos = useRef(false), [r, setR] = useState(null), [got, setGot] = useState(false), [busy, setBusy] = useState(false), [err, setErr] = useState(''), [slow, setSlow] = useState(false);
  const done = r => { if (over.current) return; over.current = true; navigator.vibrate?.(60); setR(r); setGot(true); setTimeout(() => nav.back(() => onDone(r)), 700); };
  const { cam, state, why, blocked } = useCamera(video, over, v => watchTable(v, (r, whole, e) => { if (over.current || photos.current) return; if (e) { setErr("The reader didn't load. Close the app and try again, or type the numbers."); return; } setR(r); if (whole) done(r); }), 1.5);
  const photo = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; setErr(''); setBusy(true); setR(null); photos.current = true; try { const r = await readPicture(f); if (count(r) > 2) done(r); else setErr('No nutrition table found in that picture. Fill the frame with the table, hold the phone straight and avoid glare.'); } catch (x) { console.error('The picture could not be read', x); setErr("That picture couldn't be read. Try another one, or type the numbers."); } photos.current = false; setBusy(false); };
  // Nothing found for a while? Then a word about what helps
  const n = count(r), none = state === 'live' && !n && !got && !busy; useEffect(() => { setSlow(false); if (!none) return; const t = setTimeout(() => setSlow(true), 7000); return () => clearTimeout(t); }, [none]);
  const pick = main => html`<label class=${cx('btn', !main && 'line')} style="cursor:pointer"><${Icon} n="camera" s=${22} /><span>${busy ? 'Reading' : main ? 'Take a photo of the table' : 'Use a photo'}</span><input type="file" id="table-photo" accept="image/*" class="sr" disabled=${busy} onChange=${photo} /></label>`;
  return html`<${Sheet} title="Scan the table" tall=${state !== 'off'}>
    ${state !== 'off' && html`<div class=${cx('cam', 'fortable', got && 'got')}><video ref=${video} playsinline muted autoplay aria-label="Camera"></video><div class="win"><i></i><i></i><i></i><i></i></div>
      ${state === 'live' && html`<${Torch} cam=${cam} />`}
      <p role="status">${got ? html`<${Icon} n="check" /> Got it` : busy ? 'Reading your photo' : state === 'wait' ? 'Starting the camera' : n > 4 ? 'Nearly there, hold still' : n ? 'Reading, hold still' : slow ? 'Nothing yet. Go closer, or use the light' : 'Fit the whole table into the frame'}</p></div>`}
    ${state === 'off' && !got && html`<p class="soft">${why} A photo of the table works too.</p>${blocked && html`<button type="button" class="link small gap" onClick=${openSettings}>Allow it in the phone's settings</button>`}`}
    <ul class="reads" aria-label="Read so far">${FIELDS.map(k => html`<li key=${k} class=${cx(r?.v[k] != null && 'on', r?.sure[k] && 'sure')}><span>${NAME[k]}</span><b class="num">${r?.v[k] == null ? '–' : `${shown(r.v[k])} ${k === 'kcal' ? 'kcal' : 'g'}`}</b></li>`)}</ul>
    ${err && html`<p class="cue" role="alert">${err}</p>`}
    <div class=${state === 'off' ? 'stack gap' : 'btns'} style="margin-top:14px">${pick(state === 'off')}${state !== 'off' && html`<${Btn} disabled=${n < 3 || got} onClick=${() => done(r)}>Use these<//>`}</div>
    <p class="small soft gap">Values per 100 g or 100 ml. Reading happens on your phone, no picture leaves it.</p><//>`;
}

// What a form for a food needs: the button, and which fields are still to be checked. "get" and "set" are the draft of the form: { u, v }.
export function useTable(get, set) {
  const [marks, setMarks] = useState({}), [read, setRead] = useState(null), ours = useRef([]);
  const take = r => {
    const d = get(), was = { u: d.u, v: d.v }, before = [marks, read, ours.current], v = { ...d.v }; for (const k of ours.current) delete v[k];                                   // A second scan takes the place of the first
    for (const k of FIELDS) if (r.v[k] != null) v[k] = shown(r.v[k]); ours.current = FIELDS.filter(k => r.v[k] != null);
    set({ u: r.per, v }); setRead({ n: ours.current.length, missing: FIELDS.filter(k => r.v[k] == null), head: r.head, per: r.per, odd: !r.fits && ['kcal', 'f', 'c', 'p'].every(k => r.v[k] != null) }); setMarks(Object.fromEntries(ours.current.filter(k => !r.sure[k]).map(k => [k, true])));
    nav.toast(`${ours.current.length} values filled in.`, ['Undo', () => { set(was); setMarks(before[0]); setRead(before[1]); ours.current = before[2]; }]);
  };
  return { read, marks, scan: () => nav.sheet('scan-table', { onDone: take }), touch: k => { if (marks[k]) setMarks(({ [k]: _, ...m }) => m); } };
}
// The button under "Values from the label", and a word about what came of it
const list = l => (l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}` : l[0]);
export function TableButton({ t }) {
  if (!canRead) return null;
  const open = Object.keys(t.marks).map(k => NAME[k].toLowerCase()), r = t.read, gone = r ? r.missing.map(k => NAME[k].toLowerCase()) : [];
  return html`<div style="margin-top:12px"><${Btn} kind="mat" cls="sm" icon="table" onClick=${t.scan}>${r ? 'Scan again' : 'Scan the table'}<//>
    ${r && html`<p id="table-said" class=${open.length || !r.head ? 'cue' : 'small soft gap'} role="status">${[r.odd && r.head ? "The calories don't match protein, carbs and fat. With alcohol or sweeteners that is normal. Otherwise compare the numbers with the pack." : open.length > 5 ? r.head && 'Compare the numbers with the pack. They were hard to read.' : open.length ? `Compare ${list(open)} with the pack. ${open.length > 1 ? 'They were' : 'It was'} hard to read.` : 'Read from the pack. The numbers fit together.', !r.head && `“100 ${r.per}” wasn't in the picture. Check that the values are for 100 ${r.per}, not for a portion.`, gone.length > 0 && `Not found: ${gone.join(', ')}.`].filter(Boolean).join(' ')}</p>`}</div>`;
}
