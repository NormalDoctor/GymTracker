// The colours of the plates: choosing gold in the app, the header and the bar behind the clock, and the widget with metal plates.
import { APP, js, key, note, ok, press, run, screenText, seen, sh, shot, start, tap, wait } from './phone.mjs';
const next = c => { const d = new Date(), p = x => String(x).padStart(2, '0'); return `(() => { const d = new Date(), p = x => String(x).padStart(2, '0'); GymTrackerPhone.widget(JSON.stringify({ date: d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()), kcal: [1882, 3160], p: [133, 150], c: [195, 400], f: [54, 100], next: [{ date: d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()), name: '${c} day', color: '${c}' }] })); })()`; };
run(async () => {
  await start(); await seen('Food today'); await tap('Train'); await tap('New'); await wait(1200);
  if (!await js(`!!document.querySelector('.dots')`)) { await js(`[...document.querySelectorAll('button')].find(b => /New workout|^New$/.test(b.innerText.trim()))?.click()`); await wait(1000); }
  ok(await js(`document.querySelectorAll('.dots button').length`) === 14, 'fourteen colours'); shot('choose');
  for (const c of ['Gold', 'Silver', 'Iron', 'Purple']) { await js(`document.querySelector('.dots [aria-label=${c}]').click()`); await wait(300); ok(await js(`document.querySelector('.dots [aria-checked=true]').getAttribute('aria-label')`) === c, c); }
  await js(`document.querySelector('.dots [aria-label=Gold]').click()`); await wait(300); await js(`(() => { const i = document.querySelector('#w-name'); i.value = 'Golden day'; i.dispatchEvent(new Event('input', { bubbles: true })); })()`); await wait(400); shot('named'); await js(`[...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Done').click()`); await wait(900);
  if (!await js(`!!document.querySelector('.field[data-c=gold]')`)) { await js(`[...document.querySelectorAll('.row')].find(b => /Golden day/.test(b.innerText))?.click()`); await wait(900); }
  ok(await js(`!!document.querySelector('.field[data-c=gold]')`), 'a golden header'); shot('gold');
  await js('history.back()'); await wait(600); await tap('Today'); await tap('Settings'); await tap('Home screen widget');
  for (const k of ['2 × 2', '2 × 3', '4 × 2']) { await tap(k); await wait(2000); try { await press(/add to home screen|^add$|add automatically/i, 6000); ok(true, `Android adds the widget ${k}`); } catch (e) { ok(false, `Android adds the widget ${k}`, screenText().slice(0, 200)); } await wait(1500); }
  key('HOME'); await wait(2500); for (const c of ['gold', 'silver', 'iron', 'white', 'red']) { await js(next(c)); await wait(1800); shot(`home-${c}`); }
  sh('cmd uimode night yes'); await wait(2500); await js(next('gold')); await wait(1500); shot('home-dark-gold'); await js(next('iron')); await wait(1500); shot('home-dark-iron'); sh('cmd uimode night no');
});
