// Big pictures of single scenes, to judge the details. Usage: bigs.mjs out.png size theme,theme t,t,t [side]
import { chromium } from './lib.mjs'; import fs from 'fs';
const [out, size, themes, times, kind] = process.argv.slice(2), src = fs.readFileSync('/home/claude/gryf/js/lib/scenes.js', 'utf8').replace(/export const rounded/, 'const rounded').replace(/export const FACES/, 'window.FACES').replace(/, SIDES = /, '; window.SIDES = ');
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1500, height: 1000 } }); p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => m.type() === 'error' && console.log(m.text()));
await p.setContent('<body style="margin:0;background:#fff"><canvas id="c"></canvas></body>'); await p.addScriptTag({ content: src });
const r = await p.evaluate(([S, ids, ts, side]) => {
  const c = document.getElementById('c'), h = side ? S * 80 / 44 : S, W = ts.length * (S + 8), H = ids.length * (h + 8); c.width = W; c.height = H; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
  ids.forEach((id, i) => ts.forEach((t, k) => { g.save(); g.translate(k * (S + 8) + 4, i * (h + 8) + 4); g.scale(S / 44, S / 44); g.save(); g.beginPath(); if (side) g.roundRect(1, 1, 42, 78, 5.5); else g.arc(22, 22, 20.4, 0, 7); g.clip(); (side ? SIDES : FACES)[id](g, t); g.restore(); g.lineWidth = 2; g.strokeStyle = '#000'; g.beginPath(); if (side) g.roundRect(1, 1, 42, 78, 5.5); else g.arc(22, 22, 20.4, 0, 7); g.stroke(); if (!side) { g.fillStyle = '#fff'; g.lineWidth = 1.8; g.beginPath(); g.arc(22, 22, 6.4, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#000'; g.beginPath(); g.arc(22, 22, 2.6, 0, 7); g.fill(); } g.restore(); })); return { W, H };
}, [+size, themes.split(','), times.split(',').map(Number), kind === 'side']);
await p.setViewportSize({ width: Math.ceil(r.W), height: Math.ceil(r.H) }); await p.locator('#c').screenshot({ path: out }); await b.close();
