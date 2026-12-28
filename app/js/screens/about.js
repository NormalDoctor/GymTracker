// The app itself: putting it on the home screen, working offline, updates, and the way into the guide.
import { html, useEffect, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as G from '../lib/gyms.js';
import * as U from '../update.js';
import * as I from '../install.js';
import { android } from '../phone.js';
import * as nav from '../nav.js';
import { DATE, NAME } from '../version.js';
import { Btn, Icon, Row, Sec, Sheet } from '../ui.js';
import { fmtFull, fromYmd } from '../lib/util.js';
import { Busy, RestoreButton, sizeText } from './data.js';

const preview = !!window.GYMTRACKER?.preview, ANDROID = 'https://github.com/NormalDoctor/GymTracker#installing-the-android-app';

// ---------- Installing ----------
const STEPS = {
  ios: ['Open this page in Safari.', 'Tap the button with three dots next to the address, then Share. On older iPhones the Share button is right at the bottom.', 'Scroll down and tap “Add to Home Screen”.', 'Leave “Open as Web App” on, and tap Add.', 'Open GymTracker from your home screen once while you are still online. From then on it needs no connection.'],
  android: ['Open this page in Chrome.', 'Tap the three dots at the top right.', 'Tap “Add to home screen”, then “Install”.', 'From now on, open GymTracker from your home screen. It needs no connection.'],
  other: ['Open this page in the browser of your phone.', 'Use the browser menu: “Add to home screen” or “Install app”.', 'From now on, open GymTracker from your home screen.'],
};
export function InstallSheet() {
  S.useData(); const on = I.phone();
  return html`<${Sheet} title="Put it on your home screen" foot=${I.canAsk() && html`<${Btn} cls="full" icon="phone" onClick=${async () => { if (await I.ask()) nav.back(() => nav.toast('Installed. Open it from your home screen.')); }}>Install GymTracker<//>`}>
    <p>Then GymTracker opens like any other app, full screen and without a connection.</p>
    ${I.inApp() && html`<p class="cue">You're in the small browser of another app. Open this page in ${on === 'ios' ? 'Safari' : 'Chrome'} first.</p>`}
    ${!I.canAsk() && html`<ol class="how gap">${STEPS[on].map(t => html`<li key=${t}><span>${t}</span></li>`)}</ol>`}
    ${on === 'ios' && html`<p class="cue">On an iPhone the installed app keeps a log of its own, which starts empty. So install it before you enter anything. If you already have, save a backup here and restore it there.</p>`}<//>`;
}
const canInstall = () => !preview && !android && !I.installed() && (I.phone() !== 'other' || I.canAsk()) && !S.getKV('noInstall');
// The first thing to see in an empty app: how it works, and the way back to your log on a new phone.
export function Welcome() {
  if (preview || S.hasOwnData() || canInstall() || S.getKV('noWelcome')) return null;
  return html`<div class="note" style="flex-wrap:wrap;gap:4px 18px"><span style="flex:1 0 100%"><b>Welcome to GymTracker.</b> New here? The guide explains everything. ${android ? 'Used the web version so far? Save a backup there and restore it here.' : 'Coming from another phone? Bring your log along.'}</span><button type="button" class="link" onClick=${() => nav.go('guide')}>Open the guide</button><${RestoreButton} plain cls="link">Restore a backup<//><button type="button" class="link" onClick=${() => S.setKV('noWelcome', true)}>Hide</button></div>`;
}
export function InstallNote() {
  if (!canInstall()) return null;
  return html`<div class="note"><span class="grow">Put GymTracker on your home screen, so it opens like an app.</span><button type="button" class="link" onClick=${() => nav.sheet('install')}>How</button><button type="button" class="link" onClick=${() => S.setKV('noInstall', true)}>Hide</button></div>`;
}

// While the app is being stored for the first time, or if that didn't work.
export function OfflineNote() {
  const [, draw] = useState(0); useEffect(() => U.watch(() => draw(n => n + 1)), []);
  const [state, part] = U.offlineState(); if (!['busy', 'failed'].includes(state)) return null;
  return html`<div class="note" role="status">${state === 'busy' ? html`<span class="grow">Storing GymTracker on your phone, so it works without a connection: <b class="num">${Math.round(part * 100)}%</b></span>` : html`<span class="grow">GymTracker isn't stored on your phone yet. Go online for a moment.</span><button type="button" class="link" onClick=${() => U.store()}>Try again</button>`}</div>`;
}

// ---------- Updating ----------
export function UpdateSheet() {
  const [s, set] = useState({ at: 'look' });
  const look = () => { set({ at: 'look' }); U.check().then(l => set(l ? { at: 'new', list: l } : { at: 'same' }), e => set({ at: 'error', text: e.message })); };
  useEffect(look, []);
  const go = async () => { const { list } = s; set({ at: 'load', part: 0 }); try { await U.update(list, p => set({ at: 'load', part: p })); } catch (e) { set({ at: 'error', text: e.message }); } };
  return html`<${Sheet} title="Updates" foot=${s.at === 'new' ? html`<${Btn} cls="full" icon="download" onClick=${go}>Update now<//>` : s.at === 'error' ? html`<${Btn} cls="full" kind="line" icon="refresh" onClick=${look}>Try again<//>` : null}>
    ${s.at === 'look' && html`<${Busy} text="Looking for a new version" />`}
    ${s.at === 'same' && html`<p class="cue" role="status">You have the newest version, ${NAME}.</p>`}
    ${s.at === 'error' && html`<p class="cue" role="alert">${s.text}</p>`}
    ${s.at === 'new' && html`<div class="cue" role="status"><b>Version ${s.list.name || s.list.version} is ready</b><p style="font-weight:460;margin-top:2px">${s.list.date ? `From ${fmtFull(fromYmd(s.list.date))}, ` : ''}${sizeText(s.list.size)} to download</p></div>${s.list.news?.length > 0 && html`<h3 class="gap2" style="font-size:17px">What's new</h3><ul class="bullets">${s.list.news.map(t => html`<li key=${t}>${t}</li>`)}</ul>`}`}
    ${s.at === 'load' && html`<${Busy} text="Downloading. The app restarts when it's done" part=${s.part} />`}
    <p class="small soft gap">Your log stays exactly as it is, and a safety copy is made first. This is the only time GymTracker goes online, and only because you asked. It downloads the app's files and sends nothing about you.</p><//>`;
}

// ---------- In Settings ----------
export function TheApp() {
  const [, draw] = useState(0); useEffect(() => U.watch(() => draw(n => n + 1)), []);
  const [state, part] = U.offlineState();
  if (android) return html`<${Sec} title="The app"><p class="soft small" style="margin-bottom:4px">Version ${NAME}, ${fmtFull(fromYmd(DATE))}, for Android. It has no permission to use the internet, so nothing can leave the phone unless you send it.</p>
    <a class="row" href=${ANDROID} target="_blank" rel="noopener"><${Icon} n="refresh" /><span class="grow"><b>Look for a newer version</b><span class="s">Opens the download page in your browser. Install the new file over this one and your log stays</span></span><${Icon} n="external" /></a><//>`;
  return html`<${Sec} title="The app"><p class="soft small" style="margin-bottom:4px">Version ${NAME}, ${fmtFull(fromYmd(DATE))}. ${preview ? 'This is the preview in Claude. The app for your phone looks the same, and works without a connection.' : { ready: 'Stored on this device. It works without a connection.', busy: `Being stored for offline use: ${Math.round(part * 100)}%.`, failed: 'Not stored for offline use yet. Open the app once more while you are online.', no: '' }[state]}</p>
    ${!preview && !I.installed() && html`<${Row} onClick=${() => nav.sheet('install')} left=${html`<${Icon} n="phone" />`} title="Put it on your home screen" sub="So it opens like an app" chevron />`}
    ${!preview && html`<${Row} onClick=${() => nav.sheet('update')} left=${html`<${Icon} n="refresh" />`} title="Check for updates" sub="Goes online only when you tap here. Your log stays as it is" chevron />`}
    ${!preview && /Android/.test(navigator.userAgent) && html`<a class="row" href=${ANDROID} target="_blank" rel="noopener"><${Icon} n="download" /><span class="grow"><b>There is an Android app too</b><span class="s">It rings with the phone locked. Opens its page in your browser</span></span><${Icon} n="external" /></a>`}<//>`;
}
// Puts every setting back to how it was at the start. Your log, plans, foods and targets are not settings, so they stay.
export async function restoreDefaults() {
  if (!await nav.ask({ title: 'Restore the default settings?', body: 'Units, look, optional features, meal sections, rest times, plates and everything else on this page go back to how they were at the start. One-rep max estimates are on for the three big lifts again. Your log, workouts, recipes and daily targets stay.', ok: 'Restore defaults' })) return;
  const was = S.getKV('settings'), gyms = S.getKV('gyms'), marks = S.rows('exercises').filter(e => e.orm != null).map(e => [e.id, e.orm]), set = on => marks.forEach(([id, v]) => S.patch('exercises', id, { orm: on ? undefined : v }));
  S.setKV('settings', null); set(true); window.scrollTo(0, 0);
  if (gyms && G.gyms().length === 1) G.editGym(G.gym().id, { bar: S.DEFAULTS.bar, plates: [...S.DEFAULTS.plates] });
  nav.toast('Settings are back to the defaults.', ['Undo', () => { S.setKV('settings', was); S.setKV('gyms', gyms); set(false); }]);
}
export const Help = () => html`<${Sec} title="Help"><${Row} onClick=${() => nav.go('setup')} left=${html`<${Icon} n="check" />`} title="Choose features again" sub="The same page as on the first start" chevron />
  <${Row} onClick=${() => nav.go('guide')} left=${html`<${Icon} n="book" />`} title="How GymTracker works" sub="A guide to every screen and every optional feature" chevron />
  <div class="gap2"><${Btn} kind="line" cls="full" icon="reset" onClick=${restoreDefaults}>Restore default settings<//></div><//>`;
