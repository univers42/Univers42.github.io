// The story card. The front page, the list of stories and the project pages all use this one.
import { esc, pictureHtml } from './render.mjs';
import { iso, shortDay } from './dates.mjs';

export const ARROW = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M1 6h10M7 2l4 4-4 4"/></svg>';
export const TONES = ['lime', 'violet', 'lilac', 'coral', 'ink'];

// The logo of a project: static/assets/logos/<name>.svg. Without one, two letters in the colour of its category.
export const logoHtml = (name, media, tone = 'violet', size = 40) => media.logos?.includes(name.toLowerCase()) ? `<img class="logo" src="/assets/logos/${encodeURIComponent(name.toLowerCase())}.svg" alt="" width="${size}" height="${size}" loading="lazy" decoding="async">` : `<span class="logo mono" data-tone="${tone}" aria-hidden="true">${esc(letters(name))}</span>`;
export const nick = login => esc(login).replace(/([a-z])(?=[A-Z0-9])|([-_.])(?=.)/g, '$&<wbr>');   // a long username breaks between its words
export const breakable = name => esc(name).replace(/([-_.])(?=.)/g, '$1<wbr>');   // long names may break after a dash or an underscore
const letters = n => { const w = n.replace(/^(ft|42)[_-]/i, '').split(/[^A-Za-z0-9]+|(?<=[a-z])(?=[A-Z])/).filter(Boolean); return ((w[0]?.[0] || '4') + (w[1]?.[0] || w[0]?.[1] || '2')).toLowerCase(); };

// A cover is a picture, a number (cover: art:number), the key (cover: art:key), or, with nothing chosen, the label in large letters.
export function coverHtml(s, media, o) {
  if (s.cover === 'art:key') return '<span class="art key" aria-hidden="true"><img src="/assets/icon-key.svg" alt="" width="443" height="468"></span>';
  if (s.cover === 'art:number') return `<span class="art" aria-hidden="true"><b data-roll style="--n:${Math.max(5, String(s.number || '42').length)}">${esc(s.number || '42')}</b></span>`;
  if (!s.cover && s.project && media.logos?.includes(s.project.toLowerCase())) return `<span class="art drawn" aria-hidden="true">${logoHtml(s.project, media, s.tone, 400)}</span>`;
  if (!s.cover) return `<span class="art word" aria-hidden="true"><b style="--n:${Math.max(3, (s.label || 'U/42').length)}">${esc(s.label || 'U/42')}</b></span>`;
  return pictureHtml(s.cover, s.alt, media.pictures, o);
}
export const cardHtml = (s, media, { lead = false, tag = 'h3', eager = false, flag = '', reason = '', big = false } = {}) => `<article class="story${lead ? ' lead' : ''}${big ? ' chief' : ''}" data-tone="${esc(s.tone)}"${s.project ? ` data-p="${esc(s.project)}"` : ''}><a href="${esc(s.url.replace(/\/?$/, '/'))}"><span class="cover"${s.clip ? ` data-clip="${esc(s.clip)}"` : ''}>${coverHtml(s, media, { lazy: !eager, sizes: lead ? '100vw' : big ? '(max-width:996px) 100vw, 66vw' : '(max-width:760px) 100vw, 50vw' })}${flag ? `<span class="flag">${esc(flag)}</span>` : ''}</span><span class="story-t">${reason ? `<span class="reason">${esc(reason)}</span>` : ''}<${tag}>${esc(s.title)}</${tag}><span class="sum">${esc(s.summary)}</span><span class="meta">${s.project ? logoHtml(s.project, media, s.tone, 36) : ''}<b>${esc(s.label)}</b> ${s.date ? `<time datetime="${iso(s.date)}">${shortDay(s.date)}</time> ` : ''}<span>${s.minutes} min read</span></span></span></a></article>`;
