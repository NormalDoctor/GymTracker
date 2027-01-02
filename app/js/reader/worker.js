// Reads nutrition tables beside the page, so that the camera's picture stays smooth meanwhile. js/table.js sends the pictures.
import { makeReader } from './lines.js';
import { look } from './look.js';

let R;
onmessage = e => {
  const { id, wasm, bin, image, way } = e.data;
  try { if (wasm) R = makeReader(wasm, bin); postMessage({ id, r: wasm ? true : look(R, image, way) }); } catch (x) { postMessage({ id, error: String(x?.message || x) }); }
};
