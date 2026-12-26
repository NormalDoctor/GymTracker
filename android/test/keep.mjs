// Nothing gets lost: the storage of the page is cleared, the app is ended, installed over, and the phone restarted.
import { APP, OUT, adb, connect, finish, has, js, key, note, ok, press, run, seen, sh, shot, start, stop, tap, text, until, wait } from './phone.mjs';
const all = () => js(`(async () => { const db = await new Promise((ok, no) => { const q = indexedDB.open('gryf'); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }), out = {}, tx = db.transaction([...db.objectStoreNames]); for (const n of db.objectStoreNames) for (const o of await new Promise(r => { const q = tx.objectStore(n).getAll(); q.onsuccess = () => r(q.result); })) out[n + ' ' + o.id] = o.data ? 'photo of ' + o.data.byteLength : JSON.stringify(o); db.close(); const l = Object.entries(out).filter(([k]) => !/^kv (autoBackup|settings|noWelcome|cameBack)/.test(k)).sort((a, b) => a[0] < b[0] ? -1 : 1); return { n: l.length, chars: l.reduce((a, x) => a + x[1].length, 0), text: JSON.stringify(l) }; })()`);
const inside = c => { try { return adb('shell', `run-as ${APP} sh -c '${c}'`).trim(); } catch (e) { return 'failed: ' + (e.stderr || e.message); } };
run(async () => {
  await start(); await seen('Food today'); await tap('Settings'); await tap('Add sample workouts'); await wait(3500); await js('history.back()'); await wait(800); shot('sample');
  const a = await all(); ok(a.n > 5 && a.chars > 50000, `there is a log: ${a.n} rows, ${Math.round(a.chars / 1000)} kB`); await wait(6000);
  note(inside('ls -la databases app_webview/Default/IndexedDB; du -sk databases app_webview'));
  const second = inside('ls databases'); ok(second.includes('log.db'), 'the second copy exists', second);
  stop(); await wait(500); note(inside('rm -rf app_webview/Default/IndexedDB && ls app_webview/Default')); await start(); await wait(600); shot('back'); ok(await has('Your log is back.'), 'after Android cleared the storage the app says what happened', (await text()).slice(0, 200)); await tap('Good');
  const b = await all(); ok(b.text === a.text, `and everything is there again (${b.n} rows)`, [a.n, b.n, a.chars, b.chars]);
  stop(); await wait(300); await start(); await wait(800); ok(!(await has('Your log is back')), 'the next start is an ordinary one'); ok((await all()).text === a.text, 'with the same log');
  // Everything of the page gone, down to its folder
  stop(); inside('rm -rf app_webview'); await start(); await wait(800); ok((await all()).text === a.text, 'even when the whole web storage is gone');
  // Installed over
  note(adb('install', '-r', process.env.APK || 'out/gymtracker-test.apk').trim()); await start(); await wait(800); ok((await all()).text === a.text, 'a new version over the old one keeps the log'); ok(await has('Food today'), 'and opens as usual');
  // A broken storage: the start-up help offers the second copy
  stop(); note(inside('cd app_webview/Default/IndexedDB && for f in */*; do echo broken > $f; done; ls -la *')); await start(); await wait(3000); shot('broken'); note((await text()).slice(0, 300).replace(/\n+/g, ' | ')); if (await has('Use the second copy')) { await tap('Use the second copy').catch(() => {}); await wait(5000); await connect(); await wait(1500); shot('second'); } ok((await all()).text === a.text, 'a damaged storage comes back too', (await text()).slice(0, 200));
});
