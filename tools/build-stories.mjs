// Turns stories/*.md into pages. Run it after you add or change a story: node tools/build-stories.mjs
// It writes stories/index.html, stories/<name>/index.html, and the stories part of index.html (between the two markers).
// No packages to install. The site's workflow runs it too, so a story edited on GitHub publishes itself.
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const root = new URL('../', import.meta.url), SITE = 'https://univers42.github.io/';
const HOME_LEAD = 'fdf-black-hole', HOME_ROW = ['polish-4248-tests', 'hydrawn-one-link', '42ctl-keys-stay-home'];   // what the front page shows; the newest stories fill any gap
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safe = u => /^(https:\/\/|#|\.\.?\/|[a-z0-9])/i.test(u) && !/^[a-z]+:/i.test(u.replace(/^https:/i, '')) ? u : '#';
const day = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const ARROW = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M1 6h10M7 2l4 4-4 4"/></svg>', OUT = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 10 10 2M4 2h6v6"/></svg>';

/* ---- a small Markdown: headings, paragraphs, lists, quotes, code, pictures, and a block of numbers ---- */
const inline = t => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, a, u) => `<a href="${safe(u)}"${/^https:/.test(u) ? ' target="_blank" rel="noopener"' : ''}>${a}</a>`);
function parse(src, file) {
  const m = src.replace(/\r/g, '').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/); if (!m) throw new Error(`${file}: the block between the two --- lines is missing`);
  const meta = Object.fromEntries(m[1].split('\n').filter(Boolean).map(l => { const i = l.indexOf(':'); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; }));
  for (const k of ['title', 'summary', 'label', 'date', 'cover', 'tone']) if (!meta[k]) throw new Error(`${file}: "${k}" is missing`);
  if (!meta.cover.startsWith('art:') && !meta.alt) throw new Error(`${file}: the cover needs an "alt" that says what is in the picture`);
  return { ...meta, slug: file.replace(/\.md$/, ''), body: m[2], minutes: Math.max(1, Math.round(m[2].split(/\s+/).length / 200)) };
}
async function size(name) {                               // width and height of a webp, so the page does not jump while it loads
  const b = await readFile(new URL('assets/stories/' + name, root)), t = b.toString('latin1', 12, 16);
  return t === 'VP8X' ? [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)] : t === 'VP8L' ? [1 + (b.readUInt32LE(21) & 0x3fff), 1 + ((b.readUInt32LE(21) >> 14) & 0x3fff)] : [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}
// name.webp is the toned picture; name-real.webp, when there is one, shows through where you point; name-s.webp is for small screens
async function picture(name, alt, up, { lazy = true, sizes = '100vw' } = {}) {
  const [w, h] = await size(name), at = n => `${up}assets/stories/${n}`, real = name.replace('.webp', '-real.webp'), small = name.replace('.webp', '-s.webp'), has = n => existsSync(new URL('assets/stories/' + n, root));
  const set = has(small) ? ` srcset="${at(small)} ${(await size(small))[0]}w, ${at(name)} ${w}w" sizes="${sizes}"` : '';
  return `<span class="lens"${has(real) ? ` data-lens="${at(real)}"` : ''}><img src="${at(name)}"${set} width="${w}" height="${h}" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async"><canvas aria-hidden="true"></canvas></span>`;
}
async function render(body, up) {
  const out = [], L = body.split('\n'); let i = 0;
  while (i < L.length) {
    const l = L[i]; let m;
    if (!l.trim()) { i++; continue; }
    if (m = l.match(/^```(\w*)/)) {
      const code = []; i++; while (i < L.length && !L[i].startsWith('```')) code.push(L[i++]); i++;
      if (m[1] === 'numbers') out.push(`<dl class="figures">${code.filter(Boolean).map(c => { const [n, t] = c.split('|').map(x => x.trim()); return `<div><dt>${esc(t)}</dt><dd>${esc(n)}</dd></div>`; }).join('')}</dl>`);
      else if (m[1] === 'console') out.push(`<pre class="code" tabindex="0" aria-label="Terminal"><code>${code.map(c => c.startsWith('$ ') ? `<i aria-hidden="true">$ </i><b>${esc(c.slice(2))}</b>` : esc(c)).join('\n')}</code></pre>`);
      else out.push(`<div class="code copy"><pre tabindex="0" aria-label="Commands"><code>${esc(code.join('\n'))}</code></pre><button type="button" data-copy>Copy<span class="sr"> the commands</span></button></div>`);
    } else if (m = l.match(/^## (.+)/)) { out.push(`<h2>${inline(m[1])}</h2>`); i++; }
    else if (m = l.match(/^!\[([^\]]*)\]\(([\w.-]+)(?: "(.*)")?\)$/)) { out.push(`<figure style="--w:${Math.round((await size(m[2]))[0] * .66)}px">${await picture(m[2], m[1], up)}${m[3] ? `<figcaption>${inline(m[3])}</figcaption>` : ''}</figure>`); i++; }
    else if (l.startsWith('> ')) { out.push(`<p class="pull">${inline(l.slice(2))}</p>`); i++; }
    else if (l.startsWith('- ')) { const it = []; while (i < L.length && L[i].startsWith('- ')) it.push(`<li>${inline(L[i++].slice(2))}</li>`); out.push(`<ul>${it.join('')}</ul>`); }
    else { const t = []; while (i < L.length && L[i].trim() && !/^(```|## |> |- |!\[)/.test(L[i])) t.push(L[i++]); out.push(`<p>${inline(t.join(' '))}</p>`); }
  }
  return out.join('\n');
}

/* ---- pieces shared by the front page, the list and the stories ---- */
const cover = async (s, up, o) => s.cover === 'art:number' ? `<span class="art" aria-hidden="true"><b data-roll>${esc(s.number || '42')}</b></span>` : s.cover === 'art:key' ? `<span class="art key" aria-hidden="true"><img src="${up}assets/icon-key.svg" alt="" width="443" height="468"></span>` : picture(s.cover, s.alt, up, o);
const card = async (s, up, lead, tag = 'h3', eager = false) => `<article class="story${lead ? ' lead' : ''}" data-tone="${esc(s.tone)}"${s.project ? ` data-p="${esc(s.project)}"` : ''}><a href="${up}stories/${s.slug}/"><span class="cover">${await cover(s, up, { lazy: !eager, sizes: lead ? '100vw' : '(max-width:760px) 100vw, 50vw' })}</span><span class="story-t"><${tag}>${esc(s.title)}</${tag}><span class="sum">${esc(s.summary)}</span><span class="meta"><b>${esc(s.label)}</b> ${s.minutes} min read</span></span></a></article>`;
const FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=DM+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap" rel="stylesheet">';
const page = ({ title, text, path, image, up, main, here }) => `<!doctype html>
<!-- Written by tools/build-stories.mjs. Change the .md file in stories/, not this page. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)} · Univers42</title>
<meta name="description" content="${esc(text)}">
<meta name="theme-color" content="#1c0a26">
<link rel="icon" href="${up}assets/emblem.jpg">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(text)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}${image}">
<meta name="twitter:card" content="summary_large_image">
${FONTS}
<link rel="stylesheet" href="${up}assets/stories.css">
<link rel="stylesheet" href="${up}assets/story-page.css">
</head>
<body>
<a class="skip" href="#main">Skip to the story</a>
<header class="top"><a class="mark" href="${up}"><span aria-hidden="true">U/<em>42</em></span><span class="sr">Univers42, home</span></a>
<nav aria-label="Main"><a href="${up}#launchpad">Apps</a><a href="${up}stories/"${here ? ' aria-current="page"' : ''}>Stories</a><a href="${up}#wall">Projects</a><a href="${up}#join">Join</a></nav></header>
<main id="main" tabindex="-1">
${main}
</main>
<footer><a href="${up}">Back to Univers42</a><a href="https://github.com/Univers42" target="_blank" rel="noopener">GitHub</a><a href="https://discord.gg/hGDRBpndNu" target="_blank" rel="noopener">Discord</a><p>Univers42 is independent and is not affiliated with the 42 school.</p></footer>
<script src="${up}assets/stories.js" defer></script>
</body>
</html>
`;

const dir = new URL('stories/', root), stories = [];
for (const f of (await readdir(dir)).filter(f => /^[\w-]+\.md$/.test(f))) stories.push(parse(await readFile(new URL(f, dir), 'utf8'), f));
stories.sort((a, b) => b.date.localeCompare(a.date) || (a.slug === HOME_LEAD ? -1 : b.slug === HOME_LEAD ? 1 : a.slug.localeCompare(b.slug)));
const shareImage = s => s.cover.startsWith('art:') ? 'assets/emblem.jpg' : 'assets/stories/' + s.cover;

for (const [i, s] of stories.entries()) {
  const up = '../../', next = stories[(i + 1) % stories.length], onWall = s.project ? `<a class="btn out" href="${up}#wall?p=${encodeURIComponent(s.project)}">See it on the wall</a>` : '';
  const main = `<article class="read" data-tone="${esc(s.tone)}">
<header class="open"><span class="cover">${await cover(s, up, { lazy: false })}</span>
<div class="open-t"><h1>${esc(s.title)}</h1><div><p class="sum">${esc(s.summary)}</p><p class="meta"><b>${esc(s.label)}</b> <time datetime="${esc(s.date)}">${day(s.date)}</time> · ${s.minutes} min read</p></div></div></header>
<div class="body">
${await render(s.body, up)}
<p class="go">${s.link ? `<a class="btn lime" href="${esc(safe(s.link))}" target="_blank" rel="noopener">${esc(s.linkText || 'See the project')} ${OUT}</a>` : ''}${onWall}</p>
</div>
</article>
<section class="next" aria-labelledby="next-h"><h2 id="next-h">Next story</h2>${await card(next, up, true)}</section>`;
  await mkdir(new URL(s.slug + '/', dir), { recursive: true });
  await writeFile(new URL(s.slug + '/index.html', dir), page({ title: s.title, text: s.summary, path: `stories/${s.slug}/`, image: shareImage(s), up, main }));
}
const cards = []; for (const [i, s] of stories.entries()) cards.push(await card(s, '../', !i, 'h2', !i));
await writeFile(new URL('index.html', dir), page({ title: 'Stories', text: 'What we build, how it works, and what we learned on the way.', path: 'stories/', image: shareImage(stories[0]), up: '../', here: true, main: `<div class="front"><h1>Stories</h1><p>What we build, how it works, and what we learned on the way.</p></div>\n<div class="grid">${cards.join('\n')}</div>` }));

const by = new Map(stories.map(s => [s.slug, s])), row = HOME_ROW.map(k => by.get(k)).filter(Boolean), lead = by.get(HOME_LEAD) || stories[0];
for (const s of stories) if (row.length < 3 && s !== lead && !row.includes(s)) row.push(s);
const home = new URL('index.html', root), html = await readFile(home, 'utf8'), A = '<!-- stories:start -->', B = '<!-- stories:end -->', a = html.indexOf(A), b = html.indexOf(B);
if (a < 0 || b < a) throw new Error('index.html: the markers stories:start and stories:end are missing');
const part = `${await card(lead, '', true)}\n<div class="trio">${(await Promise.all(row.map(s => card(s, '', false)))).join('\n')}</div>\n<p class="all"><a class="btn paper" href="stories/">All ${stories.length} stories ${ARROW}</a></p>`;
await writeFile(home, html.slice(0, a + A.length) + '\n' + part + '\n' + html.slice(b));
console.log(`${stories.length} stories written`);
