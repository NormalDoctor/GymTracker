// The month as a picture: the plates of every week, what you lifted, the muscles you trained, records, food and weight. To keep or to send.
import { html, useEffect, useLayoutEffect, useRef, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as T from '../lib/train.js';
import * as R from '../lib/recap.js';
import * as nav from '../nav.js';
import { HandOver } from './data.js';
import { Chip, IconBtn, Plate, Row, Sec, Top } from '../ui.js';
import { drawScene, moves } from '../moving.js';
import { rounded } from '../lib/scenes.js';
import { METALS, hexOf, shades, whiteOn } from '../lib/plates.js';
import { BODY } from '../data/body.js';
import { MUSCLES } from '../data/exercises.js';
import { big, fmtMin, fmtW, fromYmd, plural, toUnit, trim } from '../lib/util.js';

const W = 390, K = 1080 / W, M = 20;                                              // Drawn in the points of a phone screen, saved 1080 pixels wide
const font = (weight, size, wide = '') => `${weight} ${wide} ${size}px Archivo, system-ui, sans-serif`;
const tons = (kg, unit) => { const v = toUnit(kg, unit); return unit === 'lb' ? (v >= 10000 ? `${trim(v / 1000, v >= 1e5 ? 0 : 1)}k lb` : `${big(v)} lb`) : v >= 1000 ? `${trim(v / 1000, v >= 1e5 ? 0 : 1)} t` : `${big(v)} kg`; };
const hours = s => (s < 3600 ? `${Math.round(s / 60)} min` : `${trim(s / 3600, s < 36e4 ? 1 : 0)} h`);
const more = (n, was, m) => (!was ? '' : n === was ? `As many as in ${m}` : `${Math.abs(n - was)} ${n > was ? 'more' : 'fewer'} than in ${m}`);
const value = r => `${r.k === 'e' ? 'about ' : ''}${T.recordValue(r.k, r.v, S.settings().unit)}${r.k === 'r' ? (r.v === 1 ? ' rep' : ' reps') : ''}${r.k === 'e' ? ' for one rep' : ''}`;
const foodText = f => `${big(f.kcal)} kcal and ${Math.round(f.p)} g protein a day`, kgOf = v => `${trim(toUnit(v, S.settings().unit), 1)}`, weightText = w => (w.from == null ? `${kgOf(w.to)} ${S.settings().unit}` : `${kgOf(w.from)} to ${kgOf(w.to)} ${S.settings().unit}`);
// All of it in words, for a screen reader
const words = (r, on) => [`${R.name(r.m, true)}: ${plural(r.list.length, 'workout')}`, r.volume > 0 && `${tons(r.volume, S.settings().unit)} lifted`, plural(r.sets, 'set'), `${fmtMin(r.time)} trained`, r.records > 0 && plural(r.records, 'record'), ...r.best.slice(0, 4).map(b => `${b.name} ${value(b)}`), on.food && r.food && foodText(r.food), on.weight && r.weight && `Body weight ${weightText(r.weight)}`].filter(Boolean).join('. ');

export function draw(el, r, on) {
  const css = getComputedStyle(document.documentElement), C = k => css.getPropertyValue('--' + k).trim(), ink = C('ink'), paper = C('paper'), soft = C('soft'), unit = S.settings().unit, g = el.getContext('2d');
  const put = (t, x, y, f, color = ink, align = 'left') => { g.font = f; g.fillStyle = color; g.textAlign = align; g.fillText(t, x, y); }, width = (t, f) => { g.font = f; return g.measureText(t).width; };
  const cut = (t, f, room) => { if (width(t, f) <= room) return t; while (t.length > 1 && width(t + '…', f) > room) t = t.slice(0, -1).trimEnd(); return t + '…'; };
  const rule = y => { g.fillStyle = ink; g.fillRect(M, y, W - 2 * M, 1.5); }, head = (t, y) => { rule(y); put(t, M, y + 24, font(750, 17, 'semi-expanded')); };
  const color = r.color, w = whiteOn(color), text = w ? '#fff' : '#000', sh = shades(color), facts = [r.volume > 0 && [tons(r.volume, unit), 'lifted'], [String(r.sets), r.sets === 1 ? 'set' : 'sets'], [hours(r.time), 'trained'], r.records > 0 && [String(r.records), r.records === 1 ? 'record' : 'records']].filter(Boolean);
  const heavy = R.likeness(r.volume), best = r.best.slice(0, 4), levels = Object.fromEntries(Object.entries(r.muscles).map(([m, v]) => [m, v >= 18 ? 5 : v >= 12 ? 4 : v >= 8 ? 3 : v >= 4 ? 2 : v > 0 ? 1 : 0])), top = Object.entries(r.muscles).filter(([m, v]) => v >= 0.5 && MUSCLES[m]).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const diff = r.weight?.from == null ? 0 : r.weight.to - r.weight.from, last = [on.food && r.food && ['Food', `${big(r.food.kcal)} kcal a day`, `${Math.round(r.food.p)} g protein`], on.weight && r.weight && ['Body weight', weightText(r.weight), r.weight.from == null ? '' : Math.abs(diff) < 0.05 ? 'No change' : `${kgOf(Math.abs(diff))} ${unit} ${diff < 0 ? 'less' : 'more'}`]].filter(Boolean);
  // How tall each part is. Together they have about the shape of a phone screen; a month with little on it is spread out.
  const train = r.list.length > 0, than = r.now ? '' : more(r.list.length, r.before, R.name(R.move(r.m, -1))), row = r.weeks.length > 5 ? 31 : 34, H = { head: than ? 116 : 98, weeks: train ? r.weeks.length * row + 8 : 0, facts: train ? 56 + (heavy ? 24 : 0) : 0, body: train ? 204 : 0, best: best.length ? 34 + best.length * 23 : 0, last: last.length ? 72 : 0, foot: 40 };
  const parts = Object.values(H).filter(Boolean).length - 1, need = Object.values(H).reduce((a, b) => a + b, 0), gap = Math.max(9, Math.min(26, (W * 2 - need) / parts)), full = Math.round(need + gap * parts);
  el.width = 1080; el.height = Math.round(full * K); g.setTransform(K, 0, 0, K, 0, 0); g.textBaseline = 'alphabetic'; g.fillStyle = paper; g.fillRect(0, 0, W, full);

  // The header, in the plate you used most
  const f = METALS[color] ? g.createLinearGradient(0, 0, W, 96) : g.createLinearGradient(0, 0, 0, H.head), stops = METALS[color] ? [[0, 1], [0.24, 3], [0.43, 2], [0.59, 3], [0.88, 0], [1, 1]] : sh.length ? [[0, 0], [0.62, 1], [1, 2]] : [];
  if (stops.length) stops.forEach(([at, i]) => f.addColorStop(at, sh[i])); g.fillStyle = stops.length ? f : hexOf(color); g.fillRect(0, 0, W, H.head);
  g.save(); g.beginPath(); g.rect(0, 0, W, H.head); g.clip();
  if (moves(color)) { const o = document.createElement('canvas'), q = o.getContext('2d'); o.width = o.height = 704; q.scale(16, 16); drawScene(q, color, 'art', 1.2); if (w) { q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(0,0,0,.48)'; q.fillRect(0, 0, 44, 44); } g.globalAlpha = w ? 0.55 : 0.32; g.drawImage(o, W - 178, H.head / 2 - 120, 240, 240); }
  else { g.globalAlpha = 0.24; g.strokeStyle = text; for (const [rad, lw] of [[118, 3], [78, 2.4], [38, 3], [15, 3]]) { g.lineWidth = lw; g.beginPath(); g.arc(W - 58, H.head / 2, rad, 0, 7); g.stroke(); } }
  g.restore();
  const title = R.name(r.m, true); let size = 33; while (width(title, font(800, size, 'expanded')) > W - 2 * M) size--; put(title, M, 46, font(800, size, 'expanded'), text);
  put(train ? plural(r.list.length, 'workout') + (r.now ? ' so far' : '') : r.food ? `${plural(r.food.days, 'day')} of food` : 'No workouts', M, 78, font(750, 23, 'semi-expanded'), text); if (than) put(than, M, 100, font(560, 14.5), text);
  let y = H.head + gap;

  // Every week a bar, every workout a plate
  if (train) {
    for (const k of r.weeks) {
      const a = fromYmd(k.from).getDate(), b = fromYmd(k.to).getDate(), mid = y + row / 2, n = k.list.length, pw = Math.min(19, 214 / Math.max(n, 1) - 3), ph = row - 4, sum = k.list.reduce((s, x) => s + T.volume(x), 0);
      put(a === b ? String(a) : `${a} to ${b}`, M, mid + 4.5, font(560, 13.5), soft); g.lineWidth = 1.2; g.strokeStyle = ink;
      g.fillStyle = C('mat2'); g.beginPath(); g.rect(84, mid - 4, 224, 8); g.fill(); g.stroke(); g.fillStyle = C('steel'); g.beginPath(); rounded(g, 78, mid - 9, 7, 18, 1.6); g.fill(); g.stroke();
      k.list.forEach((s, i) => { const x = 88 + i * (pw + 3), c = hexOf(s.color) ? s.color : 'steel'; g.save(); g.translate(x, mid - ph / 2); if (moves(c)) { g.scale(pw / 44, ph / 80); drawScene(g, c, 'side', i * 2.3 + 0.8); } else {
        let fill = hexOf(c); if (METALS[c]) { const [dim, lit, light, m2] = METALS[c]; fill = g.createLinearGradient(0, 0, 0, ph); [[0, lit], [0.18, m2], [0.3, light], [0.44, m2], [0.78, dim], [1, lit]].forEach(([at, z]) => fill.addColorStop(at, z)); }
        g.beginPath(); rounded(g, 0.6, 0.6, pw - 1.2, ph - 1.2, 2.8); g.fillStyle = fill; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.2; g.stroke(); g.globalAlpha = 0.45; g.strokeStyle = whiteOn(c) ? '#fff' : '#000'; g.lineWidth = 0.9; g.beginPath(); for (const q of [0.32, 0.68]) { g.moveTo(pw * q, 4); g.lineTo(pw * q, ph - 4); } g.stroke(); } g.restore(); });
      if (n) put(sum > 0 ? tons(sum, unit) : hours(k.list.reduce((s, x) => s + T.duration(x), 0)), W - M, mid + 5, font(700, 14, 'semi-expanded'), ink, 'right'); y += row;
    }
    y += 8 + gap;
    // The figures, with the same space between them
    let big_ = 24, x0 = M; const wide = () => facts.map(([v, t]) => Math.max(width(v, font(800, big_, 'semi-expanded')), width(t, font(500, 14)))), free = () => (W - 2 * M - wide().reduce((a, b) => a + b, 0)) / Math.max(1, facts.length - 1); while (free() < 16 && big_ > 15) big_--;
    const cols = wide(), space = Math.min(44, free()); rule(y); facts.forEach(([v, t], i) => { put(v, x0, y + 32, font(800, big_, 'semi-expanded')); put(t, x0, y + 50, font(500, 14), soft); x0 += cols[i] + space; });
    if (heavy) put(`Together about as heavy as ${heavy}.`, M, y + 75, font(560, 14.5)); y += H.facts + gap;
    // The muscles, and what got the most work
    head('Muscles', y); const h = 166, s = h / 1276, CLIP = { 'dl-i': 'M252 290L214 410H300V290Z', 'dl-o': 'M250 290L212 410H180V290Z', 'dr-i': 'M477 290L515 410H430V290Z', 'dr-o': 'M479 290L517 410H550V290Z' };
    ['front', 'back'].forEach((side, i) => { g.save(); g.translate(M + i * 96, y + 36); g.scale(s, s); g.translate(-(i ? 764 : 40), -82); for (const [m, d, clip] of BODY[side]) { g.save(); if (clip) g.clip(new Path2D(CLIP[clip])); g.fillStyle = C('map' + (m ? levels[m] || 0 : 0)); g.fill(new Path2D(d)); g.restore(); } g.restore(); });
    const x = 232; put('Sets a week', W - M, y + 24, font(500, 13), soft, 'right'); top.forEach(([m, v], i) => { const Y = y + 56 + i * 26; put(cut(MUSCLES[m], font(600, 15), W - M - x - 30), x, Y, font(600, 15)); put(trim(v, v < 10 ? 1 : 0), W - M, Y, font(750, 15, 'semi-expanded'), ink, 'right'); }); y += H.body + gap;
  }
  if (best.length) { head('Records', y); best.forEach((b, i) => { const Y = y + 48 + i * 23, v = value(b), f2 = font(750, 14.5, 'semi-expanded'), room = W - 2 * M - width(v, f2) - 12; put(v, W - M, Y, f2, ink, 'right'); put(cut(b.name, font(560, 15), room), M, Y, font(560, 15)); }); y += H.best + gap; }
  if (last.length) { rule(y); last.forEach(([t, a, b], i) => { const x = M + (i * (W - 2 * M + 10)) / last.length, room = (W - 2 * M + 10) / last.length - 10; put(t, x, y + 23, font(500, 14), soft); let s = 17; while (s > 13 && width(a, font(750, s, 'semi-expanded')) > room) s--; put(a, x, y + 44, font(750, s, 'semi-expanded')); if (b) put(b, x, y + 63, font(500, 14), soft); }); y += H.last + gap; }
  // The name at the bottom
  const fy = full - 26; g.fillStyle = ink; g.beginPath(); g.arc(M + 9, fy, 9, 0, 7); g.fill(); g.strokeStyle = paper; g.lineWidth = 1; g.beginPath(); g.arc(M + 9, fy, 5.6, 0, 7); g.stroke(); g.fillStyle = paper; g.beginPath(); g.arc(M + 9, fy, 2.4, 0, 7); g.fill(); put('GymTracker', M + 25, fy + 5, font(750, 14.5, 'semi-expanded'));
}

const show = { food: true, weight: true };                                       // What you want on it, until the app is closed
export function Recap({ m: month }) {
  S.useData(); const [m, setM] = useState(month || R.thisMonth()), [on, setOn] = useState({ ...show }), [file, setFile] = useState(null), ref = useRef(), r = R.recap(m), now = R.thisMonth(), any = r.list.length || r.food || r.weight, mode = document.documentElement.dataset.mode, said = words(r, on), flip = k => setOn(x => Object.assign(show, { [k]: !x[k] }) && { ...show });
  useEffect(() => { if (m !== now) S.setKV('recapSeen', m > (S.getKV('recapSeen') || '') ? m : S.getKV('recapSeen')); }, [m]);
  useLayoutEffect(() => {
    let live = true; setFile(null); if (!any) return;
    const go = () => { if (!live || !ref.current) return; draw(ref.current, r, on); ref.current.toBlob(b => live && setFile(b), 'image/png'); };
    Promise.all(['800 30px Archivo', '500 14px Archivo'].map(f => document.fonts?.load(f, 'aą'))).then(go, go); return () => { live = false; };
  }, [m, on, mode, said, r.color, r.weeks.map(w => w.list.map(s => s.color).join()).join(' ')]);
  return html`<div class="screen"><${Top} title="Monthly recap"><${IconBtn} n="left" label="Previous month" disabled=${m <= R.first()} onClick=${() => setM(R.move(m, -1))} /><${IconBtn} n="right" label="Next month" disabled=${m >= now} onClick=${() => setM(R.move(m, 1))} /><//>
    ${!any ? html`<p class="empty pad">Nothing logged in ${R.name(m, true)}.</p>` : html`<canvas class="recap" ref=${ref} role="img" aria-label=${said}></canvas>
      <div class="pad" style="padding-top:14px">${(r.food || r.weight) && html`<div class="f" style="margin-top:0"><span>Also on it</span><div class="chips wrap" style="margin:0;padding:0">${r.food && html`<${Chip} on=${on.food} onClick=${() => flip('food')}>Food<//>`}${r.weight && html`<${Chip} on=${on.weight} onClick=${() => flip('weight')}>Body weight<//>`}</div></div>`}
        <div class="gap2"><${HandOver} name=${`gymtracker-${m}.png`} title=${R.name(m, true)} file=${file} onDone=${() => nav.toast('Done.')} /></div><p class="small soft gap">The picture is made on your phone and goes nowhere by itself.</p></div>`}</div>`;
}
const text = m => `${plural(R.count(m), 'workout')}${m === R.thisMonth() ? ' so far' : ''}`;
// Under Progress: this month and the last one. On Today: the finished month, until you have seen it.
export function RecapRows() {
  if (!S.feature('recap')) return null; const now = R.thisMonth(), l = [now, R.move(now, -1)].filter(m => R.count(m) > 0); if (!l.length) return null;
  return html`<${Sec} title="Monthly recap"><ul>${l.map(m => html`<li key=${m}><${Row} onClick=${() => nav.go('recap', { m })} left=${html`<${Plate} c=${R.color(m)} />`} title=${R.name(m)} sub=${text(m)} chevron /></li>`)}</ul><//>`;
}
export function RecapNote() {
  const m = R.fresh(); if (!m) return null;
  return html`<div class="note"><span class="grow"><b>Your ${R.name(m)} is ready.</b> ${plural(R.count(m), 'workout')} in one picture, to keep or to send.</span><button type="button" class="link" onClick=${() => nav.go('recap', { m })}>Look at it</button><${IconBtn} n="close" label="Not now" onClick=${() => S.setKV('recapSeen', m)} /></div>`;
}
