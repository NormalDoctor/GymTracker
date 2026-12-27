// Similar exercises: for when the machine is taken. The ones you have done before come first.
import { html, useState } from '../vendor/preact-htm.js';
import * as S from '../store.js';
import * as T from '../lib/train.js';
import * as nav from '../nav.js';
import { similar } from '../lib/similar.js';
import { gymName, gym, several } from '../lib/gyms.js';
import { pickExercises } from '../actions.js';
import { Btn, Row, Sheet, Thumb, exSub, muscleNames } from '../ui.js';
import { ago } from '../lib/util.js';

const best = (e, l) => { const s = T.workSets(l.item), top = s.reduce((a, b) => ((b.w || 0) * 1000 + (b.r || 0) > (a.w || 0) * 1000 + (a.r || 0) ? b : a), s[0] || l.item.sets[0]); return T.setText(e, top, S.settings().unit, true); };
const Line = ({ x, onPick, faint }) => html`<li style=${faint ? 'opacity:.6' : null}><${Row} onClick=${() => onPick(x.ex.id)} left=${html`<${Thumb} ex=${x.ex} />`} title=${x.ex.name} sub=${x.last ? `Last: ${best(x.ex, x.last)}, ${ago(x.last.session.start, true)}` : exSub(x.ex)} /></li>`;

// Swaps come from here. "All exercises" leads to the whole library.
export const swapFor = (id, onPick, skip) => (S.feature('similar') ? nav.sheet('similar', { id, onPick, skip }) : pickExercises(([e]) => onPick(e), { single: true }));
export function SimilarSheet({ id, onPick, skip = [] }) {
  S.useData();
  const [all, setAll] = useState(false), ex = S.exercise(id); if (!ex) return null;
  const r = similar(ex, { skip }), take = e => nav.closeSheets(() => onPick(e)), more = all ? r.more : r.more.slice(0, 10), none = !r.known.length && !r.more.length;
  return html`<${Sheet} title="Similar exercises" tall foot=${html`<${Btn} kind="line" cls="full" onClick=${() => pickExercises(([e]) => onPick(e), { single: true })}>All exercises<//>`}>
    <p class="soft" style="margin-bottom:6px">${ex.main?.length ? `Instead of ${ex.name}, for the same muscles: ${muscleNames(ex)}.` : `${ex.name} has no muscles yet. Add them on its page, and similar exercises show up here.`}</p>
    ${r.known.length > 0 && html`<h3 style="margin:16px 0 2px">You know these</h3><ul>${r.known.slice(0, all ? 99 : 8).map(x => html`<${Line} key=${x.ex.id} x=${x} onPick=${take} />`)}</ul>`}
    ${more.length > 0 && html`<h3 style="margin:20px 0 2px">${r.known.length ? 'New to you' : 'Same muscles'}</h3><ul>${more.map(x => html`<${Line} key=${x.ex.id} x=${x} onPick=${take} />`)}</ul>`}
    ${!all && (r.more.length > 10 || r.known.length > 8) && html`<button type="button" class="link small gap" onClick=${() => setAll(true)}>Show more</button>`}
    ${none && ex.main?.length > 0 && html`<p class="empty">Nothing close enough${several() ? ` in ${gym().name}` : ''}. Look through all exercises instead.</p>`}
    ${r.away.length > 0 && several() && html`<h3 style="margin:20px 0 2px">Not in ${gym().name}</h3><ul>${r.away.slice(0, 5).map(x => html`<${Line} key=${x.ex.id} x=${x} onPick=${take} faint />`)}</ul>`}<//>`;
}
// On the page of an exercise
export function SimilarList({ ex }) {
  if (!S.feature('similar')) return null; const r = similar(ex), l = [...r.known, ...r.more], open = id => nav.go('exercise', { id }); if (!l.length) return null;
  return html`<ul>${l.slice(0, 4).map(x => html`<${Line} key=${x.ex.id} x=${x} onPick=${open} />`)}</ul>${l.length > 4 && html`<button type="button" class="link small gap" onClick=${() => nav.sheet('similar', { id: ex.id, onPick: open })}>All ${l.length}</button>`}`;
}
export { gymName };
