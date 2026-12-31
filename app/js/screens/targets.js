// Daily targets: calories and macros, worked out from your body and your aim or typed in. Or only protein, or none at all.
import { html, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as F from '../lib/food.js';
import * as nav from '../nav.js';
import { Btn, Sec, Seg, Stepper, Toggle, Top } from '../ui.js';
import { EnergyBar, ShareLine } from '../food-ui.js';
import { big, toKg, toUnit, trim } from '../lib/util.js';

const USES = [['all', 'Calories and macros', 'Energy, protein, carbs, fat and fibre.'], ['p', 'Only protein', 'Calories are counted, without a target.'], ['none', 'No targets', 'You just see what you ate.']];
const GUESS = { sex: null, age: 30, height: 175, weight: 75, activity: 1.55, aim: 'keep', pkg: 1.8, fpct: 30 };
export function Targets() {
  S.useData();
  const saved = F.saved(), has = saved?.kcal > 0, [mode, setMode] = useState(has ? (saved.mode || 'typed') : 'calc'), [b, setB] = useState(() => ({ ...GUESS, ...F.body(), ...(S.weights().length ? { weight: Math.round(F.bodyKg() * 10) / 10 } : {}) })), [t, setT] = useState(has ? { kcal: saved.kcal, p: saved.p, c: saved.c, f: saved.f, fib: saved.fib, water: saved.water || 2000 } : { ...F.TARGET0, water: saved?.water || 2000 }), [extra, setExtra] = useState(saved?.extra || 0), [use, setUse] = useState(F.targets().use || 'all'), [p, setP] = useState(() => saved?.p || F.proteinFor() || F.TARGET0.p), kg = F.bodyKg(), up = p => setB(x => ({ ...x, ...p })), unit = S.settings().unit;
  nav.useAsk(use === 'all' ? [use, mode, b, t, extra] : [use, use === 'p' && p, t.water]);
  const r = b.sex ? F.calc(b) : null, now = mode === 'calc' ? r : t, sum = Math.round(4 * t.p + 4 * t.c + 9 * t.f + 2 * t.fib), aim = F.AIMS.find(a => a[0] === b.aim);
  const save = () => {
    if (use !== 'all') { F.saveTargets({ ...(saved || {}), sample: undefined, use, ...(use === 'p' ? { p } : {}), water: t.water }); return nav.back(() => nav.toast(use === 'p' ? 'Target saved.' : 'Targets are off.')); }
    if (mode === 'calc') S.setKV('body', { ...b, sample: undefined });
    F.saveTargets({ ...(saved || {}), sample: undefined, use: undefined, mode, kcal: now.kcal, p: now.p, c: now.c, f: now.f, fib: now.fib, water: mode === 'calc' ? (saved?.water && saved.mode === 'typed' ? saved.water : r.water) : t.water, extra });
    nav.back(() => nav.toast('Targets saved.'));
  };
  const N = (k, label, unit, step, max) => html`<div class="f side"><span>${label}</span><${Stepper} label=${label} value=${t[k]} min=${k === 'kcal' ? F.FLOOR : 0} max=${max} step=${step} unit=${unit} onChange=${v => setT(x => ({ ...x, [k]: v }))} /></div>`;
  const head = html`<${Top} title=""><${Btn} cls="sm" disabled=${use === 'all' && !now} onClick=${save} style="margin-right:8px">Save<//><//><h1 class="title">Daily targets</h1>
    <div class="pad" style="padding-top:8px"><div class="pick" role="radiogroup" aria-label="What to aim for">${USES.map(([k, n, sub]) => html`<button type="button" role="radio" key=${k} aria-checked=${use === k} onClick=${() => setUse(k)}><span class="grow">${n}<small class="soft">${sub}</small></span></button>`)}</div></div>`;
  const water = S.feature('water') && html`<${Sec} title="Water">${N('water', 'A day', 'ml', 250, 8000)}<//>`;
  if (use !== 'all') return html`<div class="screen">${head}
    ${use === 'p' && html`<${Sec} title="Your protein"><div class="f side"><span>A day</span><${Stepper} label="Protein" value=${p} min=${10} max=${500} step=${5} unit="g" onChange=${setP} /></div>
      <p class="small soft gap">${kg ? `That is ${trim(p / kg, 1)} g per kg of your body weight. ` : ''}For lifting, 1.4 to 2.2 g per kg a day covers almost everyone. If you have kidney disease, ask your doctor first.</p><//>`}
    ${water}<div class="pad gap2"><${Btn} cls="full" onClick=${save}>${use === 'p' ? 'Save target' : 'Turn targets off'}<//>
      <p class="small soft gap">${use === 'p' ? 'Carbs and fat have no target either, because they are worked out from the calories.' : 'The app stops asking for targets.'}${has ? ' Your numbers are kept in case you want them back, and past days keep the targets they had.' : ''}</p></div></div>`;
  return html`<div class="screen">${head}
    <div class="pad" style="padding-top:12px"><${Seg} label="How to set them" value=${mode} onChange=${m => { if (m === 'typed' && r && !has) setT({ kcal: r.kcal, p: r.p, c: r.c, f: r.f, fib: r.fib, water: r.water }); setMode(m); }} options=${[['calc', 'Work them out'], ['typed', 'Type them in']]} /></div>
    ${mode === 'calc' ? html`
      <${Sec} title="About you"><div class="f" style="margin-top:8px"><span>Sex</span><${Seg} label="Sex" value=${b.sex} onChange=${v => up({ sex: v })} options=${[['m', 'Male'], ['f', 'Female']]} /><small>The formula and the vitamin goals differ. Pick the one that fits your body best.</small></div>
        <div class="f side"><span>Age</span><${Stepper} label="Age" value=${b.age} min=${18} max=${100} onChange=${v => up({ age: v })} /></div>
        <div class="f side"><span>Height</span><${Stepper} label="Height" value=${b.height} min=${120} max=${230} unit="cm" onChange=${v => up({ height: v })} /></div>
        <div class="f side"><span>Weight</span><${Stepper} label="Weight" value=${toUnit(b.weight, unit)} min=${unit === 'lb' ? 77 : 35} max=${unit === 'lb' ? 660 : 300} step=${0.5} unit=${unit} onChange=${v => up({ weight: toKg(v, unit) })} /></div><p class="small soft gap">The formulas are for adults. Under 18, pregnant or breastfeeding, or with a medical condition or an eating disorder, please get targets from a doctor or dietitian instead.</p><//>
      <${Sec} title="How active you are"><div class="pick" role="radiogroup" aria-label="Activity">${F.ACTIVITY.map(([v, n]) => html`<button type="button" role="radio" key=${v} aria-checked=${b.activity === v} onClick=${() => up({ activity: v })}>${n}</button>`)}</div><//>
      <${Sec} title="What you want"><div class="pick" role="radiogroup" aria-label="Aim">${F.AIMS.map(([v, n, rate]) => html`<button type="button" role="radio" key=${v} aria-checked=${b.aim === v} onClick=${() => up({ aim: v, pkg: rate < 0 ? 2 : 1.8 })}><span class="grow">${n}</span><span class="soft small">${rate ? `${rate > 0 ? '+' : '−'}${trim(Math.abs((rate / 100) * toUnit(b.weight, unit)), 2)} ${unit} a week` : ''}</span></button>`)}</div><//>
      <${Sec} title="Fine-tuning"><div class="f side" style="margin-top:8px"><span>Protein per kg</span><${Stepper} label="Protein per kg" value=${b.pkg} min=${0.8} max=${3} step=${0.1} unit="g" onChange=${v => up({ pkg: v })} /></div><div class="f side"><span>Share of fat</span><${Stepper} label="Share of fat" value=${b.fpct} min=${20} max=${45} step=${5} unit="%" onChange=${v => up({ fpct: v })} /></div><//>`
    : html`<${Sec} title="Your numbers">${N('kcal', 'Energy', 'kcal', 50, 8000)}${N('p', 'Protein', 'g', 5, 500)}${N('c', 'Carbs', 'g', 5, 1200)}${N('f', 'Fat', 'g', 5, 400)}${N('fib', 'Fibre', 'g', 1, 100)}
        <p class="small soft gap">${Math.abs(sum - t.kcal) > 60 ? html`The macros add up to ${big(sum)} kcal, not ${big(t.kcal)}. <button type="button" class="link small" onClick=${() => setT(x => ({ ...x, c: Math.max(0, Math.round((x.kcal - 4 * x.p - 9 * x.f - 2 * x.fib) / 4)) }))}>Fit the carbs</button>` : `The macros add up to ${big(sum)} kcal.`}</p><p class="small soft gap">${t.kcal <= F.FLOOR ? `${big(F.FLOOR)} kcal is the lowest this app goes. Eating less than that needs a doctor or dietitian at your side.` : ''}</p>
        ${S.feature('water') && N('water', 'Water', 'ml', 250, 8000)}<//>`}
    ${now ? html`<${Sec} title="Your day">${mode === 'calc' && html`<p style="margin-bottom:10px">You burn about <b>${big(r.burn)} kcal</b> a day${aim[2] ? `, and ${aim[1].toLowerCase()} means ${aim[2] < 0 ? 'eating a little less' : 'a little more'} than that` : ''}.${r.floored ? ` That would fall below what your body needs at rest, so the target stops at ${big(r.kcal)} kcal.` : ''}</p>`}
      <${EnergyBar} n=${{ kcal: now.kcal, p: now.p, c: now.c, f: now.f, fib: now.fib }} target=${now.kcal} />
      <dl class="facts" style="margin-top:4px">${[['Energy', big(now.kcal), 'kcal'], ['Protein', now.p, 'g'], ['Carbs', now.c, 'g'], ['Fat', now.f, 'g'], ['Fibre', now.fib, 'g']].map(([a, v, u]) => html`<div key=${a}><dt>${a}</dt><dd>${v}<small style="display:inline"> ${u}</small></dd></div>`)}</dl><${ShareLine} n=${now} />
      <div style="margin-top:10px"><${Toggle} on=${extra > 0} onChange=${v => setExtra(v ? 50 : 0)} title="More carbs on training days" sub="Added on days when you log a workout." />${extra > 0 && html`<div class="f side" style="margin-top:8px"><span>Extra carbs</span><${Stepper} label="Extra carbs" value=${extra} min=${5} max=${300} step=${5} unit="g" onChange=${setExtra} /></div>`}</div>
      <div class="gap2"><${Btn} cls="full" onClick=${save}>Save targets<//></div>
      <p class="small soft gap">${mode === 'calc' ? `Resting needs by the Mifflin-St Jeor formula (${big(r.rest)} kcal), times activity.${r.ref !== Math.round(b.weight) ? ` Protein and fat are based on ${r.ref} kg, a reference weight for your height.` : ''} It can be off by a few hundred kcal, so watch your weight for two or three weeks and adjust.` : ''}</p><//>`
    : html`<div class="pad gap2"><p class="soft">Choose your sex to see the result.</p></div>`}</div>`;
}
