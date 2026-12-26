// Lists what the app uses that older phones don't have, so every one of them can be checked for a guard in the code.
import { execFileSync } from 'child_process'; import fs from 'fs';
const min = 26, sdk = process.env.ANDROID_HOME, xml = fs.readFileSync(`${sdk}/platforms/${process.env.PLATFORM || 'android-36'}/data/api-versions.xml`, 'utf8'), C = new Map(); let c = null;
for (const [, tag, a] of xml.matchAll(/<(class|extends|implements|method|field)((?: [\w-]+="[^"]*")*)\s*\/?>/g)) {
  const n = a.match(/name="([^"]+)"/)[1].replace(/&lt;/g, '<').replace(/&gt;/g, '>'), since = parseFloat((a.match(/since="([\d.]+)"/) || [0, 0])[1]);
  if (tag === 'class') C.set(n, c = { since, up: [], m: new Map(), f: new Map() }); else if (tag === 'method') c.m.set(n.replace(/\).*$/, ')'), since || c.since); else if (tag === 'field') c.f.set(n, since || c.since); else c.up.push(n);
}
const find = (cls, kind, name) => { const x = C.get(cls); if (!x) return null; if (x[kind].has(name)) return Math.max(x[kind].get(name), 0); for (const u of x.up) { const r = find(u, kind, name); if (r != null) return r; } return null; };
const files = execFileSync('find', ['android/build/classes', '-name', '*.class']).toString().trim().split('\n'), seen = new Map();
for (const f of files) {
  const t = execFileSync('javap', ['-c', '-p', f], { maxBuffer: 1 << 27 }).toString(), own = f.split('/').pop().replace('.class', ''), up = (t.match(/ extends ([\w.$]+)/) || [])[1]?.replace(/\./g, '/'); let where = '';
  for (const l of t.split('\n')) {
    const h = l.match(/^  [\w ].* ([\w$]+)\(.*\).*;$/); if (h) where = h[1];
    const m = l.match(/\/\/ (?:Interface)?(Method|Field) (?:([\w/$]+)\.)?("?[<>\w$]+"?):(\S+)/); if (!m) continue; const [, kind, c0, n0, sig] = m, cls = !c0 || c0.startsWith('io/github/normaldoctor/gymtracker/Main') ? (c0 && !c0.endsWith('/Main') ? c0 : c0 ? 'android/app/Activity' : up || '') : c0, n = n0.replace(/"/g, '');
    const s = kind === 'Method' ? find(cls, 'm', n + sig.replace(/\).*$/, ')')) : find(cls, 'f', n); if (s > min) { const k = `${s}  ${cls.replace(/\//g, '.')}.${n}`; if (!seen.has(k)) seen.set(k, new Set()); seen.get(k).add(`${own}.${where}`); }
  }
}
console.log([...seen].sort((a, b) => parseFloat(a[0]) - parseFloat(b[0])).map(([k, v]) => `${k}   in ${[...v].join(', ')}`).join('\n') || 'nothing newer than API ' + min);
