// All plates of the app as one picture, drawn by the app itself. Usage: node tools/plategraphic.mjs out.png
import { open } from '../tests/lib.mjs'; const out = process.argv[2] || '/tmp/plates.png';
const { p, errs, close } = await open({ ctxOpts: { deviceScaleFactor: 3, viewport: { width: 412, height: 900 } } });
await p.evaluate(async () => {
  const { html, render } = await import('/js/vendor/preact-htm.js'), { Plate, SidePlate } = await import('/js/ui.js'), { GROUPS } = await import('/js/lib/plates.js'), el = document.createElement('div'); for (const x of document.body.children) x.style.visibility = 'hidden'; document.body.append(el); el.id = 'all-plates'; const groups = GROUPS.filter(g => g[0] !== 'Thematic');
  el.style.cssText = 'position:absolute;top:0;left:0;z-index:999;width:412px;background:#fff;color:#000;padding:22px 16px 30px;box-sizing:border-box;overflow:hidden';
  const row = l => html`<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:14px 0">${l.map(([id, name]) => html`<div style="width:95px;display:grid;justify-items:center;gap:6px"><${Plate} c=${id} s=${74} /><b style="font-size:14.5px;font-weight:620">${name}</b></div>`)}</div>`;
  const bar = l => { const w = 24, n = l.length, W = n * (w + 1) + 42; return html`<svg viewBox=${`0 0 ${W} 92`} width=${W} style="display:block;margin:20px auto 0;max-width:100%"><rect x="1" y="38" width=${W - 2} height="14" rx="3" fill="#e2e2e2" stroke="#000" stroke-width="2" /><rect x="16" y="28" width="9" height="34" rx="3" fill="#a9b0b6" stroke="#000" stroke-width="2" />${l.map(([id], i) => html`<g key=${id} data-c=${id}><${SidePlate} c=${id} x=${27 + i * (w + 1)} y=${5} w=${w} h=${80} /></g>`)}</svg>`; };
  render(html`${groups.map(([t, l], i) => html`<h2 style=${`font-size:25px;font-weight:780;font-stretch:112%;margin:${i ? 30 : 0}px 4px 14px`}>${t} <span style="font-size:17px;font-weight:560;color:#555">${l.length}</span></h2>${row(l)}${bar(l)}`)}`, el);
});
await p.waitForTimeout(500); await p.locator('#all-plates').screenshot({ path: out }); console.log(errs.length ? errs : 'fine'); await close();
