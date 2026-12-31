// The guide: one long page with a list of contents and a search, like an encyclopedia article.
import { html, useEffect, useMemo, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as nav from '../nav.js';
import { ARTICLES, CREDITS, GUIDE } from '../data/guide.js';
import { BEFORE, NEWS } from '../version.js';
import { Btn, SearchBox, Sec, Sheet, Toggle, Top } from '../ui.js';
import { fmtFull, fold, fromYmd, plural } from '../lib/util.js';

const SHEETS = ['meal-setup', 'backup', 'maker'];
const go = id => { const el = document.getElementById('a-' + id); if (!el) return; el.scrollIntoView({ block: 'start' }); el.querySelector('h3')?.focus({ preventScroll: true }); };
// Bold words and links inside a text.
const Rich = ({ t, jump }) => t.split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\])/).map((x, i) => { if (x.startsWith('**')) return html`<b key=${i}>${x.slice(2, -2)}</b>`; if (x.startsWith('[[')) { const [id, text] = x.slice(2, -2).split('|'); return html`<button type="button" class="link inl" key=${i} onClick=${() => jump(id)}>${text}</button>`; } return x; });
function Block({ b, jump }) {
  const R = t => html`<${Rich} t=${t} jump=${jump} />`; if (typeof b === 'string') return html`<p>${R(b)}</p>`;
  const [kind, ...l] = b;
  if (kind === 'steps') return html`<ol class="how">${l.map(t => html`<li key=${t}><span>${R(t)}</span></li>`)}</ol>`;
  if (kind === 'list') return html`<ul class="bullets">${l.map(t => html`<li key=${t}>${R(t)}</li>`)}</ul>`;
  if (kind === 'terms') return html`<dl class="terms">${l.map(([n, t]) => html`<div key=${n}><dt>${n}</dt><dd>${R(t)}</dd></div>`)}</dl>`;
  if (kind === 'tip') return html`<p class="cue" style="font-weight:460">${R(l[0])}</p>`;
  return html`<p><${Btn} kind="line" cls="sm" onClick=${() => (SHEETS.includes(l[1]) ? nav.sheet(l[1]) : nav.go(l[1]))}>${l[0]}<//></p>`;
}
const Article = ({ a, jump }) => html`<article id=${'a-' + a.id} class="art"><h3 tabindex="-1">${a.title}</h3>${a.feature && html`<div class="artsw"><${Toggle} on=${S.feature(a.feature)} onChange=${v => S.setSetting({ features: { ...S.settings().features, [a.feature]: v } })} title=${S.feature(a.feature) ? 'Switched on' : 'Switched off'} sub="Optional" /></div>`}${a.body.map((b, i) => html`<${Block} key=${i} b=${b} jump=${jump} />`)}</article>`;
const flat = b => (typeof b === 'string' ? b : Array.isArray(b) ? b.slice(typeof b[0] === 'string' && ['steps', 'list', 'terms', 'tip', 'open'].includes(b[0]) ? 1 : 0).map(flat).join(' ') : '');

const News = ({ l }) => l.map(([v, d, texts]) => html`<div class="art" key=${v}><h3>Version ${v}, ${fmtFull(fromYmd(d))}</h3><ul class="bullets">${texts.map(t => html`<li key=${t}>${t}</li>`)}</ul></div>`);

export function Guide({ at }) {
  S.useData(); const [q, set] = useState(''), [old, setOld] = useState(false), text = useMemo(() => new Map(ARTICLES.map(a => [a.id, fold([a.title, a.words, ...a.body.map(flat)].join(' ').replace(/\[\[[^|\]]+\|/g, ''))])), []), words = fold(q).split(/\s+/).filter(Boolean), found = words.length ? ARTICLES.filter(a => words.every(w => text.get(a.id).includes(w))) : null;
  // A link to an article that the search has hidden shows everything again first.
  const jump = id => { if (found && !found.some(a => a.id === id)) { set(''); requestAnimationFrame(() => requestAnimationFrame(() => go(id))); } else go(id); };
  useEffect(() => { if (at) requestAnimationFrame(() => go(at)); }, [at]);
  return html`<div class="screen guide"><${Top} title="" /><h1 class="title">How GymTracker works</h1>
    <div class="pad"><${SearchBox} value=${q} onInput=${set} placeholder="Search the guide" /></div>
    ${found ? html`<p class="pad soft small gap" role="status">${found.length ? plural(found.length, 'article') : 'Nothing found. Try another word.'}</p><div class="pad">${found.map(a => html`<${Article} key=${a.id} a=${a} jump=${jump} />`)}</div>`
      : html`<nav class="pad toc" aria-label="Contents">${GUIDE.map(c => html`<div key=${c.title}><h2>${c.title}</h2><ul>${c.articles.map(a => html`<li key=${a.id}><button type="button" class="link" onClick=${() => jump(a.id)}>${a.title}</button></li>`)}</ul></div>`)}</nav>
      ${GUIDE.map(c => html`<${Sec} key=${c.title} title=${c.title} right=${html`<button type="button" class="link small" onClick=${() => window.scrollTo(0, 0)}>Contents</button>`}>${c.articles.map(a => html`<${Article} key=${a.id} a=${a} jump=${jump} />`)}<//>`)}
      <${Sec} title="What's new"><${News} l=${NEWS} /><button type="button" class="link" aria-expanded=${old} onClick=${() => setOld(!old)}>${old ? 'Hide what came before 1.0' : 'What came before 1.0'}</button>${old && html`<${News} l=${BEFORE} />`}<//>
      <${Sec} title="Credits and sources"><p class="small soft" style="margin-top:8px">${CREDITS}</p><button type="button" class="link small" style="margin-top:8px" onClick=${() => nav.sheet('licences')}>All licence texts</button><//>`}</div>`;
}
export function Licences() {
  const [t, set] = useState(null); useEffect(() => { fetch('licenses.txt').then(r => (r.ok ? r.text() : null)).then(x => set(x || 'The file is missing.'), () => set('The file is missing.')); }, []);
  return html`<${Sheet} title="Licences" tall><pre class="plain">${t || 'One moment'}</pre><//>`;
}
