// Putting the app on the home screen. Android asks with one tap, iPhones need the share menu.
import * as S from './store.js';
let offer = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); offer = e; S.changed(); });
addEventListener('appinstalled', () => { offer = null; S.changed(); });
export const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
export const canAsk = () => !!offer;
export async function ask() { const e = offer; if (!e) return false; e.prompt(); const { outcome } = await e.userChoice; if (outcome === 'accepted') offer = null; S.changed(); return outcome === 'accepted'; }
export const phone = () => (/iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ? 'ios' : /Android/.test(navigator.userAgent) ? 'android' : 'other');
// The small browsers inside other apps can't install anything.
export const inApp = () => /FBAN|FBAV|Instagram|Line\/|GSA\/|; wv\)|Messenger|WhatsApp/.test(navigator.userAgent);
