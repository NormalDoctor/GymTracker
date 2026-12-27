import { open } from './lib.mjs';
const { p, errs, close } = await open({ now: '2026-12-26T12:00:00' });
const words = process.argv.slice(2);
const r = await p.evaluate(async words => { const S = await import('/js/store.js'), F = await import('/js/lib/food.js'); const list = [...S.foods().values()]; const out = [`foods ${list.length}`]; for (const w of words) out.push(w + ' -> ' + F.search(list, w).slice(0, 7).map(f => `${f.name}${f.brand ? ' [' + f.brand + ']' : ''}`).join(' | ')); return out; }, words);
console.log(r.join('\n')); console.log(errs.join('\n') || 'no page errors'); await close();
