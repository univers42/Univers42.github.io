// Markdown to HTML, with Univers42/markdown-engine. The same code runs while the site is built and in the preview of the
// Write page, so what you see there is what gets published.
import { parse, renderHtml } from '../../.generated/engine.mjs';
import { BLOCKS, clipHtml } from './blocks.mjs';

export const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const OPTIONS = { htmlSubset: true };                           // of raw HTML, only the harmless tags GitHub allows get through
const text = n => Array.isArray(n) ? n.map(text).join('') : !n ? '' : n.type === 'image' ? n.alt : n.type === 'line_break' ? ' ' : n.value ?? text(n.children);
const slug = s => s.toLowerCase().trim().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-') || 'part';
export const inline = s => { const b = parse(String(s), OPTIONS); return b.length === 1 && b[0].type === 'paragraph' ? tidy(renderHtml(b)).replace(/^<p>|<\/p>$/g, '') : esc(s); };

// The engine escapes every "<" of the text, so these patterns can only meet real tags.
const tidy = html => html
  .replace(/ data-block-state="\w+"/g, '')
  .replace(/<img [^>]*>/g, t => t.replace(/ (loading|decoding)="[^"]*"/g, '').replace('<img ', '<img loading="lazy" decoding="async" '))
  .replace(/<code class="inline-code"[^>]*>/g, '<code>')       // the site has its own colours for it
  .replace(/<(em|strong|del) style="[^"]*"/g, '<$1')
  .replace(/<pre/g, '<pre tabindex="0"')
  .replace(/<th( style="[^"]*")?><\/th>/g, '<td></td>')
  .replace(/<table>/g, '<div class="table" role="group" aria-label="Table" tabindex="0"><table>').replace(/<\/table>/g, '</table></div>')
  .replace(/<input type="checkbox"( checked)?/g, (_, on) => `<input type="checkbox"${on || ''} aria-label="${on ? 'Done' : 'To do'}"`);

// name.webp is the toned picture; name-real.webp shows through where you point; name-s.webp is for small screens
export function pictureHtml(name, alt, pictures, { lazy = true, sizes = '100vw', zoom = false } = {}) {
  const p = pictures[name], at = n => `/assets/stories/${n}`; if (!p) return `<span class="lens missing">Picture not found: ${esc(name)}</span>`;
  const set = p.small ? ` srcset="${at(name.replace('.webp', '-s.webp'))} ${p.small}w, ${at(name)} ${p.w}w" sizes="${sizes}"` : '';
  const pic = `<span class="lens${p.real ? '' : ' plain'}" style="--ar:${p.w}/${p.h}"${p.real ? ` data-lens="${at(name.replace('.webp', '-real.webp'))}"` : ''}><img src="${at(name)}"${set} width="${p.w}" height="${p.h}" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async"><canvas aria-hidden="true"></canvas></span>`;
  return zoom ? `<button type="button" class="zoom" data-zoom="${at(name)}" aria-haspopup="dialog">${pic}</button>` : pic;
}
export const numbersHtml = rows => `<dl class="figures">${rows.map(([n, t]) => `<div><dt>${esc(t)}</dt><dd>${esc(n)}</dd></div>`).join('')}</dl>`;

function codeHtml({ lang, value }) {
  if (lang === 'numbers') return numbersHtml(value.split('\n').filter(l => l.trim()).map(l => l.split('|').map(x => x.trim())));
  if (lang === 'console') return `<pre class="code" tabindex="0" aria-label="Terminal"><code>${value.split('\n').map(c => c.startsWith('$ ') ? `<i aria-hidden="true">$ </i><b>${esc(c.slice(2))}</b>` : esc(c)).join('\n')}</code></pre>`;
  return `<div class="code copy"><pre tabindex="0" aria-label="Code"><code>${esc(value)}</code></pre><button type="button" data-copy>Copy<span class="sr"> this code</span></button></div>`;
}
// Gives every heading an id of its own, and never lets a level be skipped.
function headings(blocks, { prefix = '', top = 2 } = {}) {
  const seen = new Map(), toc = []; let last = top - 1;
  const least = Math.min(...blocks.filter(b => b.type === 'heading').map(b => b.level));
  for (const b of blocks) if (b.type === 'heading') {
    const t = text(b.children).trim(), s = slug(t), n = seen.get(s) || 0; seen.set(s, n + 1);
    b.id = prefix + s + (n ? '-' + n : ''); b.level = last = Math.min(b.level - least + top, last + 1, 6);
    if (b.level === top && t) toc.push({ id: b.id, text: t });
  }
  return toc;
}

// media: { pictures, clips, terminals, demos, strict }. With strict, something that is missing stops the build.
export function renderStory(markdown, media = {}) {
  const { pictures = {} } = media, all = { ...media, pictures }, blocks = parse(markdown, OPTIONS), used = [], toc = headings(blocks);
  const html = blocks.map(b => {
    const only = b.type === 'paragraph' && b.children.length === 1 && b.children[0];
    if (b.type === 'code_block') {
      if (!Object.hasOwn(BLOCKS, b.lang || '')) return codeHtml(b);
      try { return BLOCKS[b.lang](b.value, all); } catch (e) { if (media.strict) throw e; return `<div class="soon"><p>${esc(e.message)}</p></div>`; }   // in the preview the mistake is shown where it is
    }
    if (only && only.type === 'image' && !/^https?:/.test(only.src)) {
      const name = only.src.replace(/^.*\//, ''); if (name.endsWith('.mp4')) return clipHtml(name, only.alt, all, { caption: only.title });
      used.push({ name, alt: only.alt });
      const plain = pictures[name] && !pictures[name].real;
      return `<figure${plain ? ' class="shot"' : ''} style="--w:${Math.round((pictures[name]?.w || 1200) * (plain ? .8 : .66))}px">${pictureHtml(name, only.alt, pictures, { zoom: plain, sizes: plain ? '(max-width:1240px) 100vw, 1180px' : '100vw' })}${only.title ? `<figcaption>${inline(only.title)}</figcaption>` : ''}</figure>`;
    }
    if (b.type === 'blockquote' && b.children.length === 1 && b.children[0].type === 'paragraph') return tidy(renderHtml(b.children)).replace('<p>', '<p class="pull">');
    return tidy(renderHtml([b]));
  }).join('\n');
  return { html, used, toc };
}

/* ---- a README, written for GitHub, made at home on this site ---- */
const OURS = /^https:\/\/(raw|user-images|camo|private-user-images)\.githubusercontent\.com\/|^https:\/\/github\.com\/(user-attachments\/|[^/]+\/[^/]+\/(raw|blob|assets)\/)/;   // pictures come from GitHub only
const BADGE = /shields\.io|badge|scorecard\.dev/i;
// These parts often hold real names. The site shows usernames only, and its own "Who worked on it" already says who.
const PEOPLE = /\b(team members?|members?|authors?|contributors?|contributions|credits|acknowledge?ments?|mentors?|maintainers?|the team|our team|thanks|équipe|auteurs?|equipo|autores?)\b/iu;
function withoutPeople(blocks) {
  let skip = 0;
  return blocks.filter(b => { if (b.type === 'heading') { if (skip && b.level <= skip) skip = 0; if (!skip && PEOPLE.test(text(b.children))) skip = b.level; } return !skip; });
}
export function renderReadme({ text: source, branch, path }, { org, repo }) {
  let blocks = parse(source, OPTIONS);
  const dir = path.includes('/') ? path.slice(0, path.lastIndexOf('/') + 1) : '', enc = p => p.split('/').map(encodeURIComponent).join('/');
  const web = `https://github.com/${org}/${repo}/blob/${enc(branch)}/`, raw = `https://raw.githubusercontent.com/${org}/${repo}/${enc(branch)}/`;
  const from = (base, u) => { try { return new URL(u.startsWith('/') ? u.slice(1) : enc2(dir) + u, base).href; } catch { return base; } }, enc2 = p => p ? enc(p.slice(0, -1)) + '/' : '';
  const link = u => /^#/.test(u) ? '#r-' + slug(decode(u.slice(1))) : /^[a-z][\w+.-]*:|^\/\//i.test(u) ? u : from(web, u);
  const image = u => { const full = /^https?:/i.test(u) ? u : from(raw, u); return BADGE.test(full) || !OURS.test(full) ? '' : full.replace(/^(https:\/\/github\.com\/[^/]+\/[^/]+\/)blob\//, '$1raw/'); };
  // Goes through the whole tree once: links and pictures get full addresses, badges and what they leave empty go away.
  const visit = n => {
    if (n.type === 'image') { n.src = image(n.src); return !!n.src; }
    if (n.type === 'link') { const had = n.children.length; n.children = n.children.filter(visit); n.href = link(n.href); return !had || n.children.length > 0; }
    if (n.type === 'html_element') {
      if (n.tag === 'img') { n.attrs.src = image(n.attrs.src || ''); n.attrs.alt ??= ''; return !!n.attrs.src; }
      if (n.attrs?.href) n.attrs.href = link(n.attrs.href);
      if (/^h[1-6]$/.test(n.tag)) n.tag = 'p';                  // a heading written in HTML has no place in the outline
    }
    for (const k of ['children', 'title', 'summary', 'rows', 'cells']) if (Array.isArray(n[k])) n[k] = n[k].filter(visit);
    if (n.head) visit(n.head);
    if (n.items) for (const i of n.items) { i.term.forEach(visit); i.definitions.flat().forEach(visit); }
    return n.type !== 'paragraph' || n.children.some(c => c.type !== 'text' || c.value.trim());
  };
  blocks = blocks.filter(visit).filter(b => b.type !== 'front_matter');
  const first = blocks.findIndex(b => b.type === 'heading');
  if (first >= 0 && first < 3 && blocks[first].level === 1) blocks.splice(first, 1);   // the page already has the project's name as its title
  while (blocks[0]?.type === 'thematic_break') blocks.shift();
  blocks = withoutPeople(blocks);
  const toc = headings(blocks, { prefix: 'r-' }), ids = new Set(blocks.filter(b => b.type === 'heading').map(b => b.id));
  const html = blocks.map(b => b.type === 'code_block' ? codeHtml({ ...b, lang: '' }) : tidy(renderHtml([b]))).join('\n')
    .replace(/<a href="#([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (all, id, label) => ids.has(id) ? all : label);          // a link to a part that is not here becomes plain text
  return { html, toc, thin: source.split(/\s+/).length < 40 };
}
const decode = s => { try { return decodeURIComponent(s); } catch { return s; } };
