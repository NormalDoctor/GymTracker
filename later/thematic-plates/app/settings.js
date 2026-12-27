// Settings, backup and sample data.
import { html } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as T from '../lib/train.js';
import * as nav from '../nav.js';
import { Btn, Chip, Row, Sec, Seg, Sheet, Stepper, Toggle, Top } from '../ui.js';
import { YourData, deleteEverything } from './data.js';
import { Help, TheApp } from './about.js';
import { Extras } from './android.js';
import { android } from '../phone.js';
import { mealsText } from '../lib/meals.js';
import { targets } from '../lib/food.js';
import { SnackSwitch } from './meals.js';
import { GymSettings } from './gyms.js';
import { FEATURES } from './setup.js';
import { big, plural, trim } from '../lib/util.js';
import { restOver, unlockSound } from '../lib/alerts.js';
import { addFoodSample, addSample } from '../data/sample.js';
import * as P from '../lib/prices.js';

export function Settings() {
  S.useData();
  const s = S.settings(), set = S.setSetting, hidden = S.hiddenPresets();
  return html`<div class="screen"><${Top} title="" /><h1 class="title">Settings</h1>
    <${Sec} title="Optional features" right=${html`<button type="button" class="link small" onClick=${() => nav.go('guide', { at: 'optional' })}>Explained</button>`}><p class="soft small" style="margin-bottom:4px">Switch off what you don't use. Nothing you logged is lost.</p>
      ${FEATURES.flatMap(g => g[1]).filter(([, , , , needs]) => !needs || s.features[needs]).map(([k, title, sub]) => html`<${Toggle} key=${k} on=${s.features[k]} onChange=${v => set({ features: { ...s.features, [k]: v } })} title=${title} sub=${sub} />`)}<//>
    ${android && html`<${Extras} />`}
    <${Sec} title="Ready-made items"><p class="soft small" style="margin-bottom:4px">Switch these off to see only what you created. Ready-made items you changed count as yours, and favourites stay.</p>
      ${[['workouts', 'Show ready-made workouts'], s.features.programs && ['programs', 'Show ready-made programs'], ['exercises', 'Show ready-made exercises'], ['recipes', 'Show ready-made recipes'], ['foods', 'Show ready-made foods']].filter(Boolean).map(([k, t]) => html`<${Toggle} key=${k} on=${s.ready[k]} onChange=${v => S.setReady(k, v)} title=${t} />`)}<//>
    <${Sec} title="Logging">
      <div class="f" style="margin-top:8px"><span>Previous values come from</span><${Seg} label="Previous values" value=${s.prev} onChange=${v => set({ prev: v })} options=${[['plan', 'Same workout'], ['any', 'Any workout']]} /><small>With “Same workout” you see what you did the last time you ran this plan. You can switch for each exercise while you train.</small></div>
      <div class="f side"><span>Usual rest</span><${Stepper} label="Usual rest" value=${s.rest} min=${0} max=${600} step=${15} time onChange=${v => set({ rest: v })} /></div>
      <div class="f side"><span>Workouts a week, your goal</span><${Stepper} label="Weekly goal" value=${s.goal} min=${1} max=${7} onChange=${v => set({ goal: v })} /></div><p class="small soft" style="margin:4px 0 0">${T.hasPlan() ? `Your plan has ${plural(T.goal(), 'workout')} this week, and that counts instead.` : 'It counts as long as you have no weekly plan.'}</p>
      <div style="margin-top:10px"><${Toggle} on=${s.autoRest} onChange=${v => set({ autoRest: v })} title="Start the rest timer after each set" /><${Toggle} on=${s.sound} onChange=${v => { set({ sound: v }); if (v) { unlockSound(); setTimeout(restOver, 60); } }} title="Sound when rest is over" /><${Toggle} on=${s.vibrate} onChange=${v => { set({ vibrate: v }); if (v) navigator.vibrate?.(120); }} title="Vibrate when rest is over" /><${Toggle} on=${s.awake} onChange=${v => set({ awake: v })} title="Keep the screen on while training" /></div><//>
    <${Sec} title="Food"><${Row} onClick=${() => nav.sheet('meal-setup')} title="Your meals" sub=${mealsText()} chevron /><${SnackSwitch} /><${Row} onClick=${() => nav.go('targets')} title="Daily targets" sub=${targets().set ? `${big(targets().kcal)} kcal, ${targets().p} g protein` : 'Not set yet'} chevron />${s.features.water && html`<div class="f side"><span>Size of a glass</span><${Stepper} label="Size of a glass" value=${s.glass} min=${50} max=${1000} step=${50} unit="ml" onChange=${v => set({ glass: v })} /></div>`}<//>
    <${Sec} title="Units and equipment">${s.features.prices && html`<${Row} onClick=${() => nav.sheet('currency')} title="Currency" sub=${`${P.currency()}, ${P.sign()}`} chevron />`}
      <div class="f" style="margin-top:8px"><span>Weights in</span><${Seg} label="Unit" value=${s.unit} onChange=${v => set({ unit: v })} options=${[['kg', 'Kilograms'], ['lb', 'Pounds']]} /></div>
      <${GymSettings} single=${html`<div class="f side"><span>Empty barbell</span><${Stepper} label="Empty barbell" value=${s.bar} min=${5} max=${30} step=${2.5} unit="kg" onChange=${v => set({ bar: v })} /></div>
      <div class="f"><span>Plates in your gym (kg)</span><div class="chips wrap" style="margin:0;padding:0">${[25, 20, 15, 10, 5, 2.5, 2, 1.25, 1, 0.5].map(p => html`<${Chip} key=${p} on=${s.plates.includes(p)} onClick=${() => set({ plates: s.plates.includes(p) ? s.plates.filter(x => x !== p) : [...s.plates, p] })}>${trim(p)}<//>`)}</div></div>`} /><//>
    <${Sec} title="Look and language">
      <div class="f" style="margin-top:8px"><span>Appearance</span><${Seg} label="Appearance" value=${s.theme} onChange=${v => set({ theme: v })} options=${[['system', 'Automatic'], ['light', 'Light'], ['dark', 'Dark']]} /></div>
      <div style="margin-top:8px"><${Toggle} on=${s.showPl} onChange=${v => set({ showPl: v })} title="Show Polish names" sub="Under the English name of exercises, foods and recipes. Search always understands both, with or without accents." /><${Toggle} on=${s.motion} onChange=${v => set({ motion: v })} title="Moving plates" sub="Fire, galaxy and the other thematic plates." /></div><//>
    <${YourData}><div style="display:grid;gap:4px;margin-top:16px;justify-items:start">${S.hasSample() ? html`<button type="button" class="link" onClick=${() => nav.sheet('sample')}>Remove the sample data</button>` : html`<button type="button" class="link" onClick=${async () => { await addSample(); await addFoodSample(); nav.toast('Sample data added.'); }}>Add sample workouts and meals to look around</button>`}
        ${hidden.length > 0 && html`<button type="button" class="link" onClick=${() => { hidden.forEach(([n, id]) => S.restore(n, id)); nav.toast('Ready-made items are back.'); }}>Bring back ${plural(hidden.length, 'hidden ready-made item')}</button>`}
        <button type="button" class="link" onClick=${deleteEverything}>Delete everything</button></div><//>
    <${TheApp} />
    <${Help} /></div>`;
}

export function SampleSheet() {
  return html`<${Sheet} title="Start with an empty log?"><p>This removes the sample workouts, meals, weigh-ins, targets and the running program. Anything you logged yourself stays, and so do the ready-made workouts, exercises, recipes and foods.</p><div class="btns gap2"><${Btn} onClick=${() => nav.back(async () => { await S.clearSample(); nav.toast('Sample data removed.'); })}>Remove sample data<//><${Btn} kind="line" onClick=${() => nav.back()}>Keep it<//></div><//>`;
}

