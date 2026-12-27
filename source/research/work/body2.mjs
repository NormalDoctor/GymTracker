import { createRequire } from 'module'; import fs from 'fs'; const require=createRequire(import.meta.url);
const base='/home/claude/research/npm/body-muscles_1.0.0/package/dist/data/';
const {FRONT_MUSCLES}=require(base+'muscles.front.js'),{BACK_MUSCLES}=require(base+'muscles.back.js');
const pal=['#d33','#36c','#e8b800','#2a8f4f','#999','#c6c','#6cc','#f80'];
const dr=a=>a.map((m,i)=>`<path d="${m.path}" fill="${pal[i%8]}" stroke="#111" stroke-width=".15"/>`).join('');
fs.writeFileSync('/home/claude/research/out/body2.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 93" width="700" height="900"><rect width="72" height="93" fill="#fff"/>${dr(FRONT_MUSCLES)}${dr(BACK_MUSCLES)}</svg>`);
