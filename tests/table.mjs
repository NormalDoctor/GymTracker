// Scanning a nutrition table in the real app, with the real reader: from a picture, with a played-back camera, what goes into the form, what is marked, and
// that nothing is saved on its own. The packs are drawn here, so there are no photos of real ones in the repository. What the reader makes of the words
// and numbers is in label.mjs.
import fs from 'fs'; import * as where from '../tools/where.mjs'; import { kit } from './kit.mjs'; import { AH, CHIPS, paint } from './tablekit.mjs';
const PL = [['Wartość odżywcza', 'w 100 ml'], ['Wartość energetyczna', '193 kJ / 46 kcal'], ['Tłuszcz', '1,5 g'], ['w tym kwasy nasycone', '1,0 g'], ['Węglowodany', '4,8 g'], ['w tym cukry', '4,8 g'], ['Białko', '3,3 g'], ['Sól', '0,10 g']];
const ONLY = [['Nutrition', 'per 30 g'], ['Energy', '655 kJ / 157 kcal'], ['Fat', '9,0 g'], ['of which saturates', '0,7 g'], ['Carbohydrate', '17 g'], ['of which sugars', '0,9 g'], ['Protein', '1,8 g'], ['Salt', '0,36 g']];
const BEER = [['Wartość odżywcza', 'w 100 ml'], ['Wartość energetyczna', '180 kJ / 43 kcal'], ['Tłuszcz', '0 g'], ['w tym kwasy nasycone', '0 g'], ['Węglowodany', '3,5 g'], ['w tym cukry', '0,2 g'], ['Białko', '0,4 g'], ['Sól', '0,01 g']];
const draw = (p, rows, o = {}) => p.evaluate(paint, [rows, o]).then(t => Buffer.from(t, 'base64'));
let pass = 0, fail = 0; const errs = [], ok = (is, what) => { if (is) pass++; else { fail++; console.log('FAIL', what); } };
const film = where.out + '/table-cam.mjpeg', form = async p => p.locator('.nfs.label').first().locator('input').evaluateAll(l => Object.fromEntries(l.map(x => [x.id.slice(2), x.value]))), is = (v, want) => Object.entries(want).every(([k, x]) => String(v[k] ?? '') === String(x));
const MILK = { kcal: 46, f: 1.5, sat: 1, c: 4.8, sug: 4.8, fib: '', p: 3.3, salt: 0.1 };

// ---------- From a picture ----------
{ const t = await kit('table', {}), { p, btn, wait, sheet, shot } = t; const pack = { chips: await draw(p, AH), milk: await draw(p, PL, { bag: '#bcd7ea', turn: -2 }), only: await draw(p, ONLY), side: await draw(p, AH, { turn: 91 }), beer: await draw(p, BEER), none: await draw(p, [['Ingrediënten: tarwebloem, water,'], ['zout, suiker, gist.'], ['Koel en droog bewaren.']]) };
  fs.mkdirSync(where.out + '/shots/table', { recursive: true }); fs.writeFileSync(film, Buffer.concat(Array(12).fill(pack.chips))); for (const k of ['side', 'none', 'beer']) fs.writeFileSync(film.replace('.mjpeg', `-${k}.mjpeg`), Buffer.concat(Array(12).fill(pack[k]))); fs.writeFileSync(where.out + '/shots/table/pack.jpg', pack.chips);
  const scan = async (b, again) => { await btn(again ? 'Scan again' : 'Scan the table').click(); await wait(500); await p.locator('#table-photo').setInputFiles({ name: 'pack.jpg', mimeType: 'image/jpeg', buffer: b }); }, closed = () => p.waitForFunction(() => !document.querySelector('.sheet'), null, { timeout: 60000 }).then(() => wait(400)), note = () => p.locator('#table-said').innerText();
  try {
    const out = []; p.on('request', r => { if (!r.url().startsWith(new URL(p.url()).origin) && !/^(blob|data):/.test(r.url())) out.push(r.url()); });
    await t.tab('Food'); await t.go('food-edit'); await p.locator('#food-name').fill('Chips uit de test'); await shot('1-form'); ok(await btn('Scan the table').count() === 1, 'the form has the button');
    await btn('Scan the table').click(); await wait(900); ok(/Take a photo of the table/.test(await sheet().innerText()) && await sheet().locator('.cam').count() === 0, 'without a camera: a photo'); await shot('2-no-camera'); await p.keyboard.press('Escape'); await wait(500); ok(await p.locator('.sheet').count() === 0, 'and it can be left');
    await scan(pack.none); await p.waitForSelector('.sheet [role=alert]', { timeout: 60000 }); ok(/No nutrition table found/.test(await sheet().innerText()), 'a picture without a table says so'); await shot('3-none'); await p.locator('#table-photo').setInputFiles({ name: 'x.jpg', mimeType: 'image/jpeg', buffer: Buffer.from('no picture') }); await wait(900); ok(/couldn't be read/.test(await sheet().innerText()), 'so does a broken one');
    await p.locator('#table-photo').setInputFiles({ name: 'pack.jpg', mimeType: 'image/jpeg', buffer: pack.chips }); await closed(); let v = await form(p); ok(is(v, CHIPS), 'all eight values of the pack: ' + JSON.stringify(v)); ok(await p.locator('.nf.doubt').count() === 0 && /fit together/.test(await note()), 'nothing to check: ' + await note()); await shot('4-filled'); ok(await p.locator('#food-name').inputValue() === 'Chips uit de test', 'the name stays');
    await p.getByRole('button', { name: 'Undo' }).click(); await wait(300); ok(is(await form(p), { kcal: '', f: '', p: '' }) && await btn('Scan the table').count() === 1, 'Undo takes them out again');
    // By hand first, then a scan, then another pack: only what was scanned is replaced
    await p.locator('#v-fib').fill('9'); await scan(pack.milk); await closed(); v = await form(p); ok(is(v, { ...MILK, fib: 9 }), 'a drink. What the pack doesn\'t say stays as you typed it: ' + JSON.stringify(v)); ok(await p.getByRole('radio', { name: '100 ml' }).getAttribute('aria-checked').catch(() => null) === 'true' || await p.locator('[aria-pressed=true],[aria-checked=true]', { hasText: '100 ml' }).count() > 0, 'and it counts per 100 ml'); ok(/Not found: fibre/.test(await note()), 'says what is missing: ' + await note());
    await scan(pack.chips, true); await closed(); v = await form(p); ok(is(v, CHIPS), 'scanned again: the new pack replaces the old one: ' + JSON.stringify(v));
    await scan(pack.side, true); await closed(); v = await form(p); ok(is(v, CHIPS), 'a table that runs along the pack: ' + JSON.stringify(v));
    // Only a portion on the pack: filled in, but marked
    await scan(pack.only, true); await closed(); ok(await p.locator('.nf.doubt').count() >= 7 && /not for a portion/.test(await note()), 'only a portion on the pack: everything is to be checked. ' + await note()); await shot('5-portion'); await p.locator('#v-kcal').fill('523'); await wait(200); ok(await p.locator('.nf.doubt', { has: p.locator('#v-kcal') }).count() === 0, 'a value you correct loses its mark');
    ok(await t.run(({ S }) => ![...S.foods().values()].some(f => f.name === 'Chips uit de test')), 'nothing is saved by scanning'); await scan(pack.chips, true); await closed(); await btn('Save').first().click(); await wait(600); const f = await t.run(({ S }) => [...S.foods().values()].find(f => f.name === 'Chips uit de test')?.n); ok(f && f.kcal === 523 && f.p === 6.1 && f.salt === 1.2, 'Save keeps them: ' + JSON.stringify(f));
    ok(!out.length, 'nothing left the device: ' + out.slice(0, 3));
  } catch (e) { ok(false, 'came to its end: ' + e.stack.slice(0, 500)); }
  errs.push(...t.errs.filter(e => !/could not be read/.test(e))); await t.close(); }

// ---------- With the camera ----------
const filmed = f => ({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-video-capture=${f}`], ctxOpts: { permissions: ['camera'] } });
{ const t = await kit('table', filmed(film)), { p, btn, wait, shot } = t; try {
    await t.tab('Food'); await t.go('food-edit'); await btn('Scan the table').click(); await p.waitForSelector('.reads .on', { timeout: 30000 }); await shot('6-reading'); ok(/523 kcal/.test(await p.locator('.reads').innerText()), 'the values appear while it reads'); await p.waitForFunction(() => !document.querySelector('.sheet'), null, { timeout: 60000 }); await wait(400); ok(is(await form(p), CHIPS), 'the camera alone: all eight, and it closes by itself ' + JSON.stringify(await form(p))); await shot('7-filled');
    await btn('Scan again').click(); await wait(300); await p.keyboard.press('Escape'); await wait(1500); ok(await p.locator('.sheet').count() === 0 && is(await form(p), CHIPS), 'closed while it starts: nothing happens afterwards');
  } catch (e) { ok(false, 'came to its end: ' + e.stack.slice(0, 500)); }
  errs.push(...t.errs); await t.close(); }
{ const t = await kit('table', filmed(film.replace('.mjpeg', '-side.mjpeg'))), { p, btn, wait } = t; try {
    await t.tab('Food'); await t.go('food-edit'); await btn('Scan the table').click(); await p.waitForFunction(() => !document.querySelector('.sheet'), null, { timeout: 60000 }); await wait(400); ok(is(await form(p), CHIPS), 'the camera also reads a table that lies on its side: ' + JSON.stringify(await form(p)));
  } catch (e) { ok(false, 'came to its end: ' + e.stack.slice(0, 500)); }
  errs.push(...t.errs); await t.close(); }

{ const t = await kit('table', filmed(film.replace('.mjpeg', '-none.mjpeg'))), { p, btn, wait, sheet, shot } = t; try {
    await t.tab('Food'); await t.go('food-edit'); await btn('Scan the table').click(); await p.getByText('Fit the whole table into the frame').waitFor({ timeout: 15000 }); await p.getByText('Nothing yet. Go closer, or use the light').waitFor({ timeout: 15000 }); await shot('8-nothing'); ok(await btn('Use these').isDisabled(), 'no table in sight: says what helps, and there is nothing to take over');
  } catch (e) { ok(false, 'came to its end: ' + e.stack.slice(0, 500)); }
  errs.push(...t.errs); await t.close(); }

{ const t = await kit('table', filmed(film.replace('.mjpeg', '-beer.mjpeg'))), { p, btn, wait, shot } = t; try {
    await t.tab('Food'); await t.go('food-edit'); await btn('Scan the table').click(); await p.waitForFunction(() => !document.querySelector('.sheet'), null, { timeout: 90000 }); await wait(400); const v = await form(p), said = await p.locator('#table-said').innerText(); ok(is(v, { kcal: 43, f: 0, c: 3.5, sug: 0.2, p: 0.4 }) && await p.locator('.nf.doubt').count() >= 6, 'a beer, whose calories never fit: it still comes to an end, and everything is to be checked. ' + JSON.stringify(v)); ok(/alcohol/.test(said), said); await shot('9-beer');
  } catch (e) { ok(false, 'came to its end: ' + e.stack.slice(0, 500)); }
  errs.push(...t.errs); await t.close(); }

// ---------- A phone with many cores: two readers at the same time ----------
{ const t = await kit('table', filmed(film)), { p, btn, wait } = t; try {
    await p.addInitScript(() => { for (const [k, v] of [['hardwareConcurrency', 8], ['deviceMemory', 8]]) Object.defineProperty(navigator, k, { get: () => v }); }); await p.reload(); await wait(1500); await t.tab('Food'); await t.go('food-edit'); await btn('Scan the table').click(); await p.waitForSelector('.reads .on', { timeout: 40000 }); ok(p.workers().length === 2, 'two readers at work: ' + p.workers().length); await p.waitForFunction(() => !document.querySelector('.sheet'), null, { timeout: 60000 }); await wait(400); ok(is(await form(p), CHIPS), 'and they come to the same numbers: ' + JSON.stringify(await form(p)));
    await btn('Scan again').click(); await wait(500); await p.locator('#table-photo').setInputFiles(where.out + '/shots/table/pack.jpg'); await p.waitForFunction(() => !document.querySelector('.sheet'), null, { timeout: 60000 }); await wait(400); ok(is(await form(p), CHIPS) && p.workers().length === 2, 'a photo is read by both as well');
  } catch (e) { ok(false, 'came to its end: ' + e.stack.slice(0, 500)); }
  errs.push(...t.errs); await t.close(); }
console.log(`${pass} passed ${fail} failed`); console.log(errs.length ? errs.slice(0, 6).join('\n') : 'no page errors'); process.exit(fail || errs.length ? 1 : 0);
