// The back key: from every screen towards Today, also right after Android ended the app and it opened again where you were.
import { APP, adb, connect, end, has, js, key, note, ok, press, run, screenText, seen, sh, shot, start, tap, text, until, wait } from './phone.mjs';
const here = () => js(`JSON.stringify([history.length, history.state, document.querySelector('h1, .top .grow')?.innerText, performance.getEntriesByType('navigation')[0]?.type])`), front = () => (sh('dumpsys activity activities').match(/(?:topResumedActivity|mResumedActivity|ResumedActivity)[^\n]*/) || [''])[0].includes(APP);
const calls = () => sh('dumpsys window windows').split('\n').filter(l => /[Bb]ackInvoked|mCurrentFocus/.test(l)).map(l => l.trim()).join(' | ').slice(0, 700);
run(async () => {
  await start(); await seen('Food today'); await tap('Train'); await tap('Plan'); note('plan', await here()); key('BACK'); await wait(900); ok(front() && await has('Food today'), 'from Train to Today', await here());
  await tap('Settings'); await wait(500); key('BACK'); await wait(900); ok(front() && await has('Food today'), 'from Settings to Today', await here());
  await tap('Start empty'); await wait(900); note('workout', await here()); await end(); await wait(1500); await start(); await wait(1200); note('again', await here()); note(calls()); shot('again'); ok(await has('Add exercises'), 'opens again in the workout', (await text()).slice(0, 200));
  key('BACK'); await wait(1500); shot('back'); note(sh('logcat -d -v time').split('\n').filter(l => /BACKLOG/.test(l)).map(l => l.slice(6, 18) + l.replace(/.*BACKLOG/, '')).join('\n      ')); ok(front(), 'the back key stays in the app', calls()); if (!front()) { await start(); await wait(800); note('after coming back', await here()); }
  ok(await has('Food today'), 'and leads to Today', (await text()).slice(0, 200)); note(await here()); key('BACK'); await wait(1500); ok(!front(), 'from Today it leaves the app');
});
