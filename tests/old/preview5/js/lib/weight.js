// Body weight: the trend behind the daily ups and downs, weeks with their average and median, the pace, and a goal.
import * as S from '../store.js';
import * as F from './food.js';
import { addDays, fromYmd, gap, plus, sum, weekStart, ymd } from './util.js';

export const all = () => S.weights();
export const median = l => { const a = [...l].sort((x, y) => x - y), m = a.length >> 1; return !a.length ? null : a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2; };
const day = d => Math.round(Date.UTC(...d.split('-').map((x, i) => +x - (i === 1 ? 1 : 0))) / 864e5);

// A straight line fitted to weighted points, read off at x.
function line(pts, x) {
  let w = 0, sx = 0, sy = 0, sxx = 0, sxy = 0; for (const p of pts) { const u = p.x - x; w += p.w; sx += p.w * u; sy += p.w * p.y; sxx += p.w * u * u; sxy += p.w * u * p.y; }
  const d = w * sxx - sx * sx; if (!(w > 0)) return null; if (Math.abs(d) < 1e-9) return { y: sy / w, b: 0 }; const b = (w * sxy - sx * sy) / d; return { y: (sy - b * sx) / w, b };
}
// The trend at each weigh-in: a line through the days around it, near days counting more. Days far off the rest, like after a salty dinner, count less.
export const trend = () => S.fromWeights('trend', () => {
  const l = all().map(e => ({ d: e.id, x: day(e.id), y: e.kg })), n = l.length; if (n < 3) return l.map(p => ({ ...p, t: sum(l.map(q => q.y)) / n }));
  // How far to look around each day: 15 days, or further when weigh-ins are rare, so that at least seven count.
  const reach = l.map((p, i) => { let a = i, b = i; for (let k = 0; k < 6 && b - a < n - 1; k++) if (b === n - 1 || (a > 0 && p.x - l[a - 1].x <= l[b + 1].x - p.x)) a--; else b++; return Math.max(15, Math.max(p.x - l[a].x, l[b].x - p.x) * 1.15 + 0.5); });
  const fit = trust => l.map((p, i) => { const h = reach[i], pts = [], put = j => { const u = Math.abs(l[j].x - p.x) / h; if (u >= 1) return false; pts.push({ x: l[j].x, y: l[j].y, w: (1 - u ** 3) ** 3 * trust[j] }); return true; }; for (let j = i; j >= 0 && put(j); j--); for (let j = i + 1; j < n && put(j); j++); return line(pts, p.x)?.y ?? p.y; });
  let t = fit(l.map(() => 1)); const off = l.map((p, i) => Math.abs(p.y - t[i])), s = Math.max(0.15, median(off)) * 6; t = fit(off.map(o => (o < s ? (1 - (o / s) ** 2) ** 2 : 0.02))); return l.map((p, i) => ({ ...p, t: t[i] }));
});
export const latest = () => { const t = trend(); return t[t.length - 1] || null; };
export const trendOn = d => { const t = trend(), x = day(d); if (!t.length || x < t[0].x) return null; let a = null; for (const p of t) { if (p.x === x) return p.t; if (p.x > x) return a.t + ((p.t - a.t) * (x - a.x)) / (p.x - a.x); a = p; } return a.t; };

// ---------- Weeks, Monday to Sunday ----------
export const weeks = () => S.fromWeights('weeks', () => {
  const m = new Map(); for (const e of all()) { const k = ymd(weekStart(fromYmd(e.id))); if (!m.has(k)) m.set(k, []); m.get(k).push(e.kg); }
  const l = [...m].map(([from, v]) => ({ from, to: plus(from, 6), n: v.length, avg: sum(v) / v.length, median: median(v), min: Math.min(...v), max: Math.max(...v) })); l.forEach((w, i) => { w.change = i ? w.avg - l[i - 1].avg : null; }); return l;
});
// Kilograms a week, from a line through the weigh-ins of the last weeks. Needs enough of them to mean something.
export function pace(days = 28, end = latest()?.d) {
  if (!end) return null; const x1 = day(end), t = trend().filter(p => p.x > x1 - days && p.x <= x1); if (t.length < 4 || x1 - t[0].x < 10) return null;
  const s = Math.max(0.15, median(t.map(p => Math.abs(p.y - p.t)))) * 6, r = line(t.map(p => { const o = Math.abs(p.y - p.t); return { x: p.x, y: p.y, w: o < s ? (1 - (o / s) ** 2) ** 2 : 0.02 }; }), x1); return { week: r.b * 7, n: t.length, from: t[0].d, pct: (r.b * 700) / r.y };
}
// How far a normal day strays from the trend: half of all weigh-ins fall within it, so twice that is an ordinary swing.
export const swing = () => { const t = trend().slice(-40); return t.length < 8 ? null : median(t.map(p => Math.abs(p.y - p.t))) * 2; };
export const change = days => { const l = latest(); if (!l) return null; const d = plus(l.d, -days), a = trendOn(d); return a == null ? null : l.t - a; };

// ---------- Goal ----------
export const goal = () => S.getKV('weightGoal');
// The lowest goal the app takes: the bottom of the healthy range for your height (BMI 18.5), if it knows your height.
export const floor = () => { const h = F.body().height; return h && !F.body().sample ? Math.ceil(18.5 * (h / 100) ** 2 * 10) / 10 : 40; };
export function eta() {
  const g = goal(), l = latest(), p = pace(); if (!g || !l) return null; const left = g.kg - l.t; if (Math.abs(left) <= 0.4) return { there: true, left };
  if (!p || Math.abs(p.week) < 0.05) return { left, still: !!p }; const w = left / p.week; return w <= 0 ? { left, away: true } : w > 156 ? { left, far: true } : { left, weeks: w, date: ymd(addDays(new Date(), w * 7)) };
}

// ---------- Weight next to food ----------
// What you ate and what the scale did over the same four weeks tell roughly how much you burn. A kilogram is about 7,700 kcal.
export function burn(days = 28) {
  const p = pace(days); if (!p) return null; const end = latest().d, l = []; for (let i = 0; i < days; i++) { const d = plus(end, -i), t = F.dayTotals(d); if (d < ymd() && t.eaten.length && !S.day(d).skip) l.push(t.n.kcal); }
  if (l.length < days * 0.6 || gap(p.from, end) < 17) return null; const eaten = sum(l) / l.length; return { eaten, week: p.week, burn: eaten - (p.week * 7700) / 7, days: l.length };
}
