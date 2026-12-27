// The seven moving plates as a short film, for showing them outside the app. Writes frames to /tmp/pg. Usage: plategif.mjs seconds pictures-a-second
import { chromium } from './lib.mjs'; import fs from 'fs';
const [secs, fps] = [+process.argv[2] || 10, +process.argv[3] || 14], src = fs.readFileSync('/home/claude/gryf/js/lib/scenes.js', 'utf8').replace(/export const rounded/, 'const rounded').replace(/export const FACES/, 'window.FACES').replace(/, SIDES = /, '; window.SIDES = '), font = fs.readFileSync('/home/claude/gryf/fonts/archivo-latin.woff2').toString('base64');
const b = await chromium.launch(), W = 1080, H = 960, p = await b.newPage({ viewport: { width: W, height: H } }); p.on('pageerror', e => console.log('ERR', e.message)); fs.rmSync('/tmp/pg', { recursive: true, force: true }); fs.mkdirSync('/tmp/pg');
await p.setContent(`<style>@font-face{font-family:Archivo;src:url(data:font/woff2;base64,${font});font-weight:100 900;font-stretch:62% 125%}body{margin:0}</style><canvas id="c" width="${W}" height="${H}"></canvas><p style="font:700 20px Archivo">x</p>`); await p.addScriptTag({ content: src }); await p.evaluate(() => document.fonts.load('700 30px Archivo'));
for (let i = 0; i < secs * fps; i++) {
  const d = await p.evaluate(({ t, W, H }) => {
    const g = document.getElementById('c').getContext('2d'), names = [['demonic', 'Demonic'], ['angelic', 'Angelic'], ['blossom', 'Blossom'], ['fire', 'Fire'], ['water', 'Water'], ['thunder', 'Thunder'], ['galaxy', 'Galaxy']]; g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
    const face = (id, x, y, s) => { g.save(); g.translate(x, y); g.scale(s / 44, s / 44); g.save(); g.beginPath(); g.arc(22, 22, 20.4, 0, 7); g.clip(); FACES[id](g, t); g.restore(); g.lineWidth = 2; g.strokeStyle = '#000'; g.beginPath(); g.arc(22, 22, 20.4, 0, 7); g.stroke(); g.fillStyle = '#fff'; g.lineWidth = 1.8; g.beginPath(); g.arc(22, 22, 6.4, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#000'; g.beginPath(); g.arc(22, 22, 2.6, 0, 7); g.fill(); g.restore(); };
    const side = (id, x, y, h) => { g.save(); g.translate(x, y); g.scale(h / 80, h / 80); g.save(); g.beginPath(); g.roundRect(0, 0, 44, 80, 6); g.clip(); SIDES[id](g, t); g.restore(); g.lineWidth = 2; g.strokeStyle = '#000'; g.beginPath(); g.roundRect(0, 0, 44, 80, 6); g.stroke(); g.restore(); };
    names.forEach(([id, n], i) => { const row = i < 4 ? 0 : 1, k = row ? i - 4 : i, w = row ? 270 : 270, x0 = row ? 135 : 0, x = x0 + k * w + 22, y = 24 + row * 306; face(id, x, y, 226); g.fillStyle = '#000'; g.font = '700 30px Archivo'; g.textAlign = 'center'; g.fillText(n, x + 113, y + 264); });
    // The same plates on the bar
    const y = 660, h = 230; g.fillStyle = '#e2e2e2'; g.strokeStyle = '#000'; g.lineWidth = 5; g.fillRect(118, y + h / 2 - 22, 940, 44); g.strokeRect(118, y + h / 2 - 22, 940, 44); g.fillStyle = '#fff'; g.fillRect(-10, y + h / 2 - 14, 104, 28); g.strokeRect(-10, y + h / 2 - 14, 104, 28); g.fillStyle = '#a9b0b6'; g.beginPath(); g.roundRect(88, y + h / 2 - 42, 32, 84, 8); g.fill(); g.stroke(); names.forEach(([id], i) => side(id, 130 + i * 132, y, h));
    return document.getElementById('c').toDataURL('image/jpeg', 0.92);
  }, { t: 0.4 + i / fps, W, H }); fs.writeFileSync(`/tmp/pg/${String(i).padStart(4, '0')}.jpg`, Buffer.from(d.split(',')[1], 'base64'));
}
await b.close(); console.log(fs.readdirSync('/tmp/pg').length, 'pictures');
