// Pictures of the plan, the calendar and the shopping list. f6.mjs [dark] [width]
import { open } from './lib.mjs'; const dark = process.argv.includes('dark'), w = +process.argv.find(a => /^\d{3,4}$/.test(a)) || 390, out = '/tmp/f6-';
const { p, errs, close } = await open({ dark, w }); const wait = (ms = 350) => p.waitForTimeout(ms), shot = async n => { await wait(); await p.screenshot({ path: `${out}${n}.png` }); }, full = async n => { await wait(); await p.screenshot({ path: `${out}${n}.png`, fullPage: true }); }, btn = n => p.getByRole('button', { name: n, exact: true });
await p.locator('nav.tabs button', { hasText: 'Food' }).click(); await wait(); await p.locator('.words').first().getByRole('tab', { name: 'Plan', exact: true }).click(); await wait(500); await shot('01-plan'); await full('02-planfull');
const cell = async d => { const b = await p.locator(`.rcal [data-d]`).nth(d).boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
// slide a window
{ const [x, y] = await cell(7), [x2, y2] = await cell(10); await p.mouse.move(x, y); await p.mouse.down(); for (let i = 1; i <= 8; i++) await p.mouse.move(x + (x2 - x) * i / 8, y + (y2 - y) * i / 8); await shot('03-sliding'); await p.mouse.up(); await shot('04-window'); }
await p.locator('.rcal .rh .grow').click(); await shot('05-month'); await p.locator('.rcal .rh .grow').click(); await wait(); { const [x, y] = await cell(6); await p.mouse.click(x, y); } await shot('06-oneday');
console.log(errs.join('\n') || 'no page errors'); await close();
