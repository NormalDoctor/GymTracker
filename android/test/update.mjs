// The step people really take: the released version before with something in its log, and the new one installed over it. Both are signed,
// so this only uses what is on the screen. Needs the old one as update.apk and the new one as final.apk in this folder.
import fs from 'fs'; import { APP, adb, key, nodes, note, ok, press, run, screenText, sh, shot, until, wait } from './phone.mjs';
const there = (t, what, ms = 25000) => until(() => t.test(screenText()), what, ms).then(() => true, () => false), version = () => (sh(`dumpsys package ${APP}`).match(/versionName=[^\n]+/) || [])[0]?.trim();
const tab = async t => { const f = await until(() => nodes().filter(n => n.text === t || n.label === t).sort((a, b) => b.y - a.y)[0], `the tab ${t}`, 12000); sh(`input tap ${f.x} ${f.y}`); await wait(1000); };
const weight = async () => { await tab('Progress'); await press('Weight'); await wait(800); return screenText(); };
run(async () => {
  note(version()); sh(`am start -W -n ${APP}/.Main`); ok(await there(/Pick your first workout|What do you want to use/, 'the first page'), 'the old version opens', screenText().slice(0, 300)); if (/What do you want to use/.test(screenText())) { await press('Use defaults'); await wait(1500); }
  sh(`am start -n ${APP}/.Main --es go weigh`); await there(/Save/, 'the weigh-in'); await wait(800); const f = nodes().find(n => /EditText/.test(n.cls || '') || n.id === 'weigh-kg' || /^\d\d(\.\d)?$/.test(n.text)); if (f) { sh(`input tap ${f.x} ${f.y}`); await wait(600); key('MOVE_END'); for (let i = 0; i < 6; i++) key('DEL'); sh('input text 81.3'); await wait(500); } shot('weigh'); key('BACK'); await wait(700); await press('Save'); await wait(1200);
  let t = await weight(); shot('old'); ok(/81\.3/.test(t), 'a weigh-in is logged', t.slice(0, 300)); await tab('Today'); await wait(500); await press('Start empty'); ok(await there(/Add exercises/, 'the workout'), 'and a workout is running'); key('HOME'); await wait(4000);
  note(adb('install', '-r', 'android/test/final.apk').trim().split('\n').pop(), version()); ok(version() === 'versionName=' + JSON.parse(fs.readFileSync('version.json', 'utf8')).name, 'the new version is on the phone', version()); sh(`am start -W -n ${APP}/.Main`);
  ok(await there(/Add exercises/, 'the workout again'), 'the running workout is still there, and nobody is asked what to use', screenText().slice(0, 300)); shot('new'); await wait(1000); await press('Back'); ok(await there(/Food today/, 'Today', 12000), 'the arrow leads to Today', screenText().slice(0, 300)); shot('new-today');
  t = await weight(); shot('new-weight'); ok(/81\.3/.test(t), 'and so is the weigh-in', t.slice(0, 300));
});
