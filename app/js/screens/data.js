// Your data: backup, restore, safety copies, and what the app says when something can't be saved.
import { html, useEffect, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as B from '../backup.js';
import * as nav from '../nav.js';
import { keepSafe, usedSpace } from '../db.js';
import { isApple, saveFile, saveProblem, sendFile, sendsAs } from '../actions.js';
import { android } from '../phone.js';
import { Btn, Icon, Row, Sec, Sheet, Toggle, Top } from '../ui.js';
import { ago, fmtClock, fmtFull, plural, trim } from '../lib/util.js';

export const sizeText = b => (b < 1e5 ? `${Math.max(1, Math.round(b / 1000))} kB` : `${trim(b / 1e6, b < 1e7 ? 1 : 0)} MB`);
export const when = t => `${fmtFull(t)}, ${fmtClock(t)}`;

// Where a finished file goes. It is made before you get to choose, because phones only allow sharing right after a tap.
// second: something else on the sheet is the main button
export function HandOver({ name, title, file, onDone, second }) {
  const can = sendsAs(name), [failed, setFailed] = useState(false), done = how => () => how().then(ok => ok !== false && onDone?.()).catch(e => { setFailed(true); nav.toast(e.message); });
  const send = done(() => sendFile(name, file, title)), save = done(() => saveFile(name, file, file.type).catch(e => { throw new Error(saveProblem(e)); }));
  // An app on an iPhone's home screen has no downloads. There the share sheet does both, with "Save to Files".
  if (can && isApple && !failed) return html`<${Btn} kind=${second ? 'line' : 'main'} cls="full" icon="iosShare" disabled=${!file} onClick=${send}>Save or send<//>`;
  return html`<div style="display:grid;gap:10px"><${Btn} kind=${second ? 'line' : 'main'} cls="full" icon="download" disabled=${!file} onClick=${save}>Save to this device<//>${can && html`<${Btn} kind="line" cls="full" icon="upload" disabled=${!file} onClick=${send}>Send it<//>`}</div>`;
}
// A finished file on a sheet of its own. make returns the content.
export function FileSheet({ title, text, name, type, make }) {
  const [file, set] = useState(null); useEffect(() => { const t = setTimeout(() => set(new Blob([make()], { type })), 60); return () => clearTimeout(t); }, []);
  return html`<${Sheet} title=${title} foot=${html`<${HandOver} name=${name} title=${title} file=${file} onDone=${() => nav.back(() => nav.toast('Done.'))} />`}><p>${text}</p>${file ? html`<p class="cue" role="status"><b>Ready, ${sizeText(file.size)}</b></p>` : html`<${Busy} text="Putting it together" />`}<//>`;
}
export const Busy = ({ text, part }) => html`<div class="busy" role="status"><span>${text}</span><span class="track"><i class=${part == null ? 'run' : ''} style=${part == null ? null : { width: `${Math.round(part * 100)}%` }}></i></span></div>`;

// ---------- Backup ----------
export function BackupSheet() {
  const [b, set] = useState(null), [part, setPart] = useState(null), [err, setErr] = useState(''), [photos, setPhotos] = useState(true), [has, setHas] = useState(0);
  useEffect(() => { let on = true; set(null); setErr(''); setPart(null); B.holdsNow().then(h => on && setHas(h.photos)); B.make({ photos, step: p => on && setPart(p) }).then(r => on && set(r), e => on && setErr(e.message || 'Something went wrong.')); return () => { on = false; }; }, [photos]);
  const done = () => { B.markSaved(); nav.back(() => nav.toast('Backup saved.')); };
  return html`<${Sheet} title="Save a backup" foot=${html`<${HandOver} name=${B.fileName()} title="GymTracker backup" file=${b?.file} onDone=${done} />`}>
    <p>One file with everything: your log, plans, foods, recipes, photos and settings. With it you can get it all back on this phone or a new one.</p>
    ${err ? html`<p class="cue" role="alert">The backup couldn't be made: ${err}</p>` : b ? html`<div class="cue" role="status"><b>Ready, ${sizeText(b.file.size)}</b><p style="font-weight:460;margin-top:2px">${Object.values(b.holds).some(Boolean) ? B.holdsText(b.holds) : 'Your log is still empty, so these are only your settings.'}</p></div>` : html`<${Busy} text="Putting it together" part=${part} />`}
    ${has > 0 && html`<div style="margin-top:6px"><${Toggle} on=${photos} onChange=${setPhotos} title=${`Include ${plural(has, 'photo')}`} sub="They make up most of the file." /></div>`}
    <p class="small soft gap">Keep it somewhere else than on this phone: a cloud drive, your mail or a computer.</p><//>`;
}
export const RestoreButton = ({ children = 'Restore', cls = 'btn line', plain }) => html`<label class=${cls} style="cursor:pointer">${!plain && html`<${Icon} n="upload" s=${22} />`}<span>${children}</span><input type="file" id="restore" accept=".json,.txt,application/json,text/plain" class="sr" onChange=${e => { const f = e.target.files[0]; e.target.value = ''; if (f) nav.sheet('restore', { file: f }); }} /></label>`;
const undo = copy => (copy ? ['Undo', async () => { await B.goBack(copy, { keep: false }); nav.toast('Back to how it was.'); }] : undefined);
export function RestoreSheet({ file }) {
  const [b, set] = useState(null), [err, setErr] = useState(''), [now, setNow] = useState(null), [busy, setBusy] = useState(false), mine = S.hasOwnData();
  useEffect(() => { let on = true; B.read(file).then(r => on && set(r), e => on && setErr(e.message)); B.holdsNow().then(h => on && setNow(h)); return () => { on = false; }; }, [file]);
  const run = f => async () => { setBusy(true); setErr(''); try { await f(); } catch (e) { setErr(e.name === 'QuotaExceededError' ? 'There is not enough space on this phone. Nothing was changed. Free some up, then try again.' : `${e.message} Nothing was changed.`); setBusy(false); } };
  const replace = run(async () => { const copy = await B.restore(b); nav.closeSheets(() => nav.toast('Backup restored.', undo(copy))); }), add = run(async () => { const r = await B.combine(b); nav.closeSheets(() => nav.toast(r.added ? `Added what was missing: ${plural(r.added, 'item')}.` : 'Nothing was missing.', undo(r.copy))); });
  return html`<${Sheet} title="Restore a backup" foot=${b && !busy && html`<div style="display:grid;gap:10px"><${Btn} cls="full" onClick=${replace}>${mine ? "Replace what's here" : 'Restore it'}<//>${mine && html`<${Btn} kind="line" cls="full" onClick=${add}>Only add what's missing<//>`}</div>`}>
    ${err && html`<p class="cue" role="alert">${err}</p>`}
    ${!b && !err && html`<${Busy} text="Reading the file" />`}${busy && html`<${Busy} text="Restoring. Keep the app open" />`}
    ${b && html`<div class="cue"><b>${b.at ? `Backup from ${when(b.at)}` : 'Backup'}</b><p style="font-weight:460;margin-top:2px">${B.holdsText(b.holds)}</p></div>
      ${!b.whole && html`<p class="cue" role="alert">The end of this file is missing, so some photos may not be in it. The log itself is complete.</p>`}
      ${mine && now && html`<p class="gap"><b>On this phone now:</b> ${B.holdsText(now)}</p><p class="small soft gap">Replacing puts everything back to how it was in the backup, settings included. What you have now stays on the phone as a safety copy, so you can undo it.</p>`}`}<//>`;
}

// ---------- Safety copies ----------
export function Copies() {
  const [list, set] = useState(null), load = () => B.copies().then(set); useEffect(() => { load(); }, []);
  const back = async c => { if (!await nav.ask({ title: 'Go back to this copy?', body: `Your log will be as it was on ${when(c.at)}: ${B.holdsText(c.holds)}. What you have now is kept as another copy.`, ok: 'Go back to it' })) return; try { await B.goBack(c.id); nav.toast(`Back to ${fmtFull(c.at)}.`); } catch (e) { nav.toast(e.message); } load(); };
  return html`<div class="screen"><${Top} title="" /><h1 class="title">Safety copies</h1><div class="pad"><p class="soft">The app keeps up to five copies of your log on this phone: one every week, one before every update and one before you restore something. They help when something goes wrong in the app. They don't help when the phone is lost, so save a backup as well.</p></div>
    <${Sec} title="On this phone">${!list ? html`<${Busy} text="Looking" />` : list.length ? html`<ul>${list.map(c => html`<li key=${c.id}><${Row} onClick=${() => back(c)} left=${html`<${Icon} n="archive" />`} title=${when(c.at)} sub=${`${B.WHY[c.why] || 'Copy'}, ${sizeText(c.bytes)}. ${B.holdsText(c.holds)}`} chevron /></li>`)}</ul>` : html`<p class="empty">None yet. The first one is made on its own within a week.</p>`}
      <div style="display:grid;gap:4px;margin-top:16px;justify-items:start"><button type="button" class="link" onClick=${async () => { await B.keepCopy('undo').catch(() => nav.toast('Not enough space for a copy.')); load(); }}>Make a copy now</button>${list?.length > 0 && html`<button type="button" class="link" onClick=${async () => { if (await nav.ask({ title: 'Delete all safety copies?', body: 'Your log itself stays as it is.', ok: 'Delete the copies', bad: true })) { await B.dropCopies(); load(); } }}>Delete all copies</button>`}</div><//></div>`;
}

// ---------- In Settings ----------
export function YourData({ children }) {
  const s = S.settings(), last = B.lastBackup(), [space, setSpace] = useState(0), [copies, setCopies] = useState([]), [safe, setSafe] = useState(true);
  useEffect(() => { usedSpace().then(setSpace); B.copies().then(setCopies); if (!window.GYMTRACKER?.preview) keepSafe().then(setSafe); }, []);
  return html`<${Sec} title="Your data" id="your-data"><p class="soft small" style="margin-bottom:12px">${S.isPersistent() ? `Everything is stored on this ${android ? 'phone' : 'device'} and nowhere else${space > 1e5 && !android ? `. The app and your log take up ${sizeText(space)}` : ''}.${android ? ' The app keeps your log twice, in case Android clears one of the two.' : ''}${safe ? '' : ' If the phone runs out of space, the browser could clear it, so keep a backup.'}` : "This browser isn't letting the app store data, so it will be lost when you close the page. Save a backup before you leave."} ${last ? `Last backup: ${ago(last, true)}.` : 'No backup yet.'}</p>
    <div class="btns"><${Btn} kind="line" icon="download" onClick=${() => nav.sheet('backup')}>Save a backup<//><${RestoreButton} /></div>
    <div style="margin-top:10px"><${Toggle} on=${s.remindBackup} onChange=${v => S.setSetting({ remindBackup: v })} title="Remind me to save a backup" sub="On the Today page, when the last one is a month old." />
      <${Row} onClick=${() => nav.go('exchange')} title="Export and import" sub="To share, to move to another phone, or to bring in data from another app" chevron />
      <${Row} onClick=${() => nav.go('copies')} title="Safety copies" sub=${copies.length ? `${copies.length} on this phone, the last one from ${ago(copies[0].at, true)}` : 'Kept on this phone by the app itself'} chevron /></div>
    ${children}<//>`;
}
export async function deleteEverything() {
  if (!await nav.ask({ title: 'Delete everything?', body: 'All workouts, exercises, programs, meals, foods, recipes, weigh-ins and photos on this device will be gone for good, and the safety copies too. Your settings stay. If you may want any of it back, save a backup first.', ok: 'Delete everything', bad: true })) return;
  await S.wipe(); await B.dropCopies(); nav.toast('Everything deleted.');
}

// ---------- On every screen, while your last changes are not saved ----------
export function Unsaved() {
  const t = S.saveTrouble(); if (!t) return null;
  return html`<div class="unsaved" role="alert"><span class="grow"><b>Your last changes aren't saved yet.</b> ${t.full ? 'This device is out of space. Free some up, then try again.' : 'Keep the app open and try again.'}</span><button type="button" onClick=${async () => nav.toast(await S.trySaving() ? 'Saved.' : 'Still not saved.')}>Try again</button></div>`;
}
export function BackupNote() {
  if (!B.due()) return null;
  const last = B.lastBackup();
  return html`<div class="note"><span class="grow">${last ? `Your last backup is from ${fmtFull(last)}.` : "You don't have a backup yet. Your log is only on this phone."}</span><button type="button" class="link" onClick=${() => nav.sheet('backup')}>Save one</button><button type="button" class="link" onClick=${B.later}>Later</button></div>`;
}
