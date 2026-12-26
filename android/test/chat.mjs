// Data from another app with the help of a chatbot: the prompt goes to the clipboard, and the answer comes back as shared text or as a file.
import { APP, js, key, note, ok, run, has, seen, sh, shot, start, tap, text, until, wait } from './phone.mjs';
const answer = { app: 'GymTracker', kind: 'import', name: 'Old log', weigh_ins: [{ date: '2025-03-31', kg: 82.4 }, { date: '2025-02-30', kg: 82 }], training_log: [{ date: '2025-03-31', time: '18:05', minutes: 65, name: 'Push day', exercises: [{ name: 'Barbell bench press', sets: [{ kg: 80, reps: 8 }, { kg: 80, reps: 7 }] }] }] };
run(async () => {
  await start(); await seen('Food today'); await tap('Settings'); await wait(500); ok(await js(`(() => { const b = [...document.querySelectorAll('button')].find(b => /^Export and import/.test(b.innerText)); b?.click(); return !!b; })()`), 'Export and import'); await wait(900);
  await js(`[...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Copy the prompt').scrollIntoView({ block: 'center' })`); await wait(400); shot('page'); await tap('Copy the prompt'); await wait(900); ok(await has('Copied. Paste it into the chatbot'), 'says that it is copied', (await text()).slice(0, 300)); shot('copied');
  // What is on the clipboard, pasted by the phone itself
  await tap('Import a file or text'); await wait(900); await js(`document.querySelector('#import-text').focus()`); await wait(400); sh('input keyevent 279'); await wait(1500); const got = await js(`document.querySelector('#import-text').value`); ok(got.startsWith('Please turn my data into a file for GymTracker') && got.length > 20000 && /Barbell bench press/.test(got), 'the whole prompt is on the clipboard', got.slice(0, 120)); note(`${got.length} characters`); shot('pasted');
  key('BACK'); await wait(900); if (await has('Do you want to discard changes?')) await tap('Yes'); await wait(700);
  // The answer, sent from the chatbot's app as text
  sh(`am start -a android.intent.action.SEND -t text/plain --es android.intent.extra.TEXT '${'Here it is: ' + JSON.stringify(answer)}' ${APP}/.Main`); await until(() => has('Old log'), 'the import opens', 15000).catch(() => {}); await wait(800); shot('answer'); const t = await text(); ok(/Old log/.test(t) && /1 workout done/.test(t) && /1 weigh-in/.test(t) && /One thing to check/.test(t) && /2025-02-30/.test(t), 'what came in and what to check', t.slice(-500));
  await tap('Add to my app'); await wait(2000); ok(await has('Added: Old log'), 'added', (await text()).slice(-200)); shot('added');
  // And as a file
  sh(`echo '${JSON.stringify({ ...answer, name: 'Second file', weigh_ins: [{ date: '2025-04-01', kg: 82 }] })}' > /sdcard/Download/gymtracker-import.json`); await js('history.back()'); await wait(500);
  note(await js(`document.body.innerText.slice(0, 200)`));
});
