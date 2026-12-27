import { chromium } from './lib.mjs';
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 412, height: 900 }, deviceScaleFactor: 2 });
await p.goto('file:///home/claude/shots/plates/look.html'); await p.waitForTimeout(400); await p.screenshot({ path: '/home/claude/shots/plates/look.png', fullPage: true }); await b.close();
