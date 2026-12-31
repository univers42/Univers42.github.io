#!/usr/bin/env node
// Refresh static/assets/people.json, the list behind "The crew": everyone who committed to, reviewed or reported on a public repository.
//
//   GITHUB_TOKEN=... node tools/sync-people.mjs          about three calls per repository, so a token is needed; --force accepts a much shorter list
//
// It keeps a GitHub username, the public account number (for the picture), the repositories, what was done there and since when.
// No real names, no e-mail addresses, no commit counts. tools/people-settings.json holds what GitHub cannot know:
//   hide      people who asked not to be listed            same      second accounts of one person { "second": "main" }
//   machines  agents that use an ordinary account          ignore    accounts that are nobody
//   upstream  authors of code we imported, per repository  credit    work GitHub does not link to an account { "user": { "repository": "b" } }
// The letters: b = built (a commit, or a merged pull request), r = reviewed, t = told us (opened an issue).
// If GitHub does not answer in full, the old list is kept.
import { readFile, writeFile, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const ORG = 'Univers42', at = p => fileURLToPath(new URL(p, import.meta.url)), out = at('../static/assets/people.json');
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'crew-sync', 'X-GitHub-Api-Version': '2022-11-28' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
let calls = 0;
async function ask(path, again = 2) {
  calls++;
  let res; try { res = await fetch(path.startsWith('http') ? path : 'https://api.github.com/' + path, { headers, signal: AbortSignal.timeout(20000) }); } catch (e) { if (again) return ask(path, again - 1); throw e; }
  if (res.status >= 500 && again) { await new Promise(r => setTimeout(r, 1500)); return ask(path, again - 1); }
  if (res.status === 204 || res.status === 409) return { list: [], next: '', last: '' };         // an empty repository
  if (!res.ok) throw new Error(`GitHub answered ${res.status} for ${path}`);
  const link = res.headers.get('link') || '', rel = k => (link.match(new RegExp(`<([^>]+)>; rel="${k}"`)) || [])[1] || '';
  return { list: await res.json(), next: rel('next'), last: rel('last') };
}
async function all(path) { const o = []; for (let u = path; u;) { const r = await ask(u); o.push(...r.list); u = r.next; } return o; }
async function each(list, n, fn) { let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < list.length) await fn(list[i++]); })); }

async function main() {
  const set = JSON.parse(await readFile(at('people-settings.json'), 'utf8'));
  let old = { people: [] }; try { old = JSON.parse(await readFile(out, 'utf8')); } catch { /* first run */ }
  const known = new Map(old.people.flatMap(p => Object.entries(p.repos).map(([r, v]) => [`${p.login}/${r}`, v[1]])));   // a first day never changes, so it is asked once
  const low = v => String(v).toLowerCase(), has = (l, v) => (l || []).some(x => low(x) === low(v));
  const same = new Map(Object.entries(set.same).map(([k, v]) => [low(k), v]));
  const repos = (await all(`orgs/${ORG}/repos?type=public&per_page=100`)).filter(r => !r.private);
  if (!repos.length) throw new Error('GitHub listed no repository');

  const people = new Map(), machines = new Map(), ids = new Map(), ask1st = [];
  const note = (u, repo, kind, day) => {
    if (!u || !u.login || has(set.ignore, u.login)) return;
    const robot = u.type === 'Bot' || has(set.machines, u.login);
    if (robot) { const k = u.login.replace(/\[bot\]$/, ''); machines.set(k, (machines.get(k) || new Set()).add(repo)); return; }
    if (has(set.upstream[repo], u.login)) return;
    const login = same.get(low(u.login)) || u.login; if (has(set.hide, login) || has(set.hide, u.login)) return;
    if (login === u.login) ids.set(login, u.id);
    const p = people.get(login) || people.set(login, {}).get(login), v = p[repo] || (p[repo] = ['', '']);
    if (!v[0].includes(kind)) v[0] += kind;
    if (day && (!v[1] || day < v[1])) v[1] = day;
    if (kind === 'b' && !day) ask1st.push([login, u.login, repo]);
  };
  await each(repos, 10, async r => {
    const base = `repos/${ORG}/${encodeURIComponent(r.name)}/`;
    if (r.size) for (const u of await all(base + 'contributors?per_page=100')) note(u, r.name, 'b');
    const list = await all(base + 'issues?state=all&per_page=100');
    for (const i of list) if (!i.pull_request) note(i.user, r.name, 't', i.created_at.slice(0, 10)); else if (i.pull_request.merged_at) note(i.user, r.name, 'b', i.created_at.slice(0, 10));
    if (list.some(i => i.pull_request)) for (const c of await all(base + 'pulls/comments?per_page=100')) note(c.user, r.name, 'r', c.created_at.slice(0, 10));
  });
  for (const [login, list] of Object.entries(set.credit)) if (people.has(login)) for (const [repo, kinds] of Object.entries(list)) if (repos.some(r => r.name === repo)) for (const k of kinds) { const p = people.get(login), v = p[repo] || (p[repo] = ['', '']); if (!v[0].includes(k)) v[0] += k; }
  await each(ask1st, 10, async ([login, author, repo]) => {
    const v = people.get(login)[repo], k = known.get(`${login}/${repo}`); let day = k;
    if (!day) {
      const path = `repos/${ORG}/${encodeURIComponent(repo)}/commits?author=${encodeURIComponent(author)}&per_page=1`, a = await ask(path), z = a.last ? await ask(a.last) : a;
      day = z.list[0] ? z.list[0].commit.author.date.slice(0, 10) : '';
    }
    if (day && (!v[1] || day < v[1])) v[1] = day;
  });

  const born = new Map(repos.map(r => [r.name, r.created_at.slice(0, 10)]));
  const later = (a, b) => a > b ? a : b;                  // imported code can be older than the collective: nobody arrives before the repository they arrived in
  const list = [...people].map(([login, r]) => ({ login, id: ids.get(login), since: Object.entries(r).filter(([, v]) => v[1]).map(([n, v]) => later(v[1], born.get(n))).sort()[0] || '', repos: Object.fromEntries(Object.entries(r).sort((a, b) => low(a[0]) < low(b[0]) ? -1 : 1)) }))
    .filter(p => p.id).sort((a, b) => (a.since || '9') < (b.since || '9') ? -1 : a.since === b.since && low(a.login) < low(b.login) ? -1 : 1);     // in order of arrival: nobody is ranked
  if (list.length < old.people.length / 2 && !process.argv.includes('--force')) throw new Error(`only ${list.length} people found, the old list has ${old.people.length} (use --force if that is right)`);
  const tasks = await ask(`search/issues?per_page=1&q=${encodeURIComponent(`org:${ORG} is:issue is:open is:public no:assignee label:"good first issue"`)}`).then(r => r.list.incomplete_results ? old.tasks : r.list.total_count, () => old.tasks) ?? null;     // small tasks nobody has taken yet; null: GitHub never told us
  const bots = [...machines].map(([login, s]) => ({ login, repos: s.size })).sort((a, b) => low(a.login) < low(b.login) ? -1 : 1);
  const body = `{"org":${JSON.stringify(ORG)},"synced":${JSON.stringify(new Date().toISOString())},"people":[\n${list.map(p => JSON.stringify(p)).join(',\n')}\n],"machines":${JSON.stringify(bots)},"tasks":${tasks}}\n`;
  await writeFile(out + '.tmp', body); await rename(out + '.tmp', out);
  console.log(`${list.length} people and ${bots.length} machines written to assets/people.json (it had ${old.people.length}), ${calls} calls.`);
  for (const p of list) for (const [r, v] of Object.entries(p.repos)) if (v[1] && v[1] < born.get(r) && Object.keys(p.repos).length === 1) console.log(`  check: ${p.login} appears only in ${r}, with work older than the repository. If that code was imported, add them to "upstream".`);
}
// Whoever asked not to be listed leaves the old list too, even on a day GitHub does not answer.
async function hideInOld() {
  const { hide } = JSON.parse(await readFile(at('people-settings.json'), 'utf8')), old = JSON.parse(await readFile(out, 'utf8')), gone = new Set(hide.map(n => n.toLowerCase())), left = old.people.filter(p => !gone.has(p.login.toLowerCase()));
  if (left.length < old.people.length) await writeFile(out, `{"org":${JSON.stringify(old.org)},"synced":${JSON.stringify(old.synced)},"people":[\n${left.map(p => JSON.stringify(p)).join(',\n')}\n],"machines":${JSON.stringify(old.machines)},"tasks":${old.tasks ?? null}}\n`);
}
main().catch(async e => { await hideInOld(); console.error(`${e.message}. The old list is kept.`); process.exit(1); });
