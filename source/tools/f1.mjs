import { open } from './lib.mjs';
const o = await open({ w: 390, h: 844, dpr: 2, dark: process.argv[2] === 'dark' }); const { p, errs } = o;
await p.waitForTimeout(900);
await p.click('nav.tabs button:nth-child(3)'); await p.waitForTimeout(500); await p.screenshot({ path: '/tmp/f1-day.png' });
await p.screenshot({ path: '/tmp/f1-dayfull.png', fullPage: true });
for (const [i, n] of [[2, 'plan'], [3, 'recipes'], [4, 'foods']]) { await p.click(`.words button:nth-child(${i})`); await p.waitForTimeout(400); await p.screenshot({ path: `/tmp/f1-${n}.png` }); }
console.log(errs.slice(0, 8).join('\n') || 'no errors'); await o.close();
