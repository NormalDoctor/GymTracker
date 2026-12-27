import { open } from './lib.mjs';
const dark = process.argv[2] === 'dark', w = +(process.argv[3] || 390), only = process.argv[4];
const o = await open({ w, h: 844, dpr: 1.5, dark }); const { p, errs } = o; let n = 0; const out = [];
const shot = async (name, full) => { await p.waitForTimeout(420); const path = `/tmp/g/${String(++n).padStart(2, '0')}-${name}.png`; await p.screenshot({ path, fullPage: !!full }); out.push(path); };
const tap = async (sel, i = 0) => { await p.locator(sel).nth(i).click({ timeout: 4000 }); await p.waitForTimeout(260); };
import fs from 'fs'; fs.rmSync('/tmp/g', { recursive: true, force: true }); fs.mkdirSync('/tmp/g');
try {
  await p.waitForTimeout(700); await tap('nav.tabs button', 2);
  await tap('.addrow button', 0); await shot('add'); await p.fill('.sheet #search', 'twar'); await shot('add-search'); await tap('.sheet .ok.plus', 0); await tap('.sheet .ok.plus', 1); await shot('add-done');
  await tap('.sheet .rowx .row', 0); await shot('amount'); await p.keyboard.press('Escape'); await p.waitForTimeout(300); await p.keyboard.press('Escape'); await p.waitForTimeout(400);
  await tap('.entry', 0); await shot('edit-entry'); await p.keyboard.press('Escape'); await p.waitForTimeout(400);
  await p.locator('.barbtn').click(); await shot('nutrients'); await shot('nutrients-full', true);
  await p.locator('.nrow.big', { hasText: 'Magnesium' }).click(); await shot('magnesium'); await shot('magnesium-full', true); await p.goBack(); await p.waitForTimeout(300); await p.goBack(); await p.waitForTimeout(300);
  await tap('.words button', 1); await shot('plan'); await tap('.btns .btn', 0); await shot('shopping'); await p.locator('.btn', { hasText: 'Collect from' }).click(); await shot('fill'); await p.keyboard.press('Escape'); await p.waitForTimeout(300); await p.goBack(); await p.waitForTimeout(300);
  await tap('.words button', 2); await p.locator('.row', { hasText: 'Lean bigos' }).click(); await shot('recipe'); await shot('recipe-full', true); await p.locator('.btn', { hasText: 'Plan it' }).click(); await shot('plan-item'); await p.keyboard.press('Escape'); await p.waitForTimeout(300); await p.locator('.rhead .ib[aria-label=Edit]').click(); await shot('recipe-edit'); await shot('recipe-edit-full', true); await p.goBack(); await p.waitForTimeout(300); await p.goBack(); await p.waitForTimeout(300);
  await tap('.words button', 3); await p.fill('#search', 'losos'); await shot('foods-search'); await p.locator('.row', { hasText: 'Salmon, raw' }).click(); await shot('food'); await shot('food-full', true); await p.locator('.top .ib[aria-label=Edit]').click(); await shot('food-edit'); await shot('food-edit-full', true); await p.goBack(); await p.waitForTimeout(300); await p.goBack(); await p.waitForTimeout(300);
  await tap('.words button', 0); await p.locator('.goalbtn').click(); await shot('targets'); await shot('targets-full', true); await p.goBack(); await p.waitForTimeout(300);
  await tap('.addrow button', 1); await p.locator('.sheet .btn', { hasText: 'Just calories' }).click(); await shot('quick'); await p.keyboard.press('Escape'); await p.waitForTimeout(300); await p.locator('.sheet .btn', { hasText: 'New food' }).click(); await shot('new-food');
} catch (e) { console.log('STOP', e.message.split('\n')[0]); await shot('stop'); }
console.log(errs.slice(0, 8).join('\n') || 'no errors'); console.log(out.join(' ')); await o.close();
