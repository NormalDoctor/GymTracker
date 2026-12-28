// The Android app's own features: their switches in Settings, the reminders, the automatic backup, and the sizes of the widget.
import { html, useEffect, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as A from '../android.js';
import * as nav from '../nav.js';
import * as phone from '../phone.js';
import { Btn, Icon, Row, Sec, Seg, Sheet, Toggle, Top } from '../ui.js';
import { DOW, DOW_LONG, ago } from '../lib/util.js';
import * as X from '../lib/supps.js';

const { info } = phone;
export const clock = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`, minutes = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
// Notifications are your decision. The first time Android asks, later it opens its own settings.
const allow = async () => { if (!info.notify) await phone.askNotify(); S.changed(); return info.notify; };

// ---------- Phones by Xiaomi ----------
const SWITCHES = [['start', 'Background autostart', 'For the reminders, also after a restart'], ['battery', 'Battery saver', 'Choose “No restrictions”, or the phone may end GymTracker during a rest'], ['lock', 'Show on Lock screen', 'For training without unlocking. It is under “Other permissions”'], ['notes', 'Lock screen notifications', 'For the countdown']];
export function MakerSheet() {
  const [on, set] = useState(() => phone.holds());
  useEffect(() => { S.setKV('makerSeen', true); const look = () => !document.hidden && set(phone.holds()); document.addEventListener('visibilitychange', look); return () => document.removeEventListener('visibilitychange', look); }, []);
  return html`<${Sheet} title="Xiaomi, Redmi and POCO" foot=${html`<${Btn} cls="full" onClick=${() => nav.back()}>Done<//>`}><p>These phones hold new apps back until you allow it. Four switches, and GymTracker may ring, remind you and open on the lock screen. Each line takes you to one of them.</p>
    <ul style="margin-top:8px">${SWITCHES.map(([k, title, sub]) => html`<li key=${k}><${Row} onClick=${() => phone.openMaker(k)} title=${title} sub=${on[k] === 1 ? 'Allowed' : sub} right=${on[k] === 1 && html`<${Icon} n="check" />`} chevron=${on[k] !== 1} /></li>`)}</ul>
    <p class="small soft gap">All of them are also in the phone's settings, on the page about GymTracker. The names can differ a little.</p><//>`;
}
// Something was switched on that needs one of them: show the page, unless you have seen it and nothing is known to be missing.
export const mayNeed = k => { if (phone.xiaomi && (phone.holds()[k] === 0 || !S.getKV('makerSeen'))) nav.sheet('maker'); };
// On Today, once there is something to ring or remind for
export function MakerNote() {
  if (!phone.xiaomi || S.getKV('makerSeen') || !S.sessions().length) return null;
  return html`<div class="note"><span class="grow">Your phone holds new apps back. Allow a few things, and GymTracker can ring and remind you.</span><button type="button" class="link" onClick=${() => nav.sheet('maker')}>Show me</button><button type="button" class="link" onClick=${() => S.setKV('makerSeen', true)}>Hide</button></div>`;
}

// ---------- In Settings ----------
const remindText = r => { const l = [r.train.on && 'Training', r.weigh.on && 'weigh-in', r.food.on && 'food log', r.supps.on && 'supplements'].filter(Boolean); return l.length ? l.join(', ').replace(/^./, c => c.toUpperCase()) : 'Off'; };
const every = d => (d === 1 ? 'Every day' : d === 7 ? 'Every week' : 'Every month');
export function Extras() {
  const s = S.settings(), set = S.setSetting, b = A.autoState(), [n, setN] = useState(0), noise = s.sound || s.vibrate;
  useEffect(() => { const look = () => { setN(phone.widgets()); S.changed(); }; look(); const v = () => !document.hidden && look(); document.addEventListener('visibilitychange', v); return () => document.removeEventListener('visibilitychange', v); }, []);
  const sound = async () => { const r = await phone.askSound(); if (r.error) nav.toast(r.error); S.changed(); };
  return html`<${Sec} title="Android extras" id="android" right=${html`<button type="button" class="link small" onClick=${() => nav.go('guide', { at: 'android' })}>Explained</button>`}><p class="soft small" style="margin-bottom:4px">What only the Android app can do.</p>
    ${phone.xiaomi && html`<${Row} onClick=${() => nav.sheet('maker')} left=${html`<${Icon} n="info" />`} title="Switches on Xiaomi phones" sub="So that GymTracker may ring, remind you and open on the lock screen" chevron />`}
    <${Toggle} on=${s.alarm} onChange=${v => { set({ alarm: v }); if (v) allow(); }} title="Rest alarm" sub="Rings when the rest is over, even with the phone locked or another app open. The countdown is on the lock screen." />
    ${s.alarm && !info.notify && html`<${Row} onClick=${allow} left=${html`<${Icon} n="info" />`} title="Allow notifications" sub="Without them it still rings, but you don't see the countdown" chevron />`}
    ${s.alarm && noise && html`<${Toggle} on=${s.alarmLong} onChange=${v => set({ alarmLong: v })} title="Ring until I stop it" sub="For up to a minute. Otherwise it rings once." />`}
    ${s.sound && html`<${Row} onClick=${sound} title="Ringtone" sub=${info.sound || 'GymTracker signal'} chevron />`}
    ${s.sound && info.sound && html`<button type="button" class="link small" style="margin:2px 0 8px" onClick=${() => { phone.dropSound(); S.changed(); }}>Use the GymTracker signal again</button>`}
    <${Toggle} on=${s.overLock} onChange=${v => { set({ overLock: v }); if (v) mayNeed('lock'); }} title="Train without unlocking" sub="During a workout GymTracker opens on top of the lock screen. Whoever holds the phone can use it then." />
    <${Row} onClick=${() => nav.sheet('auto-backup')} title="Automatic backup" sub=${!info.folder ? 'Off' : b.error ? `Not working: ${b.error}` : `${every(s.autoBackup.every)}, into ${info.folder}${b.at ? `. Last one: ${ago(b.at, true)}` : ''}`} chevron />
    <${Row} onClick=${() => nav.go('reminders')} title="Reminders" sub=${remindText(s.remind)} chevron />
    <${Row} onClick=${() => nav.sheet('widget')} title="Home screen widget" sub=${n ? (n === 1 ? 'One on your home screen' : `${n} on your home screen`) : 'Calories, protein and your next workout, in five sizes'} chevron /><//>`;
}

// ---------- Reminders ----------
const Days = ({ value, onChange, label }) => html`<div class="wdays" role="group" aria-label=${label}>${DOW.map((d, i) => html`<button type="button" key=${i} aria-label=${DOW_LONG[i]} aria-pressed=${value.includes(i)} onClick=${() => { const v = value.includes(i) ? value.filter(x => x !== i) : [...value, i].sort(); if (v.length) onChange(v); }}>${d[0]}</button>`)}</div>`;
// One reminder as it is set, a change to it, and switching it on with whatever the phone has to allow first. own: the time is your choice.
export const remindOf = id => S.settings().remind[id];
const setRemind = (id, p) => S.setSetting({ remind: { ...S.settings().remind, [id]: { ...remindOf(id), ...p } } });
const turnOn = async id => { setRemind(id, { on: true }); await allow(); mayNeed('start'); };
// Asked once, with your first supplement
export async function offerReminder() {
  if (!phone.android || remindOf('supps').on || S.getKV('suppAsked')) return;
  S.setKV('suppAsked', true);
  if (await nav.ask({ title: `Remind you at ${clock(remindOf('supps').at)}?`, body: 'Only if something in your stack is still open by then. You can change the time in Settings, under Reminders.', ok: 'Remind me', cancel: 'No' })) turnOn('supps');
}
function One({ id, title, sub, extra }) {
  const r = remindOf(id), set = p => setRemind(id, p), plan = id === 'train' && A.hasPlan();
  return html`<div class="remind" id=${`remind-${id}`}><${Toggle} on=${r.on} onChange=${v => (v ? turnOn(id) : set({ on: false }))} title=${title} sub=${sub} />${r.on && html`
    <label class="f side" style="margin-top:4px"><span>Time</span><input type="time" id=${`at-${id}`} value=${clock(r.at)} onInput=${e => e.target.value && set({ at: minutes(e.target.value), own: true })} /></label>
    ${plan && html`<div class="f"><span>Days</span><${Seg} label="Days" value=${r.plan ? 'plan' : 'own'} onChange=${v => set({ plan: v === 'plan' })} options=${[['plan', 'From my plan'], ['own', 'I choose']]} /></div>`}
    ${!(plan && r.plan) && html`<div class="f"><span>${plan ? '' : 'Days'}</span><${Days} label=${`Days for ${title}`} value=${r.days} onChange=${d => set({ days: d })} /></div>`}<p class="small soft" style="margin:8px 0 14px">${extra}</p>`}</div>`;
}
export function Reminders({ at }) {
  S.useData(); useEffect(() => { if (at) document.getElementById(`remind-${at}`)?.scrollIntoView({ block: 'center' }); }, []); const any = Object.values(S.settings().remind).some(r => r.on), stack = X.list().filter(s => !X.pauseOn(s)), on = quiet => stack.filter(s => X.quiet(s) === quiet).map(s => s.name);
  return html`<div class="screen"><${Top} title="" /><h1 class="title">Reminders</h1><div class="pad"><p class="soft">They come from the phone itself, without the internet, and also when GymTracker is closed.</p></div>
    ${any && !info.notify && html`<div class="note"><span class="grow">Android doesn't let GymTracker show notifications yet.</span><button type="button" class="link" onClick=${allow}>Allow</button></div>`}
    <${Sec} title="Remind me"><${One} id="train" title="To train" sub="With the name of your next workout." extra="Not on days you have already trained." /><${One} id="weigh" title="To weigh myself" sub="Mornings give the most even numbers." extra="Not on days you have already weighed yourself." /><${One} id="food" title="To log my food" sub="For whatever you haven't entered yet." extra="Not if you logged something in the three hours before." />${S.feature('supps') && html`<${One} id="supps" title="To take supplements" sub=${!stack.length ? 'Add them first, under Food, Stack.' : on(false).join(', ') || 'None of yours. Each one has a switch for it, under Food, Stack.'} extra=${`Only for what isn't ticked off by then. ${on(true).length ? `Left out: ${on(true).join(', ')}. ` : ''}Each supplement has a switch for it, under Food, Stack.`} />`}<//></div>`;
}

// ---------- Automatic backup ----------
export function AutoBackupSheet() {
  S.useData(); const s = S.settings().autoBackup, b = A.autoState(), [busy, setBusy] = useState(false), set = p => S.setSetting({ autoBackup: { ...S.settings().autoBackup, ...p } });
  const run = async () => { setBusy(true); const ok = await A.autoBackup(true); setBusy(false); nav.toast(ok ? 'Backup saved.' : 'That didn\'t work.'); };
  const choose = async () => { const r = await phone.askFolder(); if (r.error) { nav.toast(r.error); return; } if (r.name) await run(); };
  return html`<${Sheet} title="Automatic backup" foot=${info.folder ? html`<${Btn} cls="full" icon="download" disabled=${busy} onClick=${run}>${busy ? 'Saving' : 'Back up now'}<//>` : html`<${Btn} cls="full" onClick=${choose}>Choose a folder<//>`}>
    ${!info.folder ? html`<p>Pick a folder on your phone once, for example a new one called GymTracker in Documents. From then on the app saves a backup there by itself and keeps the newest five.</p><p class="gap">The folder stays when you delete the app or its data, so you can always restore from it.</p><p class="small soft gap">It doesn't help if the phone is lost. For that, copy a backup to a computer or a cloud drive now and then.</p>`
      : html`<div class="cue"><b>${info.folder}</b><p style="font-weight:460;margin-top:2px">${b.error ? `The last try failed: ${b.error}` : b.at ? `Last backup: ${ago(b.at, true)}` : 'No backup in it yet'}</p></div>
      <div class="f"><span>How often</span><${Seg} label="How often" value=${s.every} onChange=${v => set({ every: v })} options=${[[1, 'Every day'], [7, 'Every week'], [30, 'Every month']]} /><small>It is made when you open the app and the last one is old enough.</small></div>
      <div style="margin-top:8px"><${Toggle} on=${s.photos} onChange=${v => set({ photos: v })} title="Include photos" sub="They make up most of the file." /></div>
      <div style="display:grid;gap:4px;margin-top:12px;justify-items:start"><button type="button" class="link" onClick=${choose}>Choose another folder</button><button type="button" class="link" onClick=${() => { phone.dropFolder(); S.setKV('autoBackup', null); S.changed(); nav.toast('Automatic backup is off. The files stay in the folder.'); }}>Switch it off</button></div>`}<//>`;
}
// On Today: the log had to be brought back, or the folder can't be used any more.
export function AutoBackupNote() {
  if (!phone.android) return null;
  if (S.getKV('cameBack')) return html`<div class="note"><span class="grow"><b>Your log is back.</b> Android had cleared the app's storage, so GymTracker took everything from its second copy.</span><button type="button" class="link" onClick=${() => S.setKV('cameBack', null)}>Good</button></div>`;
  if (!info.folder || !A.autoState().error) return null;
  return html`<div class="note"><span class="grow">The automatic backup isn't working. ${A.autoState().error}</span><button type="button" class="link" onClick=${() => nav.sheet('auto-backup')}>Look at it</button></div>`;
}

// ---------- Widget ----------
const KINDS = [['21', 2, 1, 'Calories and protein'], ['22', 2, 2, 'With your next workout'], ['23', 2, 3, 'With buttons to log food and scan'], ['41', 4, 1, 'Calories and protein side by side'], ['42', 4, 2, 'Carbs and fat too, and a start button']];
export function WidgetSheet() {
  const [asked, set] = useState(null), add = k => { set(k); if (!phone.addWidget(k)) nav.toast('Your home screen doesn\'t allow this. Add it by hand, as described below.'); };
  return html`<${Sheet} title="Home screen widget"><p>Pick a size and Android puts it on your home screen. You can stretch it to any other size later: hold it, let go, and pull its edges.</p>
    <ul style="margin-top:8px">${KINDS.map(([k, w, h, text]) => html`<li key=${k}><${Row} onClick=${() => add(k)} disabled=${!info.canAdd} left=${html`<svg class="cells" viewBox="0 0 46 34" width="46" height="34" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => html`<rect key=${i} x=${1 + (i % 4) * 11.5} y=${1 + Math.floor(i / 4) * 11.5} width="9.5" height="9.5" rx="1.5" fill="none" stroke="var(--line)" stroke-width="1.5" />`)}<rect x="1" y="1" width=${w * 11.5 - 2} height=${h * 11.5 - 2} rx="2" fill="var(--ink)" /></svg>`} title=${`${w} × ${h}`} sub=${asked === k ? 'Asked. Android shows what to do next' : text} chevron /></li>`)}</ul>
    <p class="small soft gap">By hand: hold an empty spot on your home screen, tap Widgets, and look for GymTracker.</p><//>`;
}

// ---------- While you train ----------
// The first time a rest runs: whether the countdown may appear on the lock screen.
export function NotifyNote() {
  if (!phone.android || !S.settings().alarm) return null;
  if (info.notify && phone.xiaomi && !S.getKV('makerSeen')) return html`<div class="note" style="margin-bottom:6px"><span class="grow">On your phone this needs a few more switches.</span><button type="button" class="link" onClick=${() => nav.sheet('maker')}>Show me</button><button type="button" class="link" onClick=${() => S.setKV('makerSeen', true)}>Not now</button></div>`;
  if (info.notify || S.getKV('noNotify')) return null;
  return html`<div class="note" style="margin-bottom:6px"><span class="grow">See the rest countdown on the lock screen?</span><button type="button" class="link" onClick=${allow}>Allow</button><button type="button" class="link" onClick=${() => S.setKV('noNotify', true)}>No</button></div>`;
}
