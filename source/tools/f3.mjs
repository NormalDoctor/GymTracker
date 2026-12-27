// Pictures of the Today tab, light or dark: node f3.mjs [dark] [width]
import { open } from './lib.mjs';
const dark = process.argv[2] === 'dark', w = +(process.argv[3] || 390);
const o = await open({ w, h: 844, dpr: 1.5, dark }); const { p, errs } = o;
await p.waitForTimeout(700); await p.screenshot({ path: '/tmp/f3-top.png' }); await p.screenshot({ path: '/tmp/f3-full.png', fullPage: true });
console.log(errs.slice(0, 8).join('\n') || 'no errors'); await o.close();
