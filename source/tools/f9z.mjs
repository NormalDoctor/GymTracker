import { chromium } from './lib.mjs';
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 412, height: 900 }, deviceScaleFactor: 3.5 });
await p.goto('file:///home/claude/shots/plates/look.html'); await p.waitForTimeout(300); await p.screenshot({ path: '/home/claude/shots/plates/zoom.png', clip: { x: 0, y: 14, width: 412, height: 320 } }); await b.close();
