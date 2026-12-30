#!/usr/bin/env node
// Refresh static/assets/projects.json, the snapshot the wall paints first.
// It lists the public repositories of the organisation on GitHub and keeps only the fields the wall uses.
//
//   node tools/sync-wall.mjs            GITHUB_TOKEN=... raises the rate limit, --force accepts a much shorter list
//
// If GitHub does not answer, or answers with a list less than half as long as the last one, the old snapshot is kept.
import { readFile, writeFile, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const ORG = 'Univers42';
const out = fileURLToPath(new URL('../static/assets/projects.json', import.meta.url));
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'wall-sync', 'X-GitHub-Api-Version': '2022-11-28' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const keep = msg => { console.error(`${msg} The old snapshot is kept.`); process.exit(1); };

const projects = [];
for (let page = 1; ; page++) {
  let res;
  try { res = await fetch(`https://api.github.com/orgs/${ORG}/repos?type=public&per_page=100&page=${page}`, { headers }); }
  catch (e) { keep(`GitHub could not be reached (${e.message}).`); }
  if (!res.ok) keep(`GitHub answered ${res.status} on page ${page}.`);
  const list = await res.json();
  if (!Array.isArray(list)) keep('GitHub sent something that is not a list.');
  for (const r of list) {
    if (r.private) continue;                              // public repositories only, even with a token that can see more
    const spdx = r.license && r.license.spdx_id;
    projects.push({
      name: r.name, description: r.description || '', language: r.language || '', topics: r.topics || [],
      stars: r.stargazers_count || 0, forks: r.forks_count || 0, pushed: r.pushed_at || '', created: r.created_at || '',
      homepage: r.homepage || '', size: r.size || 0, fork: !!r.fork, archived: !!r.archived, license: spdx && spdx !== 'NOASSERTION' ? spdx : '',
    });
  }
  if (list.length < 100) break;
}

let before = 0;
try { before = JSON.parse(await readFile(out, 'utf8')).projects.length; } catch { /* first run */ }
if (!projects.length) keep('GitHub listed no repository.');
if (projects.length < before / 2 && !process.argv.includes('--force')) keep(`GitHub listed ${projects.length} repositories, the snapshot has ${before}. Run again with --force if that is right.`);

projects.sort((a, b) => a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1);
const body = `{"org":${JSON.stringify(ORG)},"synced":${JSON.stringify(new Date().toISOString())},"projects":[\n${projects.map(p => JSON.stringify(p)).join(',\n')}\n]}\n`;
await writeFile(out + '.tmp', body);
await rename(out + '.tmp', out);
console.log(`${projects.length} repositories written to assets/projects.json (it had ${before}). ${projects.filter(p => !p.size).length} of them are empty.`);
