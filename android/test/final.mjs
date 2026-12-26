// The signed app, as it is handed out. It can't be looked into, so this only uses what is on the screen.
import { APP, adb, key, nodes, note, ok, press, run, screenText, sh, shot, until, wait } from './phone.mjs';
const there = (t, what, ms = 25000) => until(() => t.test(screenText()), what, ms).then(() => true, () => false);
// The tabs are at the bottom; the same word can also be higher up
const tab = async t => { const f = await until(() => nodes().filter(n => n.text === t || n.label === t).sort((a, b) => b.y - a.y)[0], `the tab ${t}`, 12000); sh(`input tap ${f.x} ${f.y}`); await wait(1000); };
run(async () => {
  const p = sh(`dumpsys package ${APP}`); ok(!/DEBUGGABLE/.test(p), 'not open for debugging'); ok(!p.includes('android.permission.INTERNET'), 'no permission for the internet'); note((p.match(/versionName=[^\n]+/) || [])[0], (p.match(/versionCode=\d+/) || [])[0]);
  sh(`am start -W -n ${APP}/.Main`); ok(await there(/What do you want to use/, 'the setup'), 'opens with the setup', screenText().slice(0, 300)); shot('setup'); await press('Use defaults'); ok(await there(/Pick your first workout/, 'the first page'), 'then the first page', screenText().slice(0, 300)); shot('start');
  await press('Choose a workout'); ok(await there(/Workouts/, 'the workouts'), 'shows the workouts'); shot('train'); await tab('Food'); ok(await there(/Breakfast/, 'the food log'), 'shows the food log'); shot('food');
  await tab('Today'); await press('Settings'); ok(await there(/Optional features/, 'the settings'), 'shows the settings'); shot('settings'); key('BACK'); await wait(1000);
  // A workout that is running is part of the log. It has to be there after an update
  await press('Start empty'); ok(await there(/Add exercises/, 'the workout'), 'a workout starts'); shot('workout'); key('HOME'); await wait(1500);
  note(adb('install', '-r', process.env.APK).trim().split('\n').pop()); sh(`am start -W -n ${APP}/.Main`); ok(await there(/Add exercises/, 'the workout again'), 'installed over itself, the log is still there', screenText().slice(0, 300)); shot('again');
});
