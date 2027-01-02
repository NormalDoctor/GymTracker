// What the Android app does by itself: it rings when a rest is over, keeps a second copy of the log, saves backups into your
// folder, reminds you, and fills the widget. What the phone needs for that is worked out here after every change, and handed
// over when it is different from before. The web version never calls any of it.
import * as S from './store.js';
import * as T from './lib/train.js';
import * as F from './lib/food.js';
import * as B from './backup.js';
import * as db from './db.js';
import * as nav from './nav.js';
import * as phone from './phone.js';
import { startPlanned, startWorkout } from './actions.js';
import { addDays, DAY, debounce, dow, fmtTime, ymd } from './lib/util.js';
import { add, openDay } from './screens/food.js';
import { scanFood } from './screens/scan.js';
import { weigh } from './screens/weight.js';
import * as X from './lib/supps.js';
import { settingsText } from './lib/machines.js';
import { gymOf } from './lib/gyms.js';

const pause = (ms = 0) => new Promise(r => setTimeout(r, ms));

// ---------- The second copy of the log ----------
// Android may clear the storage of web pages when the phone runs out of space. The copy is in a place it never clears.
const mark = t => { let a = 0x811c9dc5, b = 0x9e3779b9; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = Math.imul(a ^ c, 0x01000193); b = Math.imul(b ^ c, 0x85ebca6b); b ^= b >>> 15; } return (a >>> 0).toString(36) + (b >>> 0).toString(36); };
const line = (store, id, o) => { if (!o) return [store, id]; const t = JSON.stringify(store === 'photos' ? { id, created: o.created, type: o.type || o.blob?.type || 'image/jpeg' } : o); return [store, id, store === 'photos' ? 'photo' : mark(t), t]; };
const keepPhoto = o => phone.file(db.asPhoto(o).blob, 'photo', 'keep', o.id);
let busy = false, again = false, touched = null;
const second = {
  async changed(rows) {
    for (const [store, id] of rows) touched?.add(`${store} ${id}`);
    const pics = rows.filter(([s, , o]) => s === 'photos' && o), rest = rows.filter(r => !pics.includes(r)).map(r => line(...r));
    if (rest.length) phone.mirror(rest);
    for (const [s, id, o] of pics) if (await keepPhoto(o).catch(() => false)) phone.mirror([line(s, id, o)]);
  },
  all: () => compare(true),
  async rows() {
    const out = [];
    try { for (const l of (await phone.mirrorText()).split('\n')) { if (!l) continue; const [store, id, o] = JSON.parse(l), data = store === 'photos' && await phone.mirrorPhoto(id); if (store !== 'photos') out.push([store, o]); else if (data) out.push([store, { ...o, data }]); } } catch (e) { console.error('The second copy could not be read', e); }
    return out;
  },
};
// Goes through both and writes what is different. With fresh, the copy starts from nothing: after restoring a backup.
export async function compare(fresh = false) {
  if (busy) { again = again || fresh; return; }
  busy = true; touched = new Set();
  try {
    const had = phone.mirrored(), have = fresh ? {} : had, how = fresh ? 'more' : ''; if (fresh) phone.mirror([], 'all');
    for (const name of db.STORES) {
      const pics = name === 'photos', rows = pics ? (await db.keys(name)).map(id => ({ id })) : await db.stored(name); let out = [], size = 0;
      const send = async () => { if (out.length) phone.mirror(out, how); out = []; size = 0; await pause(); };
      for (const { id, ...o } of rows) {
        const key = `${name} ${id}`; if (touched.has(key) || (pics && have[key])) { delete have[key]; continue; }
        const full = pics ? await db.get(name, id) : { id, ...o }; if (!full) continue;
        const l = line(name, id, full); if (have[key] !== l[2]) { if (pics && !had[key] && !await keepPhoto(full).catch(() => false)) continue; out.push(l); size += l[3].length; } delete have[key];
        if (size > 3e5) await send();
      }
      await send();
    }
    const gone = Object.keys(have).filter(k => !touched.has(k)).map(k => { const i = k.indexOf(' '); return [k.slice(0, i), k.slice(i + 1)]; }); if (gone.length) phone.mirror(gone, how);
    if (fresh) phone.mirror([], 'end');
  } catch (e) { console.error('The second copy could not be brought up to date', e); if (fresh) phone.mirror([], 'end'); } finally { busy = false; touched = null; if (again) { again = false; compare(true); } }
}

// ---------- The rest alarm ----------
const upNext = a => { const open = i => i.sets.some(s => !s.done); return a.items.find(i => i.id === a.focus && open(i)) || a.items.find(open); };
let sent = '', said = {}, rings = false, over = false;
function restNow() {
  const a = S.active(), s = S.settings(); if (!a || !s.alarm) return '';
  const how = { sound: s.sound, vibrate: s.vibrate, long: s.alarmLong }, held = a.watch && a.items.find(i => i.sets.some(z => z.id === a.watch.st)), goal = held?.sets.find(z => z.id === a.watch.st).gt;
  const pack = (at, sec, more) => {
    const end = at + sec * 1000, now = Date.now();
    if (end <= now) { if (said.at !== at) return ''; if (said.end <= now) return sent; }      // It rang already. Unless you just made the rest shorter: then it rings now
    return JSON.stringify({ at, end, total: sec, ...more, ...how });
  };
  if (goal) return pack(a.watch.at, goal, { hold: true, title: held.name, text: `Hold for ${fmtTime(goal)}`, over: `${held.name}: ${fmtTime(goal)} reached` });
  if (!a.rest) return '';
  const i = upNext(a), z = i?.sets.find(x => !x.done), ex = i && S.exercise(i.ex), v = z && { w: z.w ?? z.gw, r: z.r ?? z.gr, t: z.t ?? z.gt, d: z.d ?? z.gd }, known = z && Object.values(v).some(x => x != null), near = i && !a.deload && S.feature('reach') ? T.inReach(i.ex, i.sets, gymOf(a)) : null, machine = i && S.feature('machine') && !i.sets.some(x => x.done) && settingsText(i.ex, gymOf(a));
  return pack(a.rest.at, a.rest.s, i ? { title: `Rest, then ${i.name}`, text: `Set ${i.sets.indexOf(z) + 1} of ${i.sets.length}${known ? `: ${T.setText(ex, v, s.unit, true)}` : ''}${machine ? `. ${machine}` : ''}${near && i.sets[near.i] === z ? `. ${near.text}` : ''}`, over: `Rest is over: ${i.name}` } : { title: 'Rest', text: '', over: 'Rest is over' });
}
// Whether the phone rings on its own when the running rest is over. If not, the page does it while it is on the screen.
export const phoneRings = () => rings;
function rightNow() {
  const t = restNow(); if (t !== sent) { sent = t; said = t ? JSON.parse(t) : {}; rings = phone.rest(t) && !!t; }
  const o = !!S.active() && S.settings().overLock; if (o !== over) phone.overLock(over = o);
}
// "30 s more" or "Skip" was tapped in the notification.
function restNews(d) {
  const a = S.active(); if (!d?.at || !a) return; const s = Math.max(5, Math.round((d.end - d.at) / 1000));
  if (a.rest?.at === d.at) { if (d.stop || a.rest.s !== s) S.editActive(x => { if (d.stop) x.rest = null; else x.rest.s = s; }); } else if (!d.stop && d.end > Date.now() && !a.rest && !a.watch) S.editActive(x => { x.rest = { at: d.at, s, it: null }; });
}

// ---------- The widget ----------
function widgetNow() {
  const date = ymd(), n = F.dayTotals(date).n, g = F.targets(date), pair = k => [Math.round(n[k] || 0), Math.round(g[k] || 0)], a = S.active(), first = T.nextPlanned(), next = [];
  const put = (d, w) => w && next.push({ date: ymd(d), name: w.name, color: w.color });
  if (first) { const from = first.when === 'later' ? first.date : new Date(); put(from, first.workout); for (let i = 1; i < 21 && next.length < 8; i++) { const p = T.plannedOn(addDays(new Date(), i)); if (p && !p.done && ymd(p.date) > ymd(from)) put(p.date, p.workout); } }
  const turn = !first && T.rotation();
  return JSON.stringify({ date, kcal: pair('kcal'), p: pair('p'), c: pair('c'), f: pair('f'), next, turn: turn ? { name: turn.name, color: turn.color } : undefined, running: a?.name, color: a?.color });
}

// ---------- Reminders ----------
const plan = () => { const on = {}; for (let i = 0; i < 28; i++) { const p = T.plannedOn(addDays(new Date(), i)); if (p?.workout && !p.done && !p.opt) on[ymd(p.date)] = p.workout.name; } return on; };
// What is open on the days ahead: the names for the notification, and which ones its button ticks off
const supps = days => { const on = {}, what = {}; for (let i = 0; i < 28; i++) { const d = addDays(new Date(), i), l = days.includes(dow(d)) ? X.openOn(ymd(d)) : []; if (l.length) { on[ymd(d)] = l.map(s => s.name).join(', '); what[ymd(d)] = l.map(s => s.id).join(' '); } } return { on, what }; };
export const hasPlan = () => T.hasPlan();
function remindNow() {
  const r = S.settings().remind, today = ymd(), out = [], trained = !!S.active() || S.sessions().some(s => ymd(s.start) === today), next = T.nextPlanned() || null, ate = S.mealsOn(today).filter(e => !e.plan).reduce((a, e) => Math.max(a, e.created || e.at || 0), 0);
  if (r.train.on) out.push({ id: 'train', at: r.train.at, ...(r.train.plan && hasPlan() ? { on: plan() } : { days: r.train.days }), title: 'Time to train', text: (next?.workout || T.rotation())?.name || 'Your workouts are waiting.', done: trained ? today : '', go: 'start' });
  if (r.weigh.on && S.feature('weight')) out.push({ id: 'weigh', at: r.weigh.at, days: r.weigh.days, title: 'Weigh-in', text: 'Best before breakfast.', done: S.weightOn(today) ? today : '', go: 'weigh' });
  if (r.food.on) out.push({ id: 'food', at: r.food.at, days: r.food.days, title: 'What did you eat?', text: 'Log it while you still remember.', last: ate, within: 3 * 36e5, go: 'meals' });
  if (r.supps.on && X.list().length) out.push({ id: 'supps', at: r.supps.at, ...supps(r.supps.days), title: 'Supplements', text: '', done: '', go: 'supps', tick: 'Taken' });
  return JSON.stringify(out);
}
// "Taken" was tapped in a notification, maybe while the app was closed or asleep. The phone keeps the tap until this asks for it: at the start, and
// whenever the app is on the screen again.
const tickNews = () => { for (const { id, day, what } of phone.ticked()) if (id === 'supps' && day <= ymd()) X.takeThese(day, String(what).split(' ')); };
let shown = '', reminded = '';
const later = debounce(() => { const w = widgetNow(), r = remindNow(); if (w !== shown) phone.widget(shown = w); if (r !== reminded) phone.remind(reminded = r); }, 700);

// ---------- Automatic backup ----------
let saving = false;
export const autoState = () => S.getKV('autoBackup') || {};                       // { at, error }: the last one, and what went wrong since
export async function autoBackup(force) {
  const { every, photos } = S.settings().autoBackup, { at = 0 } = autoState();
  if (saving || !phone.info.folder || (!force && (!S.hasOwnData() || Date.now() - at < every * DAY - 6 * 36e5))) return false;
  saving = true;
  try {
    const b = await B.make({ photos }), d = new Date(), time = `${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}`;
    await phone.file(b.file, B.fileName().replace('.json', `-${time}.json`), 'folder'); S.setKV('autoBackup', { at: Date.now() }); return true;
  } catch (e) { S.setKV('autoBackup', { at: at || undefined, error: e.message || 'It could not be saved.' }); return false; } finally { saving = false; }
}

// ---------- Shortcuts, notifications, the widget, and files you were sent ----------
const out = then => nav.closeSheets(then, true);
const GO = {
  log: () => out(() => S.active() && nav.topScreen().name !== 'log' && nav.openPath(['log'])),
  start: () => { if (S.active()) { GO.log(); return; } out(() => { const n = T.nextPlanned(), w = !n && T.rotation(); if (n) startPlanned(n); else if (w) startWorkout(w.id); else nav.tab('train'); }); },
  train: () => out(() => { const w = T.nextPlanned()?.workout || T.rotation(); if (w) nav.openPath(['train'], ['workout', { id: w.id }]); else nav.tab('train'); }),
  meals: () => out(() => openDay(ymd())),
  food: () => out(() => add(ymd(), F.mealNow())),
  scan: () => out(() => scanFood(id => nav.sheet('amount', { f: id, date: ymd(), meal: F.mealNow(), onAdd: l => nav.toast(`Added to ${F.low(F.mealName(l[0].meal))}.`) }))),
  weigh: () => out(() => weigh()),
  supps: () => out(() => openDay(ymd(), 'stack')),
};
async function open() {
  const x = phone.received(); if (!x) return;
  if (x.error) { nav.toast(x.error); return; }
  if (!x.file) { GO[x.go]?.(); return; }
  try {
    const file = await phone.incoming(x), first = (await file.slice(0, 20000).text()).split('\n')[0]; let head = null; try { head = JSON.parse(first); } catch (e) { /* something shorter than a backup, or not ours: the import says so */ }
    nav.closeSheets(() => nav.sheet(B.isBackup(head) || first.startsWith('{"app":"gryf"') ? 'restore' : 'import', { file }));
  } catch (e) { nav.toast(e.message); }
}

// ---------- Starting ----------
export const before = () => db.keepCopy(second);
// Once the log is there, but before the first screen is drawn.
export function between() {
  if (S.active() && nav.getStack().length === 1) nav.go('log');                   // Back to the workout that is running
  if (db.returned) S.setKV('cameBack', Date.now());
}
export function after() {
  try { restNews(JSON.parse(phone.info.rest || 'null')); } catch (e) { /* nothing happened meanwhile */ }
  S.follow(() => { rightNow(); later(); }); rightNow(); later();
  document.addEventListener('visibilitychange', () => { if (document.hidden) later.flush(); });      // The home screen comes next, and the widget is on it
  tickNews(); phone.when('ticked', tickNews); document.addEventListener('visibilitychange', () => { if (!document.hidden) tickNews(); });
  phone.when('rest', restNews); phone.when('open', open);
  // The screen listens only after it was drawn once
  setTimeout(open, 80);
  const check = () => { if (document.hidden) return; later(); autoBackup(); };
  setTimeout(() => { check(); document.addEventListener('visibilitychange', check); }, 15000);
  // Once a day, or when there is no copy yet, both are compared
  setTimeout(() => { let day = null; try { day = localStorage.getItem('gymtracker-compared'); } catch (e) { /* no matter */ } if (day !== ymd() || !Object.keys(phone.mirrored()).length) compare().then(() => { try { localStorage.setItem('gymtracker-compared', ymd()); } catch (e) { /* no matter */ } }); }, 5000);
}
