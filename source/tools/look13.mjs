import { open } from './lib.mjs';
for (const dark of [false, true]) { const { p, errs, close } = await open({ now: '2026-12-26T12:00:00', dark }); await p.waitForTimeout(500); await p.screenshot({ path: `/home/claude/shots/first-${dark ? 'dark' : 'light'}.png` }); console.log(errs.join('\n') || 'no page errors'); await close(); }
