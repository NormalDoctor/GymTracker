// A pretend phone for the browser: it writes down what the app asks for and answers like the Android app would.
export const FAKE = () => {
  const calls = window.__calls = [], say = (n, d) => setTimeout(() => window.GYMTRACKER.on(n, d), 5), files = {}; let copy = {}; try { copy = JSON.parse(localStorage.getItem('fake-copy') || '{}'); } catch (e) {}
  const state = window.__phone = { notify: false, folder: null, sound: '', next: [], widgets: 0, files, copy, restOk: true, folderFails: null };
  const log = (n, ...a) => { calls.push([n, ...a]); };
  window.GymTrackerPhone = {
    info: () => JSON.stringify({ sdk: 36, app: '1.1', web: '138', dark: matchMedia('(prefers-color-scheme: dark)').matches, notify: state.notify, folder: localStorage.getItem('fake-folder'), sound: '', nav: '', rest: localStorage.getItem('fake-rest') || '', canAdd: true, widgets: 0, maker: localStorage.getItem('fake-maker') || 'google' }), holds: () => JSON.stringify(state.holds || { start: 0, battery: -1, lock: 0, notes: -1 }),
    next: () => { const x = state.next.shift() || (localStorage.getItem('fake-next') || ''); localStorage.removeItem('fake-next'); return typeof x === 'string' ? x : JSON.stringify(x); },
    ready: () => log('ready'), remember: () => {}, bars: (c, d) => log('bars', c, d), look: t => log('look', t), awake: o => log('awake', o), overLock: o => log('overLock', o),
    rest: t => { log('rest', t); return state.restOk; }, ring: (s, v) => log('ring', s, v),
    ask: w => { log('ask', w); if (w === 'maker:lock') state.holds = { start: 0, battery: -1, lock: 1, notes: -1 }; if (w === 'notify') { state.notify = true; say('notify', { on: true }); } if (w === 'folder') { localStorage.setItem('fake-folder', 'Documents/GymTracker'); say('folder', { name: 'Documents/GymTracker' }); } if (w === 'sound') say('sound', { name: 'Morning bells' }); if (w === 'camera') say('camera', { on: state.camera !== false }); },
    forget: w => { log('forget', w); if (w === 'folder') localStorage.removeItem('fake-folder'); },
    begin: (name, type) => { const id = 'f' + Object.keys(files).length; files[id] = { name, type, parts: [] }; return id; }, add: (id, p) => { files[id].parts.push(p); return true; },
    end: (id, how, title) => { log('end', id, how, title, files[id].name); Object.assign(files[id], { how }); say('file', state.folderFails && how === 'folder' ? { id, ok: false, error: state.folderFails } : { id, ok: how !== 'cancel' }); },
    sendText: (t, x) => log('sendText', t, x), copy: t => log('copy', t),
    mirror: (rows, how) => { if (how === 'all') { state.old = { ...copy }; for (const k of Object.keys(copy)) delete copy[k]; } for (const [s, i, m, t] of JSON.parse(rows)) { if (m) copy[s + ' ' + i] = [m, t]; else delete copy[s + ' ' + i]; } localStorage.setItem('fake-copy', JSON.stringify(copy)); log('mirror', how, JSON.parse(rows).length); },
    mirrored: () => JSON.stringify(Object.fromEntries(Object.entries(copy).map(([k, v]) => [k, v[0]]))), remind: t => log('remind', t), ticked: () => { const x = localStorage.getItem('fake-ticked') || '[]'; localStorage.removeItem('fake-ticked'); return x; }, widget: t => log('widget', t), addWidget: k => { log('addWidget', k); return true; }, widgets: () => state.widgets,
  };
  // Asking for the phone's own barcode reader ends the real app, so nothing may touch it
  Object.defineProperty(window, 'BarcodeDetector', { get() { log('BarcodeDetector'); return undefined; } });
  // The addresses the shell answers
  const real = window.fetch; window.fetch = (u, o) => { u = String(u); if (u === '~copy') return Promise.resolve(new Response(Object.entries(copy).map(([k, [, t]]) => { const i = k.indexOf(' '); return `[${JSON.stringify(k.slice(0, i))},${JSON.stringify(k.slice(i + 1))},${t}]\n`; }).join(''))); if (u.startsWith('~in/')) return Promise.resolve(new Response(localStorage.getItem('fake-file') || 'nothing')); if (u.startsWith('~photo/')) return Promise.resolve(new Response(new Uint8Array([1, 2, 3]))); return real(u, o); };
};
