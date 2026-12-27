import { createRequire } from 'module'; import fs from 'fs';
const require = createRequire(import.meta.url);
const base='/home/claude/research/npm/react-native-body-highlighter_3.2.0/package/dist/assets/';
const f=require(base+'bodyFront.js').bodyFront, b=require(base+'bodyBack.js').bodyBack;
const slugs=a=>a.map(x=>x.slug+':'+['left','right','common'].map(k=>(x.path?.[k]||[]).length).join('/')).join('  ');
console.log('FRONT',slugs(f)); console.log('BACK',slugs(b));
const pal=['#d33','#36c','#e8b800','#2a8f4f','#999','#c6c','#6cc','#f80'];
const draw=(a,ox)=>a.map((x,i)=>Object.values(x.path||{}).flat().map(d=>`<path d="${d}" fill="${pal[i%8]}" stroke="#111" stroke-width="2"/>`).join('')).join('');
fs.writeFileSync('/home/claude/research/out/body1.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1448 1448" width="900" height="900"><rect width="1448" height="1448" fill="#fff"/>${draw(f)}${draw(b)}</svg>`);
