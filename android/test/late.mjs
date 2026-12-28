// The phone was off when a reminder was due: it comes once the phone is on again. One that had already come doesn't come twice.
import { APP, adb, js, note, ok, run, sh, shot, start, until, wait } from './phone.mjs';
const notes = () => sh('dumpsys notification --noredact').split('NotificationRecord(').slice(1).filter(x => x.startsWith('0x') && x.slice(0, 200).includes(`pkg=${APP}`)).map(x => (x.match(/android\.title=\w+ \((.*)\)/) || [])[1]);
// The next full minute that is at least this far away: minutes after midnight, and how long until then
const soon = ms => js(`(() => { const d = new Date(Date.now() + ${ms} + 60000); d.setSeconds(0, 0); return { at: d.getHours() * 60 + d.getMinutes(), left: d - Date.now() }; })()`);
const one = (id, title, at) => ({ id, at, days: [0, 1, 2, 3, 4, 5, 6], title, text: '', done: '', go: id }), remind = l => js(`GymTrackerPhone.remind(${JSON.stringify(JSON.stringify(l))})`), comes = (t, ms) => until(() => notes().includes(t), t, ms).then(() => true, () => false);
run(async () => {
  await start('--ez anyway true'); sh(`pm grant ${APP} android.permission.POST_NOTIFICATIONS`); await wait(4000);
  const a = await soon(5000), weigh = one('weigh', 'Weigh-in', a.at); await remind([weigh]); ok(await comes('Weigh-in', a.left + 30000), 'the first one comes on time', notes());
  const b = await soon(12000); await remind([weigh, one('food', 'What did you eat?', b.at)]); await wait(Math.max(0, b.left - 6000)); ok(!notes().includes('What did you eat?'), 'the phone goes off just before the second one'); adb('reboot'); const t = Date.now();
  await until(() => sh('echo on') !== 'on', 'the phone goes off', 60000); await until(() => sh('getprop sys.boot_completed') === '1', 'the phone starts again', 300000); note(`on again after ${Math.round((Date.now() - t) / 1000)} s`);
  ok(await comes('What did you eat?', 180000), 'what was due meanwhile comes', notes()); note(`${Math.round((Date.now() - t) / 1000 - 6)} s late`); await wait(5000); ok(!notes().includes('Weigh-in'), 'and the first one doesn\'t come again', notes()); sh('input keyevent WAKEUP'); sh('wm dismiss-keyguard'); await wait(1500); sh('cmd statusbar expand-notifications'); await wait(2000); shot('late');
});
