// Drives the app on a phone or a simulated one: taps, reads the page, presses keys, takes pictures of the screen.
import { execFileSync } from 'child_process'; import fs from 'fs';
export const APP = 'io.github.normaldoctor.gymtracker', OUT = process.env.OUT || 'out';
export const adb = (...a) => execFileSync('adb', a, { maxBuffer: 1 << 28, timeout: 90000 }).toString().replace(/\r/g, '');
export const sh = c => { try { return adb('shell', c).trim(); } catch (e) { return `failed: ${String(e.stderr || e.message).trim()}`; } };
export const wait = ms => new Promise(r => setTimeout(r, ms));
export async function until(f, what, ms = 15000) { const t = Date.now(); for (;;) { let v; try { v = await f(); } catch (e) { v = null; } if (v) return v; if (Date.now() - t > ms) throw new Error('waited in vain: ' + what); await wait(200); } }
fs.mkdirSync(OUT + '/shots', { recursive: true });
let n = 0, bad = 0, good = 0;
export const shot = name => { const f = `${OUT}/shots/${String(++n).padStart(2, '0')}-${name}.png`; fs.writeFileSync(f, execFileSync('adb', ['exec-out', 'screencap', '-p'], { maxBuffer: 1 << 28 })); };
export const ok = (is, what, more = '') => { if (is) good++; else bad++; console.log(`${is ? 'ok  ' : 'FAIL'} ${what}${!is && more !== '' ? `  [${typeof more === 'string' ? more : JSON.stringify(more)}]` : ''}`); return !!is; };
export const note = (...a) => console.log('    ', ...a);
// A phone that has just started is busy with itself, and its own parts may stop answering. So wait until it has settled.
async function calm() {
  const t = Date.now(); let still = 0, load = 0;
  while (still < 2 && Date.now() - t < 300000) { const all = nodes(), stuck = all.some(x => /isn.t responding/.test(x.text)) && all.find(x => x.text === 'Wait'); load = parseFloat(sh('cat /proc/loadavg')); if (stuck) { sh(`input tap ${stuck.x} ${stuck.y}`); still = 0; } else still = load < 2.5 ? still + 1 : 0; await wait(5000); }
  note(`the phone has settled after ${Math.round((Date.now() - t) / 1000)} s, load ${load}`);
}
// Runs a test. If it gets stuck, there is a picture and the text of the page.
export async function run(f) { try { await calm(); await f(); } catch (e) { ok(false, `stopped: ${e.message}`); try { shot('stopped'); note((await text()).replace(/\n+/g, ' | ').slice(0, 500)); } catch (x) { note('no page'); } note(String(e.stack).split('\n').filter(l => l.includes('/test/') && !l.includes('phone.mjs')).slice(0, 2).join(' ')); } finish(); }
export function finish() {
  const log = sh('logcat -d -v time'); ok(!log.includes(`ANR in ${APP}`), 'the app always answered', (log.match(new RegExp(`ANR in ${APP}[^]{0,300}`)) || [])[0]); ok(!new RegExp(`FATAL EXCEPTION[^]{0,200}${APP}`).test(log), 'and never crashed', (log.match(/FATAL EXCEPTION[^]{0,600}/) || [])[0]);
  if (log.includes(`ANR in ${APP}`)) try { adb('root'); execFileSync('sleep', ['3']); fs.writeFileSync(`${OUT}/anr.txt`, sh('cat $(ls -t /data/anr/anr_* | head -1)').slice(0, 60000)); } catch (e) { note('no trace'); }
  console.log(`\n${good} fine, ${bad} failed`); fs.writeFileSync(`${OUT}/log.txt`, log.split('\n').filter(l => /gymtracker|GymTracker|chromium|cr_|CameraService|AndroidRuntime|ANR|ActivityManager|ActivityTaskManager|WindowManager/.test(l) && !/AppsFilter|computeSectionName|InsetsS|ImeTracker|try handler/.test(l)).join('\n')); process.exit(bad ? 1 : 0);
}

// ---------- The page inside the app ----------
let ws = null, id = 0; const open = new Map();
export async function connect() {
  ws?.close(); ws = null;
  const pid = await until(() => sh(`pidof ${APP}`).match(/^\d+/)?.[0], 'the app runs'); await until(() => sh('cat /proc/net/unix').includes(`webview_devtools_remote_${pid}`), 'the page can be reached');
  adb('forward', 'tcp:9333', `localabstract:webview_devtools_remote_${pid}`);
  const page = await until(async () => (await (await fetch('http://127.0.0.1:9333/json')).json()).find(p => p.type === 'page' && p.url.includes('appassets')), 'a page');
  ws = new WebSocket(page.webSocketDebuggerUrl.replace('localhost', '127.0.0.1')); await new Promise((r, no) => { ws.onopen = r; ws.onerror = () => no(new Error('no connection to the page')); });
  ws.onmessage = e => { const m = JSON.parse(e.data), f = open.get(m.id); if (f) { open.delete(m.id); m.error ? f[1](new Error(m.error.message)) : f[0](m.result); } };
}
export const send = (method, params = {}) => new Promise((ok, no) => { const i = ++id; open.set(i, [ok, no]); setTimeout(() => open.delete(i) && no(new Error('no answer to ' + method)), 20000); ws.send(JSON.stringify({ id: i, method, params })); });
export async function js(code) { const r = await send('Runtime.evaluate', { expression: code, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; }
export const text = () => js('document.body.innerText');
export const has = async t => (await text()).includes(t);
// Finds something you can tap by its text or label, scrolls to it and gives its middle.
const FIND = `(t, nth = 0, sel = 'button,a,label,[role=button],[role=switch],[role=radio],[role=tab],input,textarea') => { const dialogs = [...document.querySelectorAll('[role=dialog]')], top = dialogs.length ? dialogs[dialogs.length - 1] : document, say = e => (e.getAttribute('aria-label') || e.innerText || e.placeholder || '').trim().replace(/\\s+/g, ' '); const all = [...top.querySelectorAll(sel)].filter(e => e.offsetParent !== null || getComputedStyle(e).position === 'fixed'), e = (all.filter(x => say(x) === t)[nth]) || (all.filter(x => say(x).startsWith(t))[nth]) || (all.filter(x => say(x).includes(t))[nth]); if (!e) return null; const r0 = e.getBoundingClientRect(); if (r0.top < 60 || r0.bottom > innerHeight - 70) e.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, say(e)]; }`;
export async function tap(t, nth = 0) {
  const p = await until(() => js(`(${FIND})(${JSON.stringify(t)}, ${nth})`), `something to tap: ${t}`, 8000); await wait(60);
  const [x, y] = await js(`(${FIND})(${JSON.stringify(t)}, ${nth})`) || p;
  await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await wait(30); await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(350);
}
// A finger on the screen itself, for what Android only allows right after a real touch. e: code that gives the element.
export async function touch(e) {
  await js(`(${e}).scrollIntoView({ block: 'center', behavior: 'instant' })`); await wait(400);
  const [x, y, dpr] = await js(`(() => { const r = (${e}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, devicePixelRatio]; })()`), top = +(sh('dumpsys window').match(/statusBars.*?frame=\[0,0\]\[\d+,(\d+)\]/) || [0, 136])[1];
  sh(`input tap ${Math.round(x * dpr)} ${Math.round(y * dpr + top)}`); await wait(500);
}
export const seen = t => until(() => has(t), `text: ${t}`, 10000);

// ---------- The phone around it ----------
export const key = k => sh(`input keyevent ${k}`);
// A new app asks what to use first. Most tests take the defaults.
export const start = async (extra = '', leaveSetup = false) => { key('WAKEUP'); sh('wm dismiss-keyguard'); sh(`am start -W -n ${APP}/.Main ${extra}`); await wait(1200); if (!awakeScreen()) { key('WAKEUP'); sh('wm dismiss-keyguard'); await wait(1000); } await connect(); await until(() => js(`!!document.querySelector('.screen')`), 'the first screen', 8000).catch(() => null); if (!leaveSetup && await js(`!!document.querySelector('.setup .dock') && innerHeight > 0`).catch(() => false)) await tap('Use defaults'); };      // The lock screen goes dark after ten seconds, even right now
export const stop = () => sh(`am force-stop ${APP}`);
// Ends the app the way Android does it when it needs the memory
export async function end() { const pid = sh(`pidof ${APP}`); sh(`run-as ${APP} kill -9 ${pid}`); await wait(600); if (sh(`pidof ${APP}`) === pid) { try { execFileSync('adb', ['root'], { timeout: 12000 }); } catch (e) { note('adb root took too long'); } await wait(4000); sh(`kill -9 ${pid}`); await wait(600); } const now = sh(`pidof ${APP}`); ok(now !== pid, 'the app was ended', [pid, now]); }
export function nodes() { sh('rm -f /data/local/tmp/ui.xml; uiautomator dump /data/local/tmp/ui.xml'); const x = sh('cat /data/local/tmp/ui.xml'); return [...x.matchAll(/<node [^>]*>/g)].map(([t]) => { const g = k => (t.match(new RegExp(` ${k}="([^"]*)"`)) || [])[1] || '', b = g('bounds').match(/\d+/g)?.map(Number) || [0, 0, 0, 0]; return { text: g('text').replace(/&amp;/g, '&'), label: g('content-desc'), id: g('resource-id'), pkg: g('package'), x: (b[0] + b[2]) / 2, y: (b[1] + b[3]) / 2 }; }); }
export async function press(t, ms = 12000, pkg = null) { const look = () => { const all = nodes(), stuck = all.some(x => /isn.t responding/.test(x.text)) && all.find(x => x.text === 'Wait'); if (stuck) { note(all.find(x => /isn.t responding/.test(x.text)).text); sh(`input tap ${stuck.x} ${stuck.y}`); return []; } return all; };
  const f = await until(() => look().find(x => (!pkg || pkg.test(x.pkg)) && (t instanceof RegExp ? t.test(x.text) || t.test(x.label) : x.text === t || x.label === t)), `on the screen: ${t}`, ms); sh(`input tap ${f.x} ${f.y}`); await wait(700); return f; }
export const screenText = () => nodes().map(x => x.text || x.label).filter(Boolean).join(' | ');
export const awakeScreen = () => /mWakefulness=Awake/.test(sh('dumpsys power'));
