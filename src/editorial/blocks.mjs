// The blocks that make a story move: terminal, video, compare, gallery, demo and situation. Without JavaScript each one still shows its content.
// static/assets/blocks.js adds the players.
import { esc, pictureHtml, inline } from './render.mjs';
import { ansiLines } from './ansi.mjs';

const rows = value => value.split('\n').filter(l => l.trim()).map(l => l.split('|').map(x => x.trim()));
const need = (ok, message) => { if (!ok) throw new Error(message); };
const day = d => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const later = what => `<div class="soon"><p>${what}</p></div>`;   // the Write page does not carry every recording; it says what will be here

export function clipHtml(name, alt, media, { caption = '', moments = [] } = {}) {
  const c = media.clips?.[name]; if (!c) { need(!media.strict, `the clip "${name}" is not in static/assets/clips/`); return later(`The clip ${esc(name)} goes here.`); }
  need(!media.strict || alt, `the clip "${name}" needs a description of what happens in it`);
  const at = `/assets/clips/${name.replace(/\.mp4$/, '')}`;
  return `<figure class="clip" data-player style="--ar:${c.w}/${c.h};--w:${c.w}px"><video src="${at}.mp4" poster="${at}.webp" width="${c.w}" height="${c.h}" muted loop playsinline controls preload="none" aria-label="${esc(alt)}"></video>${moments.length ? `<ul class="moments">${moments.map(([t, label]) => { const s = t.split(':').reduce((n, v) => n * 60 + +v, 0); need(Number.isFinite(s) && label, `the clip "${name}": a moment is written like "0:04 | What happens"`); return `<li><button type="button" data-at="${s}"><i>${esc(t)}</i> ${esc(label)}</button></li>`; }).join('')}</ul>` : ''}${caption ? `<figcaption>${inline(caption)}</figcaption>` : ''}</figure>`;
}
function terminal(value, media) {
  const name = value.trim(), t = media.terminals?.[name]; if (!t) { need(!media.strict, `the recording "${name}" is not in static/assets/terminals/`); return later(`The terminal recording ${esc(name)} goes here.`); }
  return `<figure class="term" data-term><figcaption><b>${esc(t.title)}</b> <span>Recorded on ${day(t.recorded)}</span></figcaption><div class="t-out" tabindex="0" role="group" aria-label="${esc(t.title)}, the whole session">${t.steps.map(s => `<div class="t-step">${s.note ? `<p>${inline(s.note)}</p>` : ''}<pre><span class="t-cmd"><i aria-hidden="true">$ </i><b>${esc(s.cmd)}</b></span>${s.out ? '\n' + ansiLines(s.out).map(l => `<span class="l">${l}</span>`).join('\n') : ''}</pre></div>`).join('')}</div></figure>`;
}
function compare(value, { pictures }) {
  const [a, b] = rows(value); need(a?.length > 2 && b?.length > 2, 'a "compare" block has two lines: picture | what it shows | label');
  const one = ([name, alt], cls) => { const p = pictures[name]; need(p, `the picture "${name}" is not in static/assets/stories/`); return `<img class="${cls}" src="/assets/stories/${name}" width="${p.w}" height="${p.h}" alt="${esc(alt)}" loading="lazy" decoding="async">`; }, p = pictures[a[0]];
  return `<figure class="cmp" data-cmp style="--ar:${p?.w}/${p?.h};--w:${p?.w}px"><div class="cmp-in">${one(b, 'under')}${one(a, 'over')}</div><label><span>${esc(a[2])}</span><input type="range" min="0" max="100" value="50" aria-label="Slide between “${esc(a[2])}” and “${esc(b[2])}”"><span>${esc(b[2])}</span></label></figure>`;
}
const gallery = (value, { pictures }) => `<ul class="gal">${rows(value).map(([name, alt, caption]) => { need(alt, `the picture "${name}" needs a description`); return `<li><figure>${pictureHtml(name, alt, pictures, { sizes: '(max-width:760px) 86vw, 600px', zoom: true })}${caption ? `<figcaption>${inline(caption)}</figcaption>` : ''}</figure></li>`; }).join('')}</ul>`;
function demo(value, media) {
  const [name, title, hint] = rows(value)[0] || [], kb = media.demos?.[name]; if (kb === undefined) { need(!media.strict, `the demo "${name}" is not in static/assets/demos/`); return later(`The live demo ${esc(name)} goes here.`); }
  need(title, `the demo "${name}" needs a title: name | title | how to use it`);
  return `<section class="demo" data-demo="${esc(name)}" data-kb="${kb}" aria-label="${esc(title)}"><div class="d-top"><h2>${esc(title)}</h2>${hint ? `<p>${inline(hint)}</p>` : ''}</div><div class="d-root"><p class="d-off">This demo needs JavaScript.</p></div></section>`;
}
export const situationRows = value => rows(value).map(r => [r[0], r.slice(1).join(' | ')]);
export const situationHtml = list => `<dl class="sit">${list.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${inline(v)}</dd></div>`).join('')}</dl>`;

export const BLOCKS = {
  terminal, compare, gallery, demo,
  video: (value, media) => { const [[name, alt], ...moments] = rows(value); return clipHtml(name, alt, media, { moments }); },
  situation: value => situationHtml(situationRows(value)),
};
