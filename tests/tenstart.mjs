// Where the time goes when the app starts with ten years of data.
import * as where from '../tools/where.mjs';
import { open } from './lib.mjs'; import { tenYears } from './tendata.mjs';
const rate = +process.argv[2] || 4, { p, c, close } = await open({ root: process.argv[3] || where.app }), cdp = await c.newCDPSession(p);
console.log(JSON.stringify(await p.evaluate(`(${tenYears.toString()})()`)));
await cdp.send('Emulation.setCPUThrottlingRate', { rate });
const r = await p.evaluate(async () => {
  const D = await import('/js/db.js'), out = {}; await D.open();
  for (const n of D.STORES) { const t = performance.now(), l = await D.getAll(n); out[n] = [l.length, Math.round(performance.now() - t)]; }
  // The same, but reading raw text kept in one record per year
  const all = await D.getAll('meals'), by = {}; for (const m of all) (by[m.date.slice(0, 7)] ||= []).push(m); const chunks = Object.values(by).map(l => JSON.stringify(l)); let t = performance.now(); let n = 0; for (const x of chunks) n += JSON.parse(x).length; out.parseMealsText = [n, Math.round(performance.now() - t), Math.round(chunks.reduce((a, x) => a + x.length, 0) / 1e3) + ' kB'];
  t = performance.now(); structuredClone(all); out.structuredCloneMeals = Math.round(performance.now() - t);
  const cols = all.map(m => [m.id, m.date, m.meal, m.f || 0, m.r || 0, m.q, m.u, m.g, m.at]); t = performance.now(); structuredClone(cols); out.cloneAsArrays = Math.round(performance.now() - t);
  return { out, sample: all[1000] };
});
console.log(JSON.stringify(r));
await p.evaluate(() => 0); const { default: fs } = await import('fs');
await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 500 }); await cdp.send('Profiler.start'); const t0 = Date.now(); await p.reload({ waitUntil: 'commit' }); await p.locator('.eatcard').waitFor(); console.log('start', Date.now() - t0); const { profile } = await cdp.send('Profiler.stop');
const self = {}, byId = Object.fromEntries(profile.nodes.map(n => [n.id, n])), dt = profile.timeDeltas; profile.samples.forEach((s, i) => { const n = byId[s].callFrame, k = `${n.functionName || '(anon)'} ${n.url.split('/').pop()}:${n.lineNumber + 1}`; self[k] = (self[k] || 0) + dt[i]; });
console.log(Object.entries(self).sort((a, b) => b[1] - a[1]).slice(0, 22).map(([k, v]) => `${(v / 1000).toFixed(0).padStart(6)} ms  ${k}`).join('\n'));
const marks = await p.evaluate(() => performance.getEntriesByType('resource').map(r => [r.name.split('/').slice(-2).join('/'), Math.round(r.startTime), Math.round(r.responseEnd)])); console.log('files', marks.length, 'last script at', Math.max(...marks.filter(m => /js$/.test(m[0])).map(m => m[2])));
await close();
