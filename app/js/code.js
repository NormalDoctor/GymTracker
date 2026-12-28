// Something shared as a QR code. The code is the address of the web version with everything in it, behind the #, where a browser keeps it to itself.
// So GymTracker reads it without the internet, and any other phone opens the web version with it.
import { pack, unpack } from './lib/packed.js';
import { qr } from './lib/qr.js';

export const HOME = 'https://normaldoctor.github.io/GymTracker/', MOST = 25;       // A code with more fields than version 25 is hard to read from a phone
const through = async (bytes, stream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
// Two bytes are five digits, one byte at the end is three
const toDigits = b => { let t = ''; for (let i = 0; i < b.length; i += 2) t += i + 1 < b.length ? String(b[i] * 256 + b[i + 1]).padStart(5, '0') : String(b[i]).padStart(3, '0'); return t; };
const toBytes = t => { const out = []; for (let i = 0; i < t.length; i += 5) { const d = t.slice(i, i + 5), n = +d; if (d.length === 5 && n < 65536) out.push(n >> 8, n & 255); else if (d.length === 3 && n < 256) out.push(n); else throw new Error('not whole'); } return new Uint8Array(out); };
const CODE = /#1(\d{8,})\s*$/;                                                     // The 1 is the kind of code, in case there will be another
export const canCode = typeof CompressionStream === 'function';
export const isCode = t => typeof t === 'string' && CODE.test(t);
export const addressOf = async p => `${HOME}#1${toDigits(await through(new TextEncoder().encode(pack(p)), new CompressionStream('deflate')))}`;
// The rows of the code, or null when there is too much in it
export const drawn = address => { const at = address.indexOf('#') + 1; return qr(address.slice(0, at), address.slice(at), MOST); };
export async function fromCode(t) {
  if (typeof DecompressionStream !== 'function') throw new Error('This phone is too old to read these codes. Ask for the file instead.');
  try { return unpack(new TextDecoder().decode(await through(toBytes(t.match(CODE)[1]), new DecompressionStream('deflate')))); } catch (e) { throw new Error('Part of this code is missing. Scan it again.'); }
}
