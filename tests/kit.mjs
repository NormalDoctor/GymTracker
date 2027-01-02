// What the tests of the newer features share: the app with a quiet start, a way to run code inside it, counting, pictures.
import * as where from '../tools/where.mjs';
import { open } from './lib.mjs';
export async function kit(folder, o = {}) {
  const dark = process.argv.includes('dark'), { p, errs, close } = await open({ dark, now: '2026-12-30T12:00:00', w: 412, h: 915, ...o, ctxOpts: { timezoneId: 'Europe/Warsaw', acceptDownloads: true, ...o.ctxOpts } }); let pass = 0, fail = 0;
  const wait = (ms = 350) => p.waitForTimeout(ms), sheet = () => p.locator('.sheet').last(), body = () => p.locator('#app').innerText();
  const run = (f, a) => p.evaluate(async ([src, a]) => { const m = n => import('/js/' + n), [S, T, F, U, X, nav, A] = await Promise.all(['store.js', 'lib/train.js', 'lib/food.js', 'lib/util.js', 'share.js', 'nav.js', 'actions.js'].map(m)); return await (new Function('S', 'T', 'F', 'U', 'X', 'nav', 'A', 'a', 'm', 'return (' + src + ')({ S, T, F, U, X, nav, A, m }, a)'))(S, T, F, U, X, nav, A, a, m); }, [f.toString(), a]);
  const k = { p, errs, close, dark, wait, sheet, body, run, ok: (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m); } }, btn: n => p.getByRole('button', { name: n, exact: true }), tab: async n => { await p.locator('nav.tabs button', { hasText: n }).click(); await wait(); }, go: async (n, x = {}) => { await run(({ nav }, [n, x]) => nav.go(n, x), [n, x]); await wait(450); }, back: async () => { await run(({ nav }) => nav.back()); await wait(400); },
    shot: (n, full) => p.screenshot({ path: `${where.out}/shots/${folder}/${dark ? 'dark' : 'light'}-${n}.png`, fullPage: !!full }), clean: () => run(async ({ S }) => { await S.wipe(false); for (const k of ['seeded', 'seededFood', 'seededStats']) S.setKV(k, 1); }).then(() => wait(300)),
    end: async () => { console.log(`${pass} passed ${fail} failed`); if (errs.length) { console.log(errs.slice(0, 6).join('\n')); } else console.log('no page errors'); await close(); process.exit(0); }, stop: async e => { fail++; console.log('STOP', e.message.split('\n').slice(0, 4).join(' ')); await k.shot('stop'); } };
  return k;
}
