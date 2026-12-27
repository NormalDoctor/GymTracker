// Barcodes on food: EAN-13, EAN-8, UPC-A and UPC-E. All are kept as EAN digits.
const check = s => { let n = 0; [...s].reverse().forEach((c, i) => { n += +c * (i % 2 ? 1 : 3); }); return (10 - (n % 10)) % 10; };
export const validCode = c => /^(\d{8}|\d{13})$/.test(c) && check(c.slice(0, -1)) === +c.slice(-1);
// UPC-E is a squeezed UPC-A. This gives the long number back.
const unsqueeze = c => { const [n, a, b, d, e, f, g, x] = c; return (g <= '2' ? n + a + b + g + '0000' + d + e + f : g === '3' ? n + a + b + d + '00000' + e + f : g === '4' ? n + a + b + d + e + '00000' + f : n + a + b + d + e + f + '0000' + g) + x; };
// The digits as an EAN, or null when they can't be right. The last digit is a check on the others.
export function cleanCode(text, format = '') {
  let c = String(text ?? '').replace(/\D/g, '');
  if (c.length === 8 && (/upc.?e/i.test(format) || !validCode(c)) && c[0] <= '1') c = unsqueeze(c);
  if (c.length === 14 && c[0] === '0') c = c.slice(1);
  if (c.length === 12) c = '0' + c;
  return validCode(c) ? c : null;
}
// Shops print their own labels for things they weigh. Those start with 2, and the last digits are a weight or a price,
// so only the first seven say what it is.
export const shopLabel = c => c.length === 13 && c[0] === '2';
export const codeKey = c => (shopLabel(c) ? c.slice(0, 7) : c);
export const spaced = c => (c.length === 13 ? `${c[0]} ${c.slice(1, 7)} ${c.slice(7)}` : `${c.slice(0, 4)} ${c.slice(4)}`);

// ---------- The bars, as a row of ones and zeros ----------
const L = '0001101 0011001 0010011 0111101 0100011 0110001 0101111 0111011 0110111 0001011'.split(' '), flip = s => [...s].map(x => (x === '1' ? '0' : '1')).join(''), R = L.map(flip), G = R.map(s => [...s].reverse().join('')), SETS = 'LLLLLL LLGLGG LLGGLG LLGGGL LGLLGG LGGLLG LGGGLL LGLGLG LGLGGL LGGLGL'.split(' ');
export function bars(c) {
  if (c.length === 8) return '101' + [...c.slice(0, 4)].map(d => L[d]).join('') + '01010' + [...c.slice(4)].map(d => R[d]).join('') + '101';
  const s = SETS[c[0]]; return '101' + [...c.slice(1, 7)].map((d, i) => (s[i] === 'L' ? L : G)[d]).join('') + '01010' + [...c.slice(7)].map(d => R[d]).join('') + '101';
}
