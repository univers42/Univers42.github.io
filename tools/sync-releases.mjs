#!/usr/bin/env node
// Refresh data/releases.json: the published versions of every project, for the logbook of the magazine.
//
//   GITHUB_TOKEN=... node tools/sync-releases.mjs        one call per repository that has code, so a token is needed
//
// Only the tag, the day and the repository are kept. If GitHub does not answer in full, the old list stays.
import { readFile, writeFile, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const at = p => fileURLToPath(new URL(p, import.meta.url)), out = at('../data/releases.json');
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'release-sync', 'X-GitHub-Api-Version': '2022-11-28' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

try {
  const { org, projects } = JSON.parse(await readFile(at('../static/assets/projects.json'), 'utf8')), releases = [], todo = projects.filter(p => p.size && !p.fork);
  await Promise.all(Array.from({ length: 10 }, async () => { for (let p; p = todo.pop();) {
    const res = await fetch(`https://api.github.com/repos/${org}/${encodeURIComponent(p.name)}/releases?per_page=100`, { headers, signal: AbortSignal.timeout(20000) });
    if (res.status === 404) continue;                          // renamed or removed since the last list
    if (!res.ok) throw new Error(`GitHub answered ${res.status} for ${p.name}`);
    for (const r of await res.json()) { const version = r.tag_name.match(/\d+(\.\d+)+/)?.[0]; if (!r.draft && version) releases.push({ project: p.name, version, date: r.published_at.slice(0, 10) }); }
  } }));
  releases.sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : a.project < b.project ? -1 : a.project > b.project ? 1 : b.version.localeCompare(a.version, 'en', { numeric: true }));
  let before = 0; try { before = JSON.parse(await readFile(out, 'utf8')).releases.length; } catch { /* first run */ }
  if (releases.length < before / 2 && !process.argv.includes('--force')) throw new Error(`only ${releases.length} versions found, the old list has ${before} (use --force if that is right)`);
  await writeFile(out + '.tmp', `{"releases":[\n${releases.map(r => JSON.stringify(r)).join(',\n')}\n]}\n`); await rename(out + '.tmp', out);
  console.log(`${releases.length} versions of ${new Set(releases.map(r => r.project)).size} projects written to data/releases.json (it had ${before}).`);
} catch (e) { console.error(`${e.message}. The old list is kept.`); process.exit(1); }
