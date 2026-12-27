import { open } from './lib.mjs';
const { p, errs, close } = await open({ now: '2026-12-26T12:00:00' }), wait = (ms = 500) => p.waitForTimeout(ms), btn = n => p.getByRole('button', { name: n, exact: true }), pic = (n, full) => p.screenshot({ path: `/home/claude/shots/l14-${n}.png`, fullPage: !!full });
await btn('Progress').click(); await wait(); await p.getByRole('tab', { name: 'Weight', exact: true }).click(); await wait(); await pic('weight');
await btn('Today').click(); await wait(); await btn('Settings').click(); await wait(); await p.getByRole('switch', { name: /^Weight as a barbell/ }).click(); await wait(200); await p.evaluate(() => window.scrollTo(0, 1e6)); await wait(300); await pic('settings-end');
await p.getByRole('button', { name: /^How GymTracker works/ }).click(); await wait(); await p.locator('.toc').getByRole('button', { name: 'Weekly plan' }).click(); await wait(); await pic('guide-week'); await p.goBack(); await wait(); await p.goBack(); await wait();
await btn('Progress').click(); await wait(); await p.getByRole('tab', { name: 'Weight', exact: true }).click(); await wait(); await pic('weight-bar');
console.log(errs.join('\n') || 'no page errors'); await close();
