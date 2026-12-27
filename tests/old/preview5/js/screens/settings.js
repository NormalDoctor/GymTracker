// Settings, backup and sample data.
import { html, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as T from '../lib/train.js';
import * as nav from '../nav.js';
import { saveFile, saveProblem } from '../actions.js';
import { Btn, Chip, Icon, Ink, Row, Sec, Seg, Sheet, Stepper, Toggle, Top } from '../ui.js';
import { mealsText } from '../lib/meals.js';
import { targets } from '../lib/food.js';
import { SnackSwitch } from './meals.js';
import { big, fmtTime, plural, trim, ymd } from '../lib/util.js';
import { restOver, unlockSound } from '../lib/alerts.js';
import { addFoodSample, addSample } from '../data/sample.js';

const ormSub = () => { const on = [...S.exercises().values()].filter(T.ormOn).map(e => e.name); return `The most you could lift once. ${on.length ? `Shown for ${on.length > 4 ? `${on.slice(0, 3).join(', ')} and ${on.length - 3} more` : on.join(', ')}.` : ''} Switch it on or off for any exercise on its History page.`; };
export function Settings() {
  S.useData();
  const s = S.settings(), set = S.setSetting, feat = (k, v) => set({ features: { ...s.features, [k]: v } }), F = (k, title, sub) => html`<${Toggle} on=${s.features[k]} onChange=${v => feat(k, v)} title=${title} sub=${sub} />`, hidden = S.hiddenPresets();
  return html`<div class="screen"><${Top} title="" /><h1 class="title">Settings</h1>
    <${Sec} title="Optional features"><p class="soft small" style="margin-bottom:4px">Switch off what you don't use. Nothing you logged is lost.</p>
      ${F('suggestions', 'Weight suggestions', 'Proposes your next weight and reps from your last sessions, and says why.')}${F('programs', 'Multi-week programs', 'Workouts on a calendar, with lighter weeks.')}${F('supersets', 'Supersets and circuits', 'Join exercises and log them back to back.')}${F('musclemap', 'Muscle map', 'Weekly sets per muscle on a body diagram.')}${F('plates', 'Plate calculator', 'Shows which plates go on each side of the bar.')}${F('orm', 'One-rep max estimates', ormSub())}${F('rpe', 'Effort rating (RPE)', 'Rate how hard a set was, from 6 to 10.')}${F('planner', 'Meal planner and shopping list', 'Plan meals for the days ahead and collect what you need to buy.')}${F('water', 'Water', 'Count glasses under your meals.')}${F('weight', 'Weight tracker', 'Your trend, weekly averages and pace, under Progress.')}<//>
    <${Sec} title="Ready-made items"><p class="soft small" style="margin-bottom:4px">Switch these off to see only what you created. Ready-made items you changed count as yours, and favourites stay.</p>
      ${[['workouts', 'Show ready-made workouts'], ['programs', 'Show ready-made programs'], ['exercises', 'Show ready-made exercises'], ['recipes', 'Show ready-made recipes'], ['foods', 'Show ready-made foods']].map(([k, t]) => html`<${Toggle} key=${k} on=${s.ready[k]} onChange=${v => S.setReady(k, v)} title=${t} />`)}<//>
    <${Sec} title="Logging">
      <div class="f" style="margin-top:8px"><span>Previous values come from</span><${Seg} label="Previous values" value=${s.prev} onChange=${v => set({ prev: v })} options=${[['plan', 'Same workout'], ['any', 'Any workout']]} /><small>With “Same workout” you see what you did the last time you ran this plan. You can switch for each exercise while you train.</small></div>
      <div class="f side"><span>Usual rest</span><${Stepper} label="Usual rest" value=${s.rest} min=${0} max=${600} step=${15} time onChange=${v => set({ rest: v })} /></div>
      <div class="f side"><span>Workouts a week, your goal</span><${Stepper} label="Weekly goal" value=${s.goal} min=${1} max=${7} onChange=${v => set({ goal: v })} /></div>
      <div style="margin-top:10px"><${Toggle} on=${s.autoRest} onChange=${v => set({ autoRest: v })} title="Start the rest timer after each set" /><${Toggle} on=${s.sound} onChange=${v => { set({ sound: v }); if (v) { unlockSound(); setTimeout(restOver, 60); } }} title="Sound when rest is over" /><${Toggle} on=${s.vibrate} onChange=${v => { set({ vibrate: v }); if (v) navigator.vibrate?.(120); }} title="Vibrate when rest is over" /><${Toggle} on=${s.awake} onChange=${v => set({ awake: v })} title="Keep the screen on while training" /></div><//>
    <${Sec} title="Food"><${Row} onClick=${() => nav.sheet('meal-setup')} title="Your meals" sub=${mealsText()} chevron /><${SnackSwitch} /><${Row} onClick=${() => nav.go('targets')} title="Daily targets" sub=${targets().set ? `${big(targets().kcal)} kcal, ${targets().p} g protein` : 'Not set yet'} chevron />${s.features.water && html`<div class="f side"><span>Size of a glass</span><${Stepper} label="Size of a glass" value=${s.glass} min=${50} max=${1000} step=${50} unit="ml" onChange=${v => set({ glass: v })} /></div>`}<//>
    <${Sec} title="Units and equipment">
      <div class="f" style="margin-top:8px"><span>Weights in</span><${Seg} label="Unit" value=${s.unit} onChange=${v => set({ unit: v })} options=${[['kg', 'Kilograms'], ['lb', 'Pounds']]} /></div>
      <div class="f side"><span>Empty barbell</span><${Stepper} label="Empty barbell" value=${s.bar} min=${5} max=${30} step=${2.5} unit="kg" onChange=${v => set({ bar: v })} /></div>
      <div class="f"><span>Plates in your gym (kg)</span><div class="chips wrap" style="margin:0;padding:0">${[25, 20, 15, 10, 5, 2.5, 2, 1.25, 1, 0.5].map(p => html`<${Chip} key=${p} on=${s.plates.includes(p)} onClick=${() => set({ plates: s.plates.includes(p) ? s.plates.filter(x => x !== p) : [...s.plates, p] })}>${trim(p)}<//>`)}</div></div><//>
    <${Sec} title="Look and language">
      <div class="f" style="margin-top:8px"><span>Appearance</span><${Seg} label="Appearance" value=${s.theme} onChange=${v => set({ theme: v })} options=${[['system', 'Automatic'], ['light', 'Light'], ['dark', 'Dark']]} /></div>
      <div style="margin-top:8px"><${Toggle} on=${s.showPl} onChange=${v => set({ showPl: v })} title="Show Polish names" sub="Under the English name of exercises, foods and recipes. Search always understands both, with or without accents." /></div><//>
    <${Sec} title="Your data"><p class="soft small" style="margin-bottom:12px">${S.isPersistent() ? 'Everything is stored on this device only. Save a backup now and then, and before you change phones.' : "This browser isn't letting the app store data, so it will be lost when you close the page. Save a backup before you leave."}</p>
      <div class="btns"><${Btn} kind="line" icon="download" onClick=${async () => { try { await saveFile(`gryf-backup-${ymd()}.json`, await S.backup()); } catch (e) { nav.toast(saveProblem(e)); } }}>Save backup<//><label class="btn line" style="cursor:pointer"><${Icon} n="upload" s=${22} /><span>Restore</span><input type="file" id="restore" accept=".json,application/json" class="sr" onChange=${async e => { const f = e.target.files[0]; e.target.value = ''; if (!f || !await nav.ask({ title: 'Replace everything on this device?', body: `The app will go back to what is in “${f.name}”. What you have here now will be gone.`, ok: 'Replace', bad: true })) return; try { await S.restoreBackup(await f.text()); nav.toast('Backup restored.'); } catch (err) { nav.toast(err.message.includes('backup') ? err.message : "This file can't be read as a backup."); } }} /></label></div>
      <div style="display:grid;gap:4px;margin-top:16px;justify-items:start">${S.hasSample() ? html`<button type="button" class="link" onClick=${() => nav.sheet('sample')}>Remove the sample data</button>` : html`<button type="button" class="link" onClick=${async () => { await addSample(); await addFoodSample(); nav.toast('Sample data added.'); }}>Add sample workouts and meals to look around</button>`}
        ${hidden.length > 0 && html`<button type="button" class="link" onClick=${() => { hidden.forEach(([n, id]) => S.restore(n, id)); nav.toast('Ready-made items are back.'); }}>Bring back ${plural(hidden.length, 'hidden ready-made item')}</button>`}
        <button type="button" class="link" onClick=${async () => { if (await nav.ask({ title: 'Delete everything?', body: 'All workouts, exercises, programs, meals, foods, recipes and photos on this device will be gone for good. Your settings stay.', ok: 'Delete everything', bad: true })) { await S.wipe(); nav.toast('Everything deleted.'); } }}>Delete everything</button></div><//>
    <${Sec} title="Credits"><p class="soft small">Exercise drawings by Everkinetic (CC BY-SA 4.0, resized). Body diagram by Hicham Elabbassi (MIT). Icons by Lucide (ISC). Typeface: Archivo by Omnibus-Type (OFL). Food values: Anses, Ciqual French food composition table 2025 (Etalab open licence), and the food composition tables of the US Department of Agriculture. Brand products and their barcodes: Open Food Facts and its contributors (Open Database License). Barcode reader: ZXing-C++ (Apache 2.0) through zxing-wasm by Ze-Zheng Wu (MIT). Reference intakes: European Food Safety Authority. This app gives general information about training and food, not medical advice.</p><//></div>`;
}

export function SampleSheet() {
  return html`<${Sheet} title="Start with an empty log?"><p>This removes the sample workouts, meals, weigh-ins, targets and the running program. Anything you logged yourself stays, and so do the ready-made workouts, exercises, recipes and foods.</p><div class="btns gap2"><${Btn} onClick=${() => nav.back(async () => { await S.clearSample(); nav.toast('Sample data removed.'); })}>Remove sample data<//><${Btn} kind="line" onClick=${() => nav.back()}>Keep it<//></div><//>`;
}

export { Ink, useState };
