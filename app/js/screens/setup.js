// The setup: what a new person sees first. It asks which of the optional features to use, and "Use defaults" skips it.
import { html, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as nav from '../nav.js';
import * as I from '../install.js';
import * as phone from '../phone.js';
import { Btn, Icon, IconBtn, Row, Sec, Shaft, SidePlate, Toggle } from '../ui.js';
import { ymd } from '../lib/util.js';
import { RestoreButton } from './data.js';
import { mayNeed } from './android.js';

// Every feature that can be switched on and off, here and in Settings: its name in the settings, title, what it does, the colour of its plate,
// and the feature it belongs to, if it makes no sense without that one.
export const FEATURES = [
  ['Training', [['suggestions', 'Weight suggestions', 'Proposes your next weight and reps from your last sessions, and says why.', 'red'], ['reach', 'Record in reach', 'Tells you before a set when a record is close, and what it takes.', 'copper'], ['programs', 'Multi-week programs', 'Training plans with an end and lighter weeks. When this is off, the Plan tab shows only your weekly plan.', 'blue'], ['similar', 'Similar exercises', 'Machine taken? Shows others for the same muscles, the ones you know first.', 'orange'], ['machine', 'Setup', 'Seat 4, rack 12, wide grip: noted for each exercise, and there while you train.', 'sky'], ['recap', 'Monthly recap', 'Your month as a picture, to keep or to send.', 'pink'], ['rpe', 'Effort rating (RPE)', 'Rate how hard a set was, from 6 to 10.', 'red']]],
  ['Food', [['supps', 'Supplements', 'Your stack under Food: creatine, vitamin D and whatever else you take, to tick off.', 'purple'], ['planner', 'Meal planner and shopping list', 'Plan meals for the days ahead and collect what you need to buy.', 'green'], ['prices', 'Food prices', 'What a portion, a day and 100 g of protein cost, from the prices you enter.', 'gold'], ['water', 'Water', 'Count glasses under your meals.', 'steel'], ['share', 'Protein share', 'How much of the calories is protein: for foods, recipes, meals, days and your plan.', 'red']]],
  ['Body weight', [['weight', 'Weight tracker', 'Your trend, weekly averages and pace, under Progress.', 'yellow'], ['bodybar', 'Weight as a barbell', 'Draws your body weight as plates on a bar, under Progress.', 'blue', 'weight']]],
];
const PHONE = [['alarm', 'Rest alarm', 'Rings when the rest is over, even with the phone locked or another app open.', 'blue'], ['overLock', 'Train without unlocking', 'During a workout GymTracker opens on top of the lock screen. Whoever holds the phone can use it then.', 'yellow']];
const LIST = [...FEATURES.flatMap(g => g[1]), ...(phone.android ? PHONE : [])], onPhone = k => k === 'alarm' || k === 'overLock';

// ---------- When it shows ----------
// Only in an app that nobody has used yet: no log, no settings, and the setup never answered. On an iPhone it waits until the app is on the
// home screen, because the installed app starts with a log and settings of its own.
let asking = false;
export const beginSetup = () => { asking = !window.GYMTRACKER?.preview && !S.hasOwnData() && !S.getKV('setup') && !S.getKV('settings'); };
export const needsSetup = () => { if (asking && S.hasOwnData()) asking = false; return asking && !(I.phone() === 'ios' && !I.installed() && !S.getKV('noInstall')); };
const finish = () => { asking = false; S.setKV('setup', ymd()); };

// What is switched on, as plates on a bar. The rest waits as outlines.
function Bar({ on, list }) {
  const n = list.length, w = Math.min(38, 286 / n - 5), x = i => 54 + i * (w + 5), rest = list.filter(l => !on.includes(l));
  return html`<svg class="bar" style="--ink:#fff;--paper:#161616;--mat2:#3a3a3a" viewBox="0 0 360 88" role="img" aria-label=${`${on.length} of ${n} switched on`}><${Shaft} y=${44} sleeveEnd=${354} />
    ${on.map((l, i) => html`<g key=${l[0]} data-c=${l[3]} class=${i === on.length - 1 ? 'slide' : null}><${SidePlate} c=${l[3]} x=${x(i)} y=${4} w=${w} /></g>`)}
    ${rest.map((l, i) => html`<rect key=${l[0]} x=${x(on.length + i)} y="4" width=${w} height="80" rx="6" fill="none" stroke="var(--ink)" stroke-opacity=".5" stroke-width="1.6" stroke-dasharray="4 4" />`)}</svg>`;
}

export function Setup() {
  S.useData();
  const [again] = useState(() => !asking);
  const s = S.settings(), now = k => (onPhone(k) ? s[k] : s.features[k]), first = k => (onPhone(k) ? S.DEFAULTS[k] : S.DEFAULTS.features[k]);
  const [on, set] = useState(() => LIST.filter(l => now(l[0])).map(l => l[0])), has = k => on.includes(k), turn = (k, v) => set(v ? [...on, k] : on.filter(x => x !== k)), shown = LIST.filter(l => !l[4] || has(l[4])); nav.useAsk(again ? [...on].sort() : 0);
  const save = async (pick, asked) => {
    const was = S.getKV('settings'), part = Object.fromEntries(LIST.filter(l => onPhone(l[0])).map(l => [l[0], pick(l[0])])), features = Object.fromEntries(LIST.filter(l => !onPhone(l[0])).map(l => [l[0], pick(l[0])]));
    if (asked || again) S.setSetting({ features: { ...s.features, ...features }, ...part });
    finish();
    if (again) nav.back(() => nav.toast(asked ? 'Saved.' : 'Back to the defaults.', ['Undo', () => S.setKV('settings', was || null)])); else { nav.tab('today'); window.scrollTo(0, 0); }
    if (!asked || !phone.android) return;
    if (part.alarm && !phone.info.notify) await phone.askNotify();
    if (part.overLock) mayNeed('lock');
  };
  const T = ([k, title, sub]) => html`<${Toggle} key=${k} on=${has(k)} onChange=${v => turn(k, v)} title=${title} sub=${sub} />`;
  return html`<div class="screen setup"><div class="field hero on-white-ink" data-c="black">
      <div class="flex">${again ? html`<${IconBtn} n="back" label="Back" onClick=${() => nav.leave()} style="margin:-4px 0 -4px -10px" />` : html`<span class="grow when">Welcome to GymTracker</span>`}</div>
      <h1>What do you want to use?</h1><p class="when" style="margin:10px 0 14px;font-weight:500">You can change all of this later, in Settings.</p>
      <${Bar} on=${on.map(k => shown.find(l => l[0] === k)).filter(Boolean)} list=${shown} /></div>
    ${FEATURES.map(([title, list]) => html`<${Sec} key=${title} title=${title}>${list.filter(l => shown.includes(l)).map(T)}<//>`)}
    ${phone.android && html`<${Sec} title="On this phone">${PHONE.map(T)}<${Row} onClick=${() => nav.sheet('auto-backup')} title="Automatic backup" sub=${phone.info.folder ? `Into ${phone.info.folder}` : 'Off. Choose a folder, and your log is saved there by itself.'} chevron /><p class="small soft gap">Reminders and the home screen widget are in Settings.</p><//>`}
    ${!again && html`<div class="pad" style="margin-top:26px"><p class="soft small">Coming from another phone? A backup brings your log and your settings along.</p><${RestoreButton} plain cls="link">Restore a backup<//></div>`}
    <div class="dock"><div class="btns" style="padding:12px 16px calc(12px + var(--safe))"><${Btn} kind="line" onClick=${() => save(first, false)}>Use defaults<//><${Btn} onClick=${() => save(has, true)}>${again ? 'Save' : 'Start'}<//></div></div></div>`;
}
