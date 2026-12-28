// Something shared as a QR code on this screen, for another phone to scan. Reading one is in scan.js.
import { html, useEffect, useMemo } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as nav from '../nav.js';
import * as phone from '../phone.js';
import { Sheet } from '../ui.js';
import { drawn } from '../code.js';
import { qrPath } from '../lib/qr.js';
import { keepAwake } from '../lib/alerts.js';

// Black on white in both modes, because not every reader understands it the other way round
export function QrCode({ grid, label }) { const n = grid.length + 8; return html`<svg class="qrcode" viewBox=${`0 0 ${n} ${n}`} shape-rendering="crispEdges" role="img" aria-label=${label}><rect width=${n} height=${n} fill="#fff" /><path d=${qrPath(grid)} fill="#000" /></svg>`; }
export function QrSheet({ address, name, photos }) {
  const grid = useMemo(() => drawn(address), [address]);
  // As bright as the phone can, and without going dark while somebody is still looking for their camera
  useEffect(() => { keepAwake(true); phone.bright(true); return () => { phone.bright(false); keepAwake(nav.topScreen().name === 'log' && S.settings().awake); }; }, []);
  return html`<${Sheet} title=${name} tall><${QrCode} grid=${grid} label=${`QR code with ${name}`} />
    <ol class="how" style="margin-top:10px"><li><span>Open GymTracker on the other phone.</span></li><li><span>Tap <b>Import</b>, then <b>Scan a QR code</b>.</span></li><li><span>Point it at this screen.</span></li></ol>
    <p class="small soft gap">Everything is in the code itself, so neither phone needs the internet. Without GymTracker, scan it with the normal camera: it opens the web version.${photos ? ' Photos don\'t fit into a code.' : ''}</p><//>`;
}
