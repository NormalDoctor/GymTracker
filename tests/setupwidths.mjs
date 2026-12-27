// The setup on narrow and wide phones and on a computer, in the browser and in the (pretend) Android app.
import * as where from '../tools/where.mjs';
import { open } from './lib.mjs'; import { FAKE } from './fakephone.mjs'; import { checker } from './widthcheck.mjs'; let all = 0;
for (const w of [320, 360, 412, 1280]) for (const phone of w > 900 ? [false] : [false, true]) {
  const s = await open({ setup: true, root: where.dist + '/app', w, h: w > 900 ? 820 : 720, dpr: 1, dark: w === 360, ctxOpts: w > 900 ? { isMobile: false, hasTouch: false } : {} }), { p, c, errs } = s, wait = (ms = 500) => p.waitForTimeout(ms);
  if (phone) { await p.evaluate(async () => { for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister(); for (const k of await caches.keys()) await caches.delete(k); localStorage.clear(); indexedDB.deleteDatabase('gryf'); }); await p.goto('about:blank'); await c.addInitScript(FAKE); await p.goto(s.url); }
  await p.getByRole('button', { name: 'Use defaults' }).waitFor(); await wait(3200); const check = checker(p, w); errs.length = 0; await check(`setup${phone ? ' on Android' : ''}`); await p.screenshot({ path: `${where.out}/shots/sw-${w}${phone ? '-a' : ''}.png` }); await p.evaluate(() => scrollTo(0, 1e6)); await wait(300); await p.screenshot({ path: `${where.out}/shots/sw-${w}${phone ? '-a' : ''}-end.png` }); all += check.count(); if (errs.length) console.log(w, errs.join('\n')); await s.close();
}
console.log(all ? all + ' to look at' : 'nothing cut off, nothing too small');
