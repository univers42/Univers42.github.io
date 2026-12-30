// npm test. What the engine draws must stay safe, and what the site adds to it must keep working.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { renderStory, renderReadme } from '../../src/editorial/render.mjs';
import { GENRES, genreOf } from '../../src/editorial/genres.mjs';
import { ansiLines } from '../../src/editorial/ansi.mjs';
import { readMedia } from '../../plugins/pictures.mjs';

const root = new URL('../../', import.meta.url), at = { org: 'Univers42', repo: 'demo' }, readme = (text, path = 'README.md') => renderReadme({ text, branch: 'main', path }, at);

test('nothing in a README can run code', () => {
  for (const s of ['<script>alert(1)</script>', '<img src=x onerror=alert(1)>', '[a](javascript:alert(1))', '[a](JaVa\tscript:alert(1))', '<a href="javascript:alert(1)">x</a>', '<svg onload=alert(1)>', '<iframe src="//x"></iframe>', '<details open ontoggle=alert(1)>x</details>', '[a](data:text/html,<script>1</script>)', '```"><script>\nx\n```', '# h <b onclick=x>y</b>', '|a|\n|-|\n|<script>x</script>|']) {
    for (const { html } of [readme(s), renderStory(s)]) assert.doesNotMatch(html, /<(script|iframe|svg|object|embed|form)\b|<[^>]+\son\w+\s*=|(href|src)="\s*(javascript|data):/i, s);
  }
});
test('links and pictures of a README point to GitHub', () => {
  const { html } = readme('[doc](docs/a b.md) [top](/LICENSE) [up](../x.md)\n\n![shot](img/a.png)', 'docs/README.md');
  assert.match(html, /blob\/main\/docs\/docs\/a%20b\.md|blob\/main\/docs\/docs\/a/);
  assert.match(html, /blob\/main\/LICENSE/); assert.match(html, /blob\/main\/x\.md/); assert.match(html, /raw\.githubusercontent\.com\/Univers42\/demo\/main\/docs\/img\/a\.png/);
});
test('the parts of a README about people are left out, and so are the links to them', () => {
  const { html, toc } = readme('# Demo\n\n- [Team](#-team-members-and-roles)\n- [Use](#use)\n\n## 👥 Team members and roles\n\n| Member |\n|-|\n| Jane Doe |\n\n### Logins\n\nJane again\n\n## Use\n\nmake\n\n## Contributing\n\nfork it\n\n## Authors\n\nJane Doe');
  assert.doesNotMatch(html, /Jane|<a href="#-?r--team/); assert.match(html, /href="#r-use"/); assert.match(html, /fork it/); assert.deepEqual(toc.map(t => t.text), ['Use', 'Contributing']);
});
test('badges and pictures from elsewhere are left out', () => {
  const { html } = readme('[![ci](https://img.shields.io/x.svg)](https://x.y)\n\n![spy](https://evil.example/p.gif)\n\ntext');
  assert.doesNotMatch(html, /<img|<a /); assert.match(html, /text/);
});
test('headings of a README: no second title, no skipped level, links to them work', () => {
  const { html, toc } = readme('# Demo\n\n[go](#how-it-works)\n\n## How it works\n\n#### Deep\n\n## How it works');
  assert.doesNotMatch(html, /<h1|<h4/); assert.match(html, /href="#r-how-it-works"/); assert.deepEqual(toc.map(t => t.id), ['r-how-it-works', 'r-how-it-works-1']);
});
test('a story: numbers, terminal, large quote, picture', () => {
  const { html, used } = renderStory('```numbers\n176 | projects\n```\n\n```console\n$ make <b>\n```\n\n> Remember this.\n\n![A board](a.webp "A *caption*")', { pictures: { 'a.webp': { w: 1000, h: 500 } } });
  assert.match(html, /<dt>projects<\/dt><dd>176<\/dd>/); assert.match(html, /<b>make &lt;b&gt;<\/b>/); assert.match(html, /<p class="pull">Remember this\.<\/p>/); assert.match(html, /<figcaption>A <em>caption<\/em><\/figcaption>/); assert.deepEqual(used, [{ name: 'a.webp', alt: 'A board' }]);
});
test('every README we have can be drawn', async () => {
  const { org, readmes } = JSON.parse(await readFile(new URL('data/readmes.json', root), 'utf8'));
  for (const [repo, r] of Object.entries(readmes)) { const { html } = renderReadme(r, { org, repo }); assert.doesNotMatch(html, /<script|<[^>]+\son\w+=|"javascript:/i, repo); const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(m => m[1]); assert.equal(new Set(ids).size, ids.length, `${repo}: two parts share an id`); }
});
test('the genres are the same on the wall, in the topics and on the project pages', async () => {
  const wall = await readFile(new URL('front/index.html', root), 'utf8'), topics = await readFile(new URL('stories/topics.yml', root), 'utf8');
  const list = [...wall.slice(wall.indexOf('const GENRES')).split('];')[0].matchAll(/id: '(\w+)', label: '([^']+)'/g)].map(m => [m[1], m[2]]);
  assert.deepEqual(GENRES.map(g => [g.id, g.label]), list);
  for (const [id, label] of list) if (id !== 'unsorted') assert.ok(topics.includes(`${id}:\n  label: ${label}\n`), id);
});
test('a category chosen by hand wins over the topic on GitHub', () => {
  assert.equal(genreOf(['u42-graphics'], 'gaming').id, 'gaming'); assert.equal(genreOf(['u42-graphics']).id, 'graphics'); assert.equal(genreOf([]).id, 'unsorted');
});
test('terminal, video, compare, gallery, demo and situation', () => {
  const media = { strict: true, pictures: { 'a.webp': { w: 1600, h: 900 }, 'b.webp': { w: 1600, h: 900 } }, clips: { 'c.mp4': { w: 800, h: 600 } }, demos: { d: 120 }, terminals: { t: { title: 'T <1>', recorded: '2026-12-30', steps: [{ cmd: 'echo "<b>"', out: '\x1b[31mred\x1b[0m <i>\nplain' }] } } };
  const draw = s => renderStory(s, media).html;
  const t = draw('```terminal\nt\n```'); assert.match(t, /T &lt;1&gt;/); assert.match(t, /echo &quot;&lt;b&gt;&quot;/); assert.match(t, /<span class="l"><span style="color:#\w{6}">red<\/span> &lt;i&gt;<\/span>/);
  const v = draw('```video\nc.mp4 | What happens\n0:00 | Start\n1:05 | Later <x>\n```'); assert.match(v, /aria-label="What happens"/); assert.match(v, /data-at="65"/); assert.match(v, /Later &lt;x&gt;/); assert.match(v, /<video [^>]*controls/);
  assert.match(draw('![What happens](c.mp4 "Caption")'), /<figcaption>Caption<\/figcaption>/);
  assert.match(draw('```compare\na.webp | One | Before\nb.webp | Two | After\n```'), /type="range"[^>]*aria-label="Slide between “Before” and “After”"/);
  assert.match(draw('```gallery\na.webp | One | c\nb.webp | Two\n```'), /(<li>.*){2}/s); assert.match(draw('```demo\nd | Try it | Type.\n```'), /data-demo="d"/);
  assert.match(draw('```situation\nYou have | A `x` | y\n```'), /<dt>You have<\/dt><dd>A <code>x<\/code> \| y<\/dd>/);
  for (const bad of ['```terminal\nnope\n```', '![x](nope.mp4)', '![](c.mp4)', '```demo\nnope | t\n```', '```compare\na.webp | One | Before\n```', '```gallery\na.webp\n```', '```demo\nd\n```']) assert.throws(() => draw(bad), /./, bad);
  assert.doesNotThrow(() => renderStory('```terminal\nnope\n```\n\n```compare\nx\n```\n\n```constructor\nx\n```'));      // the preview of the Write page never crashes
});
test('the colours of a terminal can always be read', () => {
  const lum = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; }, on = (a, b) => (Math.max(lum(a), lum(b)) + .05) / (Math.min(lum(a), lum(b)) + .05);
  for (let bg = -1; bg < 256; bg += 17) for (let fg = 0; fg < 256; fg++) { const [l] = ansiLines(`\x1b[38;5;${fg}m${bg < 0 ? '' : `\x1b[48;5;${bg}m`}x`), c = l.match(/color:(#\w{6})/)[1], b = l.match(/background:(#\w{6})/)?.[1] || '#1c0a26'; assert.ok(on(c, b) >= 4.5, `${fg} on ${bg}: ${on(c, b)}`); }
  assert.deepEqual(ansiLines('a\x1b[2J\x1b]0;title\x07b\nc'), ['ab', 'c']);
});
test('every logo is a small, harmless SVG that belongs to a project', async () => {
  const dir = new URL('static/assets/logos/', root), { projects } = JSON.parse(await readFile(new URL('static/assets/projects.json', root), 'utf8')), names = new Set(projects.map(p => p.name.toLowerCase()));
  for (const f of await readdir(dir)) { const svg = await readFile(new URL(f, dir), 'utf8'); assert.ok(names.has(f.replace(/\.svg$/, '')), `${f}: no project has this name`); assert.doesNotMatch(svg, /<script|<foreignObject|\son\w+=|href="(?!#)/i, f); assert.ok(svg.length < 40000, f); }
});
test('every story can be drawn with the media it names, and holds nothing private', async () => {
  const media = { ...await readMedia(), strict: true }, dir = new URL('stories/', root);
  for (const f of (await readdir(dir)).filter(n => n.endsWith('.md'))) {
    const text = (await readFile(new URL(f, dir), 'utf8')), { html, used } = renderStory(text.replace(/^---\n[\s\S]*?\n---\n/, ''), media); for (const u of used) { assert.ok(media.pictures[u.name], `${f}: ${u.name}`); assert.ok(u.alt, `${f}: ${u.name} has no description`); }
    const cover = text.match(/^cover: ([\w-]+\.webp)/m)?.[1], clip = text.match(/^clip: (\S+)/m)?.[1]; if (cover) assert.ok(media.pictures[cover], `${f}: ${cover}`); if (clip) assert.ok(media.clips[clip], `${f}: ${clip}`);
    assert.doesNotMatch(html + text, /\/Users\/|\/home\/(?!user|you\b|student|dev\b)\w+|gh[pousr]_\w{20}|AKIA\w{12}|-----BEGIN|[\w.]+@(gmail|outlook|hotmail|student)\./i, f);
  }
});
