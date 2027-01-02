// Barcodes: the scanner, what to do with a number the app doesn't know yet, and a drawn barcode.
import { html, useEffect, useRef, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as F from '../lib/food.js';
import * as nav from '../nav.js';
import { openCamera, readPhoto, warmUp, watch } from '../scan.js';
import { bars, cleanCode, codeKey, shopLabel, spaced } from '../lib/codes.js';
import { isCode } from '../code.js';
import { Btn, Icon, IconBtn, Sec, Sheet } from '../ui.js';
import { cx } from '../lib/util.js';
import { android, openSettings } from '../phone.js';

// Black on white in both modes, like a sticker, so another phone can scan it from this screen.
export function Barcode({ code }) {
  const b = bars(code), n = b.length, mid = (n - 5) / 2, long = i => i < 3 || i > n - 4 || (i >= mid && i < mid + 5), r = [], half = code.length === 8 ? 4 : 6, digits = [...(code.length === 8 ? code : code.slice(1))];
  for (let i = 0; i < n; i++) { if (b[i] === '0') continue; let w = 1; while (b[i + w] === '1' && long(i + w) === long(i)) w++; r.push([i, w, long(i)]); i += w - 1; }
  return html`<svg class="ean" viewBox=${`-14 -7 ${n + 26} 74`} role="img" aria-label=${`Barcode ${spaced(code)}`}><rect x="-14" y="-7" width=${n + 26} height="74" rx="5" fill="#fff" />
    ${r.map(([x, w, l]) => html`<rect key=${x} x=${x} y="0" width=${w} height=${l ? 55 : 49} />`)}${code.length === 13 && html`<text x="-6.5" y="60">${code[0]}</text>`}${digits.map((d, i) => html`<text key=${i} x=${(i < half ? 3 : mid + 5 - half * 7) + i * 7 + 3.5} y="60">${d}</text>`)}</svg>`;
}

// ---------- Linking ----------
// A barcode belongs to one food. Giving it to another takes it away from the first.
export function addCode(id, code) {
  const had = F.byCode(code), f = S.foodById(id), same = c => codeKey(c) === codeKey(code);
  if (had && had.id !== id) S.patch('foods', had.id, { codes: had.codes.filter(c => !same(c)) });
  S.patch('foods', id, { codes: [...(f.codes || []).filter(c => !same(c)), code] });
}
export const dropCode = (id, code) => S.patch('foods', id, { codes: (S.foodById(id).codes || []).filter(c => c !== code) });
// Scan, then carry on with the food. An unknown number first gets a food.
export const scanFood = (then, title) => nav.sheet('scan', { title, onCode: code => { const f = F.byCode(code); if (f) then(f.id, code); else nav.sheet('new-code', { code, onDone: id => then(id, code) }); } });

export function NewCode({ code, onDone }) {
  S.useData();
  const [brand] = F.guessBrands(code), finish = id => nav.back(() => onDone?.(id));
  return html`<${Sheet} title="New barcode" foot=${html`<div class="stack"><${Btn} cls="full" icon="plus" onClick=${() => nav.sheet('new-food', { code, brand, onDone: finish })}>Create a product<//><${Btn} kind="line" cls="full" icon="link" onClick=${() => nav.sheet('pick-food', { title: 'Which food is it?', onPick: id => { addCode(id, code); nav.toast(`Linked to ${F.label(S.foodById(id))}.`); finish(id); } })}>Link it to a food in the app<//></div>`}>
    <div class="eanbox"><${Barcode} code=${code} /></div>
    <p>The app doesn't know this one yet. Tell it once what it is, and the scanner will find it from then on.</p>
    ${shopLabel(code) ? html`<p class="small soft gap">The shop printed this label itself. Its last digits are the weight or the price, so other packs of the same thing will match too.</p>` : brand && html`<p class="small soft gap">Other barcodes that start like this belong to ${brand}, so it may be theirs.</p>`}<//>`;
}

// The barcodes of one food, on its page.
export function Barcodes({ f }) {
  const codes = f.codes || [], add = () => nav.sheet('scan', { title: 'Scan its barcode', onCode: async code => {
    const had = F.byCode(code); if (had?.id === f.id) { nav.toast('This food already has that barcode.'); return; }
    if (had && !await nav.ask({ title: 'Move this barcode?', body: `Right now it belongs to ${F.label(had)}. A barcode can only belong to one food.`, ok: `Move it to ${F.label(f)}` })) return;
    addCode(f.id, code); nav.toast('Barcode saved.');
  } });
  return html`<${Sec} title=${codes.length > 1 ? 'Barcodes' : 'Barcode'} right=${codes.length > 0 && html`<${Btn} kind="mat" cls="sm" icon="scan" onClick=${add}>Add<//>`}>${codes.length ? html`<ul class="eans">${codes.map(c => html`<li key=${c}><${Barcode} code=${c} /><button type="button" class="link small" onClick=${() => { dropCode(f.id, c); nav.toast('Barcode removed.', ['Undo', () => addCode(f.id, c)]); }}>Remove</button></li>`)}</ul>${codes.length > 1 && html`<p class="small soft">Different packs of the same product.</p>`}` : html`<p class="soft" style="padding:4px 0 12px">Scan the pack once, and next time the scanner takes you straight here.</p><${Btn} kind="line" cls="full" icon="scan" onClick=${add}>Add a barcode<//>`}<//>`;
}

// ---------- The scanner ----------
const WHY = { NotAllowedError: "The camera isn't allowed here.", NotFoundError: 'There is no camera here.', NotReadableError: 'Another app is using the camera.', OverconstrainedError: 'This camera does not work with the scanner.' };
// The camera of a scanner. It runs while you look at it, stops in the background and starts again when you come back, unless "over" says that it has done
// its work. "begin" starts looking at the picture and returns what ends that.
export function useCamera(video, over, begin, near) {
  const cam = useRef(), [state, set] = useState('wait'), [why, setWhy] = useState('');
  useEffect(() => {
    let off = () => {}, gone = false, starting = false;
    const start = async () => {
      if (starting || gone) return; starting = true;
      try { const c = await openCamera(video.current, near); if (gone || document.hidden) { c.stop(); starting = false; return; } cam.current = c; set('live'); off = begin(video.current); } catch (e) { if (!gone) { setWhy(WHY[e.name] || "The camera didn't start."); set('off'); } }
      starting = false;
    }, turn = () => { if (document.hidden) { off(); cam.current?.stop(); cam.current = null; } else if (!gone && !over.current && !cam.current && !starting) { set('wait'); setTimeout(start, 60); } };      // Maybe you allowed the camera meanwhile
    start(); document.addEventListener('visibilitychange', turn);
    return () => { gone = true; off(); cam.current?.stop(); document.removeEventListener('visibilitychange', turn); };
  }, []);
  return { cam, state, why, blocked: android && why === WHY.NotAllowedError };
}
export const Torch = ({ cam }) => { const [light, setLight] = useState(false); return cam.current?.torch ? html`<${IconBtn} n="torch" label="Light" aria-pressed=${light} onClick=${() => { cam.current?.torch(!light).then(() => setLight(!light)).catch(() => {}); }} />` : null; };
// With qr it looks for something shared from another phone, and hands over the text of the code.
export function ScanSheet({ title = 'Scan a barcode', onCode, qr }) {
  const kind = qr ? 'qr' : 'food', NOT_OURS = "That code isn't from GymTracker. In GymTracker, Share shows the right one.";
  const video = useRef(), over = useRef(false), [typing, setTyping] = useState(false), [t, setT] = useState(''), [busy, setBusy] = useState(false), [got, setGot] = useState(null), [err, setErr] = useState('');
  const done = code => { if (over.current) return; over.current = true; navigator.vibrate?.(60); setGot(code); setTimeout(() => nav.back(() => onCode(code)), 480); };
  const { cam, state, why, blocked } = useCamera(video, over, v => watch(v, (code, e) => { if (code) done(code); else if (e) setErr(qr ? "The reader didn't load. Close the app and try again." : "The barcode reader didn't load. Type the number instead."); }, kind, () => setErr(NOT_OURS)));
  useEffect(() => { warmUp(); }, []);
  const photo = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; setErr(''); setBusy(true); try { const c = await readPhoto(f, kind); if (c && qr && !isCode(c)) setErr(NOT_OURS); else if (c) done(c); else setErr(`No ${qr ? 'code' : 'barcode'} found in that picture. Fill the frame with it, hold the phone straight and avoid glare.`); } catch (x) { console.error('The picture could not be read', x); setErr(`That picture couldn't be read. Try another one${qr ? '' : ', or type the number'}.`); } setBusy(false); };
  const code = cleanCode(t), digits = t.replace(/\D/g, ''), pick = main => html`<label class=${cx('btn', !main && 'line')} style="cursor:pointer"><${Icon} n="camera" s=${22} /><span>${busy ? 'Reading' : main ? `Take a photo of the ${qr ? 'code' : 'barcode'}` : 'Use a photo'}</span><input type="file" id="scan-photo" accept="image/*" class="sr" disabled=${busy} onChange=${photo} /></label>`;
  const field = html`<form class="codein" onSubmit=${e => { e.preventDefault(); if (code) done(code); }}><label for="scan-digits">Number under the bars</label><div class="flex" style="gap:8px"><input type="text" id="scan-digits" inputmode="numeric" autocomplete="off" enterkeyhint="done" maxlength="18" value=${t} placeholder="5 900531 004544" onInput=${e => { setT(e.target.value.replace(/[^\d ]/g, '')); setErr(''); }} /><${Btn} disabled=${!code} onClick=${() => done(code)}>Use<//></div>
    ${digits.length >= 12 && !code && html`<p class="small soft" role="status">The last digit doesn't fit the others. Check for a typo.</p>`}</form>`;
  return html`<${Sheet} title=${title} tall=${state !== 'off'}>
    ${state !== 'off' && html`<div class=${cx('cam', got && 'got', qr && 'forqr')}><video ref=${video} playsinline muted autoplay aria-label="Camera"></video><div class="win"><i></i><i></i><i></i><i></i><span class="laser"></span></div>
      ${state === 'live' && html`<${Torch} cam=${cam} />`}
      <p role="status">${got ? html`<${Icon} n="check" /> ${qr ? 'Got it' : spaced(got)}` : state === 'wait' ? 'Starting the camera' : qr ? 'Point it at the code on the other phone' : 'Point it at the barcode, a hand’s width away'}</p></div>`}
    ${state === 'off' && (got ? html`<p class="cue" role="status"><b>${qr ? 'Got it' : spaced(got)}</b></p>` : html`<p class="soft">${why} A photo works too${qr ? ', also a screenshot somebody sent you' : ', and so does the number'}.</p>${blocked && html`<button type="button" class="link small gap" onClick=${openSettings}>Allow it in the phone's settings</button>`}`)}
    ${err && html`<p class="cue" role="alert">${err}</p>`}
    ${state === 'off' ? html`<div class="stack gap">${pick(true)}</div>${!qr && field}` : html`<div class="btns" style="margin-top:14px">${pick(false)}${!qr && html`<${Btn} kind="line" icon="keyboard" onClick=${() => setTyping(!typing)} aria-expanded=${typing}>Type it<//>`}</div>${typing && field}`}
    <p class="small soft gap">Scanning happens on your phone. ${qr ? 'No picture leaves it.' : 'No picture or number leaves it.'}</p><//>`;
}
