// Writes data/readmes.json: the README of every public repository, which the site turns into project pages.
// Run it with a token: GITHUB_TOKEN=$(gh auth token) node tools/sync-readmes.mjs
// The workflow runs it once a day, on the first run of the day. If GitHub does not answer for a repository, its earlier README is kept.
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const root = new URL('../', import.meta.url), file = new URL('data/readmes.json', root);
const { org, projects } = JSON.parse(await readFile(new URL('static/assets/projects.json', root), 'utf8'));
const old = await readFile(file, 'utf8').then(JSON.parse).catch(() => ({ readmes: {} }));
const headers = { accept: 'application/vnd.github+json', 'user-agent': 'univers42-site', ...(process.env.GITHUB_TOKEN && { authorization: `Bearer ${process.env.GITHUB_TOKEN}` }) };
const LIMIT = 200_000, readmes = {}; let kept = 0;

async function read({ name }) {
  const r = await fetch(`https://api.github.com/repos/${org}/${encodeURIComponent(name)}/readme`, { headers });
  if (r.status === 404) return null;                          // this repository has no README
  if (!r.ok) throw new Error(`${name}: ${r.status}`);
  const j = await r.json(), text = Buffer.from(j.content, 'base64').toString('utf8');
  if (!/\.(md|markdown|mdown)$/i.test(j.name) && /\.\w+$/.test(j.name)) return null;   // .rst, .org and the like are not Markdown
  const at = j.html_url.split('/blob/')[1];                   // branch/path; a branch name may hold a slash, so the path is cut from the end
  return { branch: at.slice(0, -(j.path.length + 1)), path: j.path, text: text.slice(0, LIMIT) };
}
const queue = [...projects];
await Promise.all(Array.from({ length: 12 }, async () => {
  for (let p; p = queue.shift();) try { const r = await read(p); if (r) readmes[p.name] = r; }
  catch (e) { if (old.readmes[p.name]) { readmes[p.name] = old.readmes[p.name]; kept++; } console.warn(String(e.message)); }
}));
if (kept > projects.length / 2) { console.error('GitHub hardly answered: the old file stays as it is'); process.exit(1); }
await mkdir(new URL('data/', root), { recursive: true });
await writeFile(file, JSON.stringify({ org, readmes: Object.fromEntries(Object.entries(readmes).sort(([a], [b]) => a.localeCompare(b))) }, null, 1) + '\n');
console.log(`${Object.keys(readmes).length} READMEs of ${projects.length} projects${kept ? `, ${kept} kept from before` : ''}`);
