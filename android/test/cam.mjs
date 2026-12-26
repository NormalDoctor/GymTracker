// The camera: the question, "Don't allow", and allowing it later in the phone's settings.
import { APP, has, js, key, note, ok, press, run, screenText, seen, sh, shot, start, tap, text, until, wait } from './phone.mjs';
const runs = () => until(() => has('Point it at the barcode'), 'the scanner', 20000).then(() => true, () => false);
run(async () => {
  note(sh('dumpsys webviewupdate').split('\n').filter(l => /Current WebView package/.test(l)).join(' ').trim(), '| cameras:', (sh('dumpsys media.camera').match(/Number of camera devices: \d+/) || ['?'])[0]);
  await start(); await seen('Food today'); sh(`am start -n ${APP}/.Main --es go scan`); await press(/^don.t allow$/i, 25000); await wait(1500); shot('not-allowed');
  ok(await has("The camera isn't allowed here."), 'says that it is not allowed', (await text()).slice(-300)); ok(await has('Take a photo of the barcode') && await has('Number under the bars'), 'and offers the other two ways');
  await tap("Allow it in the phone's settings"); await wait(3000); shot('settings'); ok(/Permissions/i.test(screenText()), "leads to the app's page in the phone's settings", screenText().slice(0, 300)); sh(`pm grant ${APP} android.permission.CAMERA`); key('BACK'); await wait(1500); if (!(await js('!document.hidden'))) await start(); ok(await runs(), 'once allowed there, the scanner runs', (await text()).slice(-300)); shot('allowed-later');
  await js('history.back()'); await wait(800); sh(`pm revoke ${APP} android.permission.CAMERA`); await wait(1500); sh(`pm clear-permission-flags ${APP} android.permission.CAMERA user-set user-fixed`); await start(); await seen('Food today'); sh(`am start -n ${APP}/.Main --es go scan`); await press(/while using/i, 25000); ok(await runs(), 'and right away when you allow it in the first place', (await text()).slice(-300)); shot('scanner');
  const size = await js(`(() => { const v = document.querySelector('video'); return [v.videoWidth, v.videoHeight, v.paused]; })()`); ok(size[0] > 300 && !size[2], 'with a moving picture', size); note(size.join(' '));
});
