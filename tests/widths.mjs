// The training screens at four widths, light and dark: nothing cut off, nothing too small. Usage: widths.mjs [width]
import * as where from '../tools/where.mjs'; import { open } from './lib.mjs'; import { checker } from './widthcheck.mjs'; let all = 0;
for (const w of process.argv[2] ? [+process.argv[2]] : [320, 360, 412, 1280]) {
  const { p, errs, close } = await open({ w, h: w > 900 ? 820 : 760, dpr: 1, dark: w === 360, ctxOpts: w > 900 ? { isMobile: false, hasTouch: false } : {} }), check = checker(p, w), wait = (ms = 350) => p.waitForTimeout(ms), pic = n => p.screenshot({ path: `${where.out}/shots/w${w}-${n}.png` });
  const tab = async t => { await p.locator('nav.tabs button', { hasText: t }).click(); await wait(); }, btn = n => p.getByRole('button', { name: n, exact: true }), back = async () => { await btn('Back').click(); await wait(); }, part = async n => { await p.getByRole('tab', { name: n }).click(); await wait(); };
  try {
    await check('today'); await pic('today'); await tab('Train'); await check('workouts'); await p.getByRole('button', { name: /^Upper body A/ }).first().click(); await check('workout');
    await btn('Edit').click(); await check('editor'); await p.locator('.edit-ex .go').first().click(); await check('editor open'); await pic('editor'); await p.getByRole('button', { name: 'Options for Barbell bench press' }).click(); await wait(); await p.getByRole('button', { name: /Edit each set/ }).click(); await wait(500); await check('set details'); await btn('Close').click(); await wait(); await back(); await back();
    await part('Plan'); await check('plan'); await pic('plan'); await p.getByRole('button', { name: /Upper Lower/ }).first().click(); await check('program'); await pic('program'); await back();
    await part('Exercises'); await check('exercises'); await p.locator('#search').fill('bulg'); await wait(); await p.getByRole('button', { name: /Barbell Bulgarian/ }).click(); await check('exercise'); await back(); await p.locator('#search').fill('back squat'); await wait(); await p.locator('.row', { hasText: 'Back squat' }).filter({ hasNotText: 'Create' }).first().click(); await wait(); await p.getByRole('tab', { name: /History/ }).click(); await check('exercise, history');
    await tab('Progress'); await check('progress'); await pic('progress'); await btn('History').click(); await check('history');
    await tab('Today'); await btn('Settings').click(); await check('settings'); await back(); await btn('Start workout').click(); await check('log'); await p.locator('.ok').first().click(); await check('rest'); await p.locator('.cell').nth(2).click(); await check('keypad'); await p.keyboard.type('102.5'); await check('keypad, typed'); await pic('log');
  } catch (e) { console.log('STOPPED', w, e.message.split('\n').slice(0, 3).join(' ')); await pic('stop'); }
  all += check.count(); if (errs.length) console.log(w, errs.join('\n')); await close();
}
console.log(all ? all + ' things to look at' : 'nothing cut off, nothing too small');
