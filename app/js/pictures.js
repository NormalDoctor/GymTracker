// The exercise drawings. The built app has them all in one file, so there are fewer files to upload and to store.
// That file is: the length of the list (4 bytes), the list as JSON (name to [start, length]), then the pictures.
const packed = !!window.GYMTRACKER?.packed, urls = new Map(); let box = null;
export async function loadPictures() {
  if (!packed) return;
  try { const all = await (await fetch('pictures.bin')).blob(), n = new DataView(await all.slice(0, 4).arrayBuffer()).getUint32(0, true); box = { all, from: 4 + n, list: JSON.parse(await all.slice(4, 4 + n).text()) }; }
  catch (e) { console.warn('No drawings', e); }                    // The app works without them
}
export function picture(name) {
  if (!packed) return `img/ex/${name}.webp`;
  if (!urls.has(name)) { const x = box?.list[name]; if (!x) return undefined; urls.set(name, URL.createObjectURL(box.all.slice(box.from + x[0], box.from + x[0] + x[1], 'image/webp'))); }
  return urls.get(name);
}
