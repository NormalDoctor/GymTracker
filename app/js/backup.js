// Backups: your whole log in one file. And safety copies, which the app keeps on the phone by itself.
//
// A backup is a text file with one JSON object on each line. That way a file with hundreds of photos can be written and read
// piece by piece, without filling up the phone's memory:
//   first line   what this is, from when, and how much it holds
//   second line  the log: compressed ("gz", as base64), or as it is ("data") where the browser can't compress
//   then         one line for each photo
//   last line    {"end":true}, which shows that nothing was cut off
import * as S from './store.js';
import * as db from './db.js';
import * as G from './lib/gyms.js';
import { BUILD, VERSION } from './version.js';
import { big, fold, plural, ymd } from './lib/util.js';

const LOG = db.STORES.filter(n => n !== 'photos');
const asData = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => no(r.error); r.readAsDataURL(blob); });
const from64 = t => { if (Uint8Array.fromBase64) return Uint8Array.fromBase64(t); const bin = atob(t), a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return a; };
const through = (blob, stream) => new Response(blob.stream().pipeThrough(stream));
const canZip = typeof CompressionStream === 'function' && typeof DecompressionStream === 'function';

// The mark in everything the app writes. It is the full name, because "GymTracker" alone stands in what chatbots make (lib/plain.js), and
// earlier versions would take one for the other. Files from every version stay readable: the app had other names before, and they began like this.
export const MARK = 'io.github.normaldoctor.gymtracker';
export const ours = o => o?.app === MARK || /^(gym|gryf)/.test(o?.app);

// ---------- What a log holds, in numbers ----------
const COUNTED = [['sessions', 'workout done', 'workouts done'], ['meals', 'food logged', 'foods logged'], ['weights', 'weigh-in'], ['workouts', 'workout plan'], ['programs', 'program'], ['exercises', 'exercise'], ['recipes', 'recipe'], ['foods', 'food'], ['photos', 'photo']];
const real = l => l.filter(o => !o.hidden && !o.gone && !o.plan && !(o.star != null && Object.keys(o).length <= 5)).length;
export const holdsText = h => COUNTED.filter(([n]) => h?.[n]).map(([n, one, many]) => plural(h[n], one, many).replace(/^\d+/, x => big(+x))).join(', ') || 'nothing yet';
const holdsOf = (rows, photos) => ({ ...Object.fromEntries(COUNTED.filter(([n]) => n !== 'photos').map(([n]) => [n, real(rows(n))])), photos });
export const holdsNow = async () => holdsOf(S.rows, (await db.keys('photos').catch(() => [])).length);

// ---------- Writing ----------
async function logText() {
  S.flush(); await db.settled();
  const parts = ['{'];
  for (const [i, n] of LOG.entries()) { parts.push(`${i ? ',' : ''}"${n}":[`); (await db.texts(n)).forEach((t, j) => { if (j) parts.push(','); parts.push(t); }); parts.push(']'); }
  parts.push('}');
  return new Blob(parts, { type: 'application/json' });
}
const zipped = async blob => through(blob, new CompressionStream('gzip')).blob();
export const squeeze = async blob => (canZip ? (await asData(await zipped(blob))).split(',')[1] : null);                            // To compressed base64, and back
export const unsqueeze = async t => through(new Blob([from64(t)]), new DecompressionStream('gzip')).text();
export const fileName = (at = Date.now()) => `gymtracker-backup-${ymd(at)}.json`;
// Returns the file, ready to be saved or sent.
export async function make({ photos = true, step } = {}) {
  const text = await logText(), ids = photos ? await db.keys('photos') : [], holds = { ...await holdsNow(), photos: ids.length };
  const head = { app: MARK, kind: 'backup', format: 2, saved: new Date().toISOString(), version: VERSION, build: BUILD, schema: S.SCHEMA, holds, about: 'A backup of GymTracker, the workout and meal log. To use it, open the app and go to Settings, Your data, Restore.' };
  const parts = [JSON.stringify(head), '\n'];
  if (canZip) parts.push('{"gz":"', await squeeze(text), '"}\n'); else parts.push('{"data":', text, '}\n');
  let n = 0;
  for (const id of ids) {
    const p = await db.photo(id);
    if (p?.blob) parts.push(new Blob([JSON.stringify({ id: p.id, created: p.created, photo: await asData(p.blob) }), '\n']));       // As a blob it no longer takes up memory
    step?.(++n / ids.length);
  }
  parts.push('{"end":true}\n');
  return { file: new Blob(parts, { type: 'application/json' }), holds };
}

// ---------- Reading. Whatever is in the file, only rows that look right are used. ----------
const isDay = v => typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v), num = Number.isFinite, web = o => (o.link && !/^https?:\/\//i.test(o.link) ? { ...o, link: '' } : o);
const own = n => o => S.isPreset(n, o.id) || o.hidden || o.gone || typeof o.name === 'string';
const GOOD = {
  meals: o => isDay(o.date) && typeof o.meal === 'string' && num(o.at), sessions: o => num(o.start) && Array.isArray(o.items) && o.items.every(i => i && Array.isArray(i.sets)), days: o => isDay(o.id), weights: o => isDay(o.id) && o.kg > 0,
  workouts: o => own('workouts')(o) && (S.isPreset('workouts', o.id) || o.hidden || Array.isArray(o.items)), programs: o => own('programs')(o) && (S.isPreset('programs', o.id) || o.hidden || Array.isArray(o.pattern)), recipes: o => own('recipes')(o) && (S.isPreset('recipes', o.id) || o.hidden || o.gone || Array.isArray(o.items)), exercises: own('exercises'), foods: own('foods'), shopping: o => typeof o.name === 'string', kv: o => 'value' in o && o.id !== 'unfinished',
};
const rowsOf = (data, n) => (Array.isArray(data?.[n]) ? data[n] : []).filter(o => o && typeof o === 'object' && typeof o.id === 'string' && (GOOD[n]?.(o) ?? true)).map(web);
const tidy = data => Object.fromEntries(LOG.map(n => [n, rowsOf(data, n)]));

async function* lines(file) {
  const r = file.stream().getReader(), dec = new TextDecoder(); let parts = [];
  for (;;) {
    const { done, value } = await r.read(); let t = done ? dec.decode() : dec.decode(value, { stream: true }), i;
    while ((i = t.indexOf('\n')) >= 0) { parts.push(t.slice(0, i)); yield parts.join(''); parts = []; t = t.slice(i + 1); }
    parts.push(t);
    if (done) { const rest = parts.join(''); if (rest.trim()) yield rest; return; }
  }
}
const NOT = 'This file is not a GymTracker backup.';
export const isBackup = head => ours(head) && (head.kind === 'backup' || (head.app === 'gryf' && !!head.data));
export async function read(file) {
  let head = null, data = null, whole = false; const photos = [];
  for await (const line of lines(file)) {
    let o; try { o = JSON.parse(line); } catch (e) { if (!head) throw new Error(NOT); break; }                                    // Cut off in the middle
    if (!head) {
      if (!isBackup(o)) throw new Error(NOT);
      head = o;
      if ((o.schema || 1) > S.SCHEMA || o.format > 2) throw new Error('This backup comes from a newer version of GymTracker. Update the app first, then restore it.');
      if (o.data) {                                                // The first kind of backup: everything in one object
        data = o.data; whole = true;
        for (const p of Array.isArray(o.data.photos) ? o.data.photos : []) try { photos.push({ id: p.id, created: p.created, blob: S.fromData(p.blob) }); } catch (e) { /* skip a broken picture */ }
      }
    } else if (typeof o.gz === 'string') { try { data = JSON.parse(await unsqueeze(o.gz)); } catch (e) { throw new Error(canZip ? 'This backup is damaged, so nothing was changed. Try another copy of the file.' : 'This browser is too old to open the backup. Update your phone first.'); } }
    else if (o.data) ({ data } = o);
    else if (typeof o.photo === 'string' && typeof o.id === 'string' && /^data:image\/[a-z+]+;base64,/.test(o.photo)) { try { photos.push({ id: o.id, created: o.created, blob: S.fromData(o.photo) }); } catch (e) { /* skip a broken picture */ } }
    else if (o.end) whole = true;
  }
  if (!head) throw new Error(NOT);
  if (!data) throw new Error('This backup is damaged, so nothing was changed. Try another copy of the file.');
  data = tidy(data);
  return { at: Date.parse(head.saved) || null, version: head.version, schema: head.schema || 1, data, photos, whole, holds: holdsOf(n => data[n], photos.length) };
}

// ---------- Restoring ----------
// Puts the phone back to what is in the backup. What was there before is kept as a safety copy, so this can be undone.
export async function restore(b) {
  const copy = S.hasOwnData() ? await keepCopy('restore') : null;
  await S.replaceAll({ ...b.data, photos: b.photos });
  if (b.at) S.setKV('lastBackup', b.at);
  return copy;
}
// Single values: taken over when there is none here, and put together where they are lists of their own. In those, what you have stays as it is.
const TAKE = ['targets', 'targetLog', 'body', 'weightGoal', 'activeProgram', 'myWeek', 'order', 'prices', 'supps', 'machines', 'sets'];
const JOIN = {
  prices: (theirs, mine) => ({ ...theirs, ...mine }), sets: (theirs, mine) => ({ ...theirs, ...mine }),
  machines: (theirs, mine) => { const out = { ...theirs, ...mine }; for (const ex in theirs) if (mine[ex]) out[ex] = { ...theirs[ex], ...mine[ex] }; return out; },
  supps: (theirs, mine) => [...mine, ...theirs.filter(x => !mine.some(s => s.id === x.id || fold(s.name) === fold(x.name)))],
};
// Their gyms are matched with the ones here first, because workouts and setups say which gym they belong to. One without it belongs to the first.
function withGyms(kv, sessions) {
  const was = G.all()[0].id, to = G.merge(kv.find(o => o.id === 'gyms')?.value), home = G.all()[0].id, at = id => to[id || ''] || id, mine = S.getKV('machines');
  const move = (m, to) => Object.fromEntries(Object.entries(m).map(([ex, { '': old, ...l }]) => [ex, { ...(old ? { [to('')]: old } : {}), ...Object.fromEntries(Object.entries(l).map(([id, v]) => [to(id), v])) }]));
  if (mine) S.setKV('machines', move(mine, id => (!id || id === was ? home : id)));
  return { kv: kv.map(o => (o.id === 'machines' && o.value ? { ...o, value: move(o.value, at) } : o)), sessions: sessions.map(s => { const { gym, ...rest } = s, g = at(gym); return g === home ? rest : { ...rest, gym: g }; }) };
}
// Adds what is missing here. Where both have the same thing, the one changed last wins. Your settings stay.
export async function combine(b) {
  if (b.schema !== S.SCHEMA) throw new Error('This backup is from an older version, so it can only replace what is here.');
  const copy = await keepCopy('restore'), waits = [db.addPhotos(b.photos)];
  let added = 0; const their = { ...b.data, ...withGyms(b.data.kv, b.data.sessions) };
  for (const n of LOG) {
    if (n === 'plans') continue;                                    // Not used any more
    if (n === 'kv') { for (const { id, value } of their.kv) { const mine = S.getKV(id); if (mine == null ? TAKE.includes(id) : JOIN[id]) S.setKV(id, mine == null ? value : JOIN[id](value, mine)); } continue; }
    const mine = new Map(S.rows(n).map(o => [o.id, o])), list = their[n].filter(o => { const x = mine.get(o.id); return !x || (o.updated || 0) > (x.updated || 0); });
    added += list.length; if (list.length) waits.push(S.saveMany(n, list));
  }
  S.joinCopies(); await Promise.all(waits);
  return { copy, added };
}

// ---------- Safety copies ----------
// They live in a database of their own, so whatever happens to the log, they don't change. The newest five are kept.
// Photos never change, so each one is stored once, however many copies it belongs to.
// The database keeps the name it got on the first day. That was another one before 27 December 2026, so it is looked up.
const KEEP = 5;
let found = null;
const boxName = () => (found ||= Promise.resolve(indexedDB.databases?.()).then(l => l?.map(d => d.name).find(n => /^gym\w+-copies$/.test(n)), () => null).then(n => n || 'gymtracker-copies'));
const box = (mode, use) => boxName().then(name => new Promise((ok, no) => {
  const r = indexedDB.open(name, 1);
  r.onupgradeneeded = () => { r.result.createObjectStore('copies', { keyPath: 'id' }); r.result.createObjectStore('photos', { keyPath: 'id' }); };
  r.onerror = () => no(r.error);
  r.onsuccess = () => { const d = r.result, tx = d.transaction(['copies', 'photos'], mode), q = use(tx.objectStore('copies'), tx.objectStore('photos')); tx.oncomplete = () => { d.close(); ok(Array.isArray(q) ? q.map(x => x.result) : q?.result); }; tx.onabort = () => { d.close(); no(tx.error || new Error('Not saved')); }; };
}));
export const WHY = { update: 'Before an update', restore: 'Before restoring', week: 'Kept every week', undo: 'Made by you' };
export async function keepCopy(why) {
  const text = await logText(), body = canZip ? await zipped(text) : text, data = await body.arrayBuffer(), holds = await holdsNow(), at = Date.now();
  // Restoring replaces the photos too, so that copy takes them along. Updates never touch them.
  const ids = why === 'restore' && holds.photos ? await db.keys('photos') : null, have = ids && new Set(await box('readonly', (c, p) => p.getAllKeys())); let extra = 0;
  if (ids) for (const id of ids) { const p = await db.photo(id); if (!p) continue; extra += p.blob.size; if (!have.has(id)) { const b = await db.asBytes(p); await box('readwrite', (c, s) => s.put(b)); } }
  let id = String(at); const all = await copies(); while (all.some(c => c.id === id)) id += '0';
  await box('readwrite', c => c.put({ id, at, why, version: VERSION, schema: S.SCHEMA, holds, zip: canZip, body: data, photos: ids, bytes: body.size + extra }));
  await tidyBox(); return id;
}
async function tidyBox() {
  const all = await copies(), used = new Set(all.slice(0, KEEP).flatMap(c => c.photos || [])), there = await box('readonly', (c, p) => p.getAllKeys());
  await box('readwrite', (c, p) => { for (const x of all.slice(KEEP)) c.delete(x.id); for (const id of there) if (!used.has(id)) p.delete(id); });
}
export const copies = async () => { try { return ((await box('readonly', c => c.getAll())) || []).sort((a, b) => b.at - a.at || (a.id < b.id ? 1 : -1)); } catch (e) { return []; } };
export const dropCopies = () => box('readwrite', (c, p) => { c.clear(); p.clear(); }).catch(() => {});
// Goes back to a safety copy. The state before that is kept as a copy as well.
export async function goBack(id, { keep = true } = {}) {
  const c = await box('readonly', s => s.get(id)); if (!c) throw new Error('This copy is gone.');
  const body = new Blob([c.body]), data = tidy(JSON.parse(await (c.zip ? through(body, new DecompressionStream('gzip')) : new Response(body)).text())), photos = c.photos ? (await box('readonly', (x, p) => c.photos.map(i => p.get(i)))).filter(Boolean).map(db.asPhoto) : null;
  if (keep) await keepCopy('restore');
  await S.replaceAll({ ...data, photos });                          // null: the photos on the phone stay as they are
}
// Once a week, quietly.
export async function weekly() {
  if (!S.isPersistent() || !S.hasOwnData()) return false;
  const last = (await copies())[0]; if (last && Date.now() - last.at < 7 * 864e5) return false;
  await keepCopy('week'); return true;
}

// ---------- Reminder ----------
export const lastBackup = () => S.getKV('lastBackup') || null;
export const markSaved = () => { S.setKV('lastBackup', Date.now()); S.setKV('backupLater', null); };
// Due a month after the last backup, or two weeks after you started, if there is something of your own to lose.
export function due(now = Date.now()) {
  if (!S.settings().remindBackup || !S.isPersistent() || now < (S.getKV('backupLater') || 0)) return false;
  const last = lastBackup(); if (last) return now - last > 30 * 864e5;
  const first = S.firstOwn(); return !!first && now - first > 14 * 864e5;
}
export const later = () => S.setKV('backupLater', Date.now() + 7 * 864e5);
