// The end-of-rest signal and keeping the screen on.
import * as S from '../store.js';
import * as phone from '../phone.js';

let ctx = null, lock = null;
// Browsers allow sound only after a tap, so this runs on the first one.
export function unlockSound() {
  if (phone.android) return;                                          // The phone rings by itself, so nothing needs to stay open
  try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); } catch (e) { ctx = null; }
}
export function restOver() {
  const s = S.settings();
  if (phone.android) { phone.ring(s.sound, s.vibrate); return; }        // Louder, and with the ringtone you chose
  if (s.vibrate) navigator.vibrate?.([180, 90, 180]);
  if (!s.sound || !ctx) return;
  try {
    [0, 0.2, 0.4].forEach((t, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), at = ctx.currentTime + t;
      o.frequency.value = i === 2 ? 1046 : 784; g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(0.35, at + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, at + (i === 2 ? 0.4 : 0.15));
      o.connect(g).connect(ctx.destination); o.start(at); o.stop(at + 0.45);
    });
  } catch (e) { /* sound is a bonus */ }
}
export async function keepAwake(on) {
  if (phone.android) { phone.awake(on); return; }
  if (window.GYMTRACKER?.preview) return;                               // Claude's preview doesn't allow it
  try {
    if (on && !lock && navigator.wakeLock && !document.hidden) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); }
    if (!on && lock) { await lock.release(); lock = null; }
  } catch (e) { lock = null; }
}
