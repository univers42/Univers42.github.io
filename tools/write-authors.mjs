// Writes stories/authors.yml from the crew list, so that "authors: your-github-username" works in a story with nothing to register.
// Usernames only: the site never shows a real name. Only the people who signed a story get a page.
import { readFile, readdir, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url), { people } = JSON.parse(await readFile(new URL('static/assets/people.json', root), 'utf8'));
const crew = new Map(people.map(p => [p.login.toLowerCase(), p])), signed = new Set();
for (const f of (await readdir(new URL('stories/', root))).filter(f => /^[^_].*\.mdx?$/.test(f))) {
  const head = (await readFile(new URL('stories/' + f, root), 'utf8')).match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] || '';
  for (const n of (head.match(/^authors:\s*(.+)$/m)?.[1] || '').replace(/[[\]"']/g, '').split(',').map(s => s.trim()).filter(Boolean)) signed.add(n);
  if (/^authors:\s*$/m.test(head)) for (const m of head.matchAll(/^\s+- ["']?([\w-]+)["']?\s*$/gm)) signed.add(m[1]);
}
const lines = ['# Written by tools/write-authors.mjs. Do not edit.', 'univers42:', '  name: Univers42', '  url: https://github.com/Univers42', '  image_url: /assets/emblem.jpg', '  page:', '    permalink: /univers42'];
for (const n of [...signed].sort()) {
  if (n === 'univers42') continue;
  if (!/^[a-z\d](?:-?[a-z\d]){0,38}$/i.test(n)) { console.error(`A story is signed by "${n}", which is not a GitHub username.`); process.exit(1); }
  const p = crew.get(n.toLowerCase()), name = p?.login || n;    // somebody new can sign too: they join the crew list with their first commit
  lines.push(`${JSON.stringify(n)}:`, `  name: ${JSON.stringify(name)}`, `  url: https://github.com/${name}`, `  image_url: ${p ? `https://avatars.githubusercontent.com/u/${+p.id}?s=96&v=4` : `https://github.com/${name}.png?size=96`}`, '  page:', `    permalink: /${name}`);
}
await writeFile(new URL('stories/authors.yml', root), lines.join('\n') + '\n');
