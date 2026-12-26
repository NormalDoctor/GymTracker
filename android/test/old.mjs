// A phone whose WebView is too old: the app says so instead of showing an empty page.
import { APP, finish, note, ok, screenText, sh, shot, wait } from './phone.mjs';
sh(`am start -W -n ${APP}/.Main`); await wait(4000); shot('too-old'); const t = screenText(); note(sh('dumpsys webviewupdate').split('\n').slice(0, 4).join(' ')); ok(/Android System WebView/.test(t) && /Update it in the Play Store/.test(t), 'says what to update', t); finish();
