// Small helpers with no dependencies: ids, dates, numbers, text search.

export const uid = (p = '') => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
export const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
export const clone = o => (o === undefined ? o : JSON.parse(JSON.stringify(o)));
export const sum = a => a.reduce((x, y) => x + y, 0);
export const last = a => a[a.length - 1];
export const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
export const cx = (...a) => a.filter(Boolean).join(' ');

export function debounce(fn, ms) {
  let t, args;
  const run = () => { t = null; fn(...args); };
  const d = (...a) => { args = a; clearTimeout(t); t = setTimeout(run, ms); };
  d.flush = () => { if (t) { clearTimeout(t); run(); } };
  return d;
}

// ---------- Dates. Always local time; a day is stored as 'YYYY-MM-DD'. ----------
export const DAY = 864e5;
const p2 = n => String(n).padStart(2, '0');
export const ymd = (d = new Date()) => { d = new Date(d); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`; };
export const fromYmd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
export const addDays = (d, n) => { d = new Date(d); d.setDate(d.getDate() + n); return d; };
export const midnight = (d = new Date()) => { d = new Date(d); d.setHours(0, 0, 0, 0); return d; };
export const dow = d => (new Date(d).getDay() + 6) % 7;                       // Monday = 0
export const weekStart = (d = new Date()) => addDays(midnight(d), -dow(d));
export const daysBetween = (a, b) => Math.round((midnight(b) - midnight(a)) / DAY);
export const plus = (d, n) => ymd(addDays(fromYmd(d), n));                        // The same two for 'YYYY-MM-DD' days
export const gap = (a, b) => daysBetween(fromYmd(a), fromYmd(b));
export const DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const DOW_LONG = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const fmt = o => { const f = new Intl.DateTimeFormat('en-GB', o); return d => f.format(new Date(d)); };
export const fmtLong = fmt({ weekday: 'long', day: 'numeric', month: 'long' });
export const fmtShort = fmt({ day: 'numeric', month: 'short' });
export const fmtMonth = fmt({ month: 'long', year: 'numeric' });
export const fmtFull = fmt({ day: 'numeric', month: 'short', year: 'numeric' });
export const fmtClock = fmt({ hour: '2-digit', minute: '2-digit' });
// low: true for the middle of a sentence ("today"). Month names keep their capital.
export function ago(d, low) {
  const n = daysBetween(d, new Date()), w = t => (low ? t.toLowerCase() : t);
  if (n <= 0) return w('Today');
  if (n === 1) return w('Yesterday');
  if (n < 7) return `${n} days ago`;
  if (n < 14) return w('Last week');
  return new Date(d).getFullYear() === new Date().getFullYear() ? fmtShort(d) : fmtFull(d);
}

// ---------- Numbers ----------
export const LB = 0.45359237;
export const trim = (n, dec = 2) => String(+(+n).toFixed(dec));
export const toUnit = (kg, unit) => (unit === 'lb' ? Math.round((kg / LB) * 10) / 10 : Math.round(kg * 100) / 100);
export const toKg = (v, unit) => (unit === 'lb' ? v * LB : v);
export const fmtW = (kg, unit = 'kg') => (kg == null ? '' : trim(toUnit(kg, unit)));
export const big = n => Math.round(n).toLocaleString('en-GB');
// A comma works as a decimal point too, as on a Polish keyboard.
export const parseNum = s => { const n = parseFloat(String(s ?? '').replace(/\s/g, '').replace(',', '.')); return Number.isFinite(n) ? n : null; };
export function fmtTime(sec) {
  if (sec == null) return '';
  sec = Math.max(0, Math.round(sec));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return h ? `${h}:${p2(m)}:${p2(s)}` : `${m}:${p2(s)}`;
}
export const fmtMin = sec => { const m = Math.round(sec / 60); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60 ? (m % 60) + ' min' : ''}`.trim(); };
export const digitsToSec = d => { d = String(d).replace(/\D/g, '').slice(-6).padStart(6, '0'); return +d.slice(0, 2) * 3600 + +d.slice(2, 4) * 60 + +d.slice(4); };
export const secToDigits = s => { const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60); return String(h * 10000 + m * 100 + (s % 60)); };
export const fmtKm = m => trim(m / 1000, 2);

// ---------- Search that ignores case and Polish accents: "lydki" finds "łydki" ----------
export const fold = s => String(s || '').toLowerCase().replace(/ł/g, 'l').replace(/['’`]/g, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
// The items that hold every word you typed, as a map from item to { cut, q }: how many letters were left off the words,
// and what was looked for then. Endings go only when little is found, so "jajka" finds "jajko" and "eggs" finds "egg".
// The text of an item starts with a space.
export function find(list, textOf, q) {
  const words = fold(q).split(/[\s-]+/).filter(Boolean), out = new Map(); let last = '';
  for (const cut of [0, 1, 2]) {
    if (cut && out.size > 2) break;
    const long = out.size ? 5 : 4, ws = words.map(w => (!cut ? w : (/[aeiouy]$/.test(w) && w.length >= long) || (/s$/.test(w) && w.length >= 4) || (cut === 2 && w.length >= 6) ? w.slice(0, -cut) : w)), now = ws.join(' ');
    if (now === last) continue;
    last = now;
    for (const o of list) if (!out.has(o)) { const t = textOf(o); if (ws.every(w => t.includes(cut ? ' ' + w : w))) out.set(o, { cut, q: now }); }
  }
  return out;
}
const letters = new Intl.Collator('pl', { sensitivity: 'base' });                          // Much faster than comparing with localeCompare
export const byName = (a, b) => letters.compare(a.name, b.name);
