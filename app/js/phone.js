// The way from the app to the phone. Only the Android app has it: there the shell around the page offers GymTrackerPhone, with
// the few things a web page may not do. In the web version "android" is false and nothing in here runs.
const P = window.GymTrackerPhone || null, root = document.documentElement;
export const android = !!P;
export const info = P ? JSON.parse(P.info()) : {};                               // What the phone said at the start, kept up to date below

// ---------- What the phone tells the app ----------
const on = {};
export const when = (name, f) => { (on[name] ||= new Set()).add(f); return () => on[name].delete(f); };
const once = name => new Promise(ok => { const off = when(name, d => { off(); ok(d); }); });
if (P) {
  root.dataset.theme = info.dark ? 'dark' : 'light';
  (window.GYMTRACKER ||= {}).on = (name, d = {}) => {
    if (name === 'dark') { info.dark = d.on; root.dataset.theme = d.on ? 'dark' : 'light'; }
    if (name === 'keys') document.body.classList.toggle('typing', d.open);
    if (name === 'notify') info.notify = d.on;
    if (name === 'folder' && d.name) info.folder = d.name;
    if (name === 'sound' && 'name' in d) info.sound = d.name;
    [...(on[name] || [])].forEach(f => f(d));
  };
}

// ---------- Look ----------
let said = '';
export const bars = (color, dark) => { if (P && said !== color + dark) { said = color + dark; P.bars(color, !!dark); } };
export const look = theme => P?.look(theme);
export const ready = () => P?.ready();
export const remember = text => P?.remember(text);

// ---------- Training ----------
export const awake = on => P?.awake(on);
export const overLock = on => P?.overLock(on);
export const bright = on => P?.bright?.(on);                                     // The screen at its brightest, for a QR code
export const ring = (sound, vibrate) => P?.ring(!!sound, !!vibrate);
// The running rest, as text, or nothing when there is none. Returns whether the phone will ring by itself.
export const rest = text => !!P?.rest(text);

// ---------- Questions the phone asks you. Each resolves to what came of it. ----------
export const askNotify = () => { const r = once('notify'); P.ask('notify'); return r; };
export const askFolder = () => { const r = once('folder'); P.ask('folder'); return r; };
export const askCamera = () => { const r = once('camera'); P.ask('camera'); return r; };
export const askSound = () => { const r = once('sound'); P.ask('sound'); return r; };
export const openSettings = () => P?.ask('settings');
// Phones by Xiaomi hold new apps back with switches of their own. What they say about them: 1 allowed, 0 not allowed, -1 nothing
export const xiaomi = info.maker === 'xiaomi';
export const holds = () => (P?.holds ? JSON.parse(P.holds()) : {});
export const openMaker = what => P?.ask('maker:' + what);
export const dropFolder = () => { info.folder = null; P?.forget('folder'); };
export const dropSound = () => { info.sound = ''; P?.forget('sound'); };

// ---------- Files ----------
// Handed over in pieces, so a backup with hundreds of photos doesn't have to fit into memory twice.
const PIECE = 3 * 2 ** 19, waiting = new Map();
when('file', d => { const w = waiting.get(d.id); if (!w) return; waiting.delete(d.id); if (d.error) w.no(new Error(d.error)); else w.ok(d.ok); });
const as64 = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.slice(r.result.indexOf(',') + 1)); r.onerror = () => no(r.error); r.readAsDataURL(blob); });
// how: 'save' asks where to, 'send' opens the list of apps, 'folder' is the one for automatic backups, 'keep' a photo for the second copy.
// Resolves to true, or to false when you changed your mind.
export async function file(blob, name, how, title = name) {
  const id = P.begin(name, (blob.type || 'application/json').split(';')[0]); if (!id) throw new Error("There isn't enough space on this phone.");
  for (let i = 0; i < blob.size; i += PIECE) if (!P.add(id, await as64(blob.slice(i, i + PIECE)))) throw new Error("There isn't enough space on this phone.");
  return new Promise((ok, no) => { waiting.set(id, { ok, no }); P.end(id, how, title); });
}
export const sendText = (title, text) => P.sendText(title, text);
export const copyText = text => P.copy(text);
export const received = () => { const t = P?.next(); return t ? JSON.parse(t) : null; };
export const incoming = async ({ file: id, name }) => { const r = await fetch('~in/' + id); if (!r.ok) throw new Error("The file couldn't be opened."); return new File([await r.blob()], name); };

// ---------- The second copy of the log ----------
export const mirror = (rows, how = '') => P.mirror(JSON.stringify(rows), how);
export const mirrored = () => JSON.parse(P.mirrored());
// Clears the damaged storage of the page and starts the app again. The second copy then fills it.
export const startOver = () => P.forget('storage');
export const mirrorText = () => fetch('~copy').then(r => (r.ok ? r.text() : ''));
export const mirrorPhoto = id => fetch('~photo/' + id).then(r => (r.ok ? r.arrayBuffer() : null));

// ---------- Reminders and widget ----------
export const remind = text => P.remind(text);
// What you ticked off with the button of a reminder: [{ id, day, what }]. The phone hands each of them over once.
export const ticked = () => (P?.ticked ? JSON.parse(P.ticked()) : []);
export const widget = text => P.widget(text);
export const addWidget = kind => P.addWidget(kind);
export const widgets = () => P?.widgets() || 0;
