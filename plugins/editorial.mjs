// One page per project (its README drawn by Univers42/markdown-engine), one per person, one per issue of the magazine,
// the logbook, and the issue of the week on the cinematic front page.
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ARROW, TONES } from '../src/editorial/cards.mjs';
import { esc, renderReadme, renderStory } from '../src/editorial/render.mjs';
import { load } from 'js-yaml';
import { issues, logbook, latest, personOf, crewOf, coverPage, plainTitle } from '../src/editorial/magazine.mjs';
import { iso, longDay } from '../src/editorial/dates.mjs';
import { situationRows } from '../src/editorial/blocks.mjs';
import { GENRES } from '../src/editorial/genres.mjs';
import { OLD, SKILLS, SPOKEN, skillsOf } from '../src/editorial/skills.mjs';
import { readMedia } from './pictures.mjs';

const A = '<!-- stories:start -->', B = '<!-- stories:end -->';
export const pageOf = name => `/projects/${name.replace(/^\.+/, '')}/`;     // a folder that starts with a dot would not be published
const today = () => /^\d{4}-\d\d-\d\d$/.test(process.env.EDITION || '') ? process.env.EDITION : iso(Date.now());   // EDITION=2027-02-01 npm run build shows the magazine of that day
const json = async (root, path, or) => { try { return JSON.parse(await readFile(join(root, path), 'utf8')); } catch (e) { if (or) return or; throw e; } };

// What a card needs to know about a story. The theme does the same in src/theme/story.js.
const storyOf = ({ metadata: m, content }) => {
  const f = m.frontMatter, who = m.source.replace('@site/', '');
  if (!m.date) throw new Error(`${who}: "date" is missing`);
  if (!f.description) throw new Error(`${who}: "description" is missing. It is the sentence under the title`);
  if (f.tone && !TONES.includes(f.tone)) throw new Error(`${who}: "tone" must be one of ${TONES.join(', ')}`);
  if (f.cover && !f.cover.startsWith('art:') && !f.alt) throw new Error(`${who}: the cover needs an "alt" that says what is in the picture`);
  const topic = m.tags[0]?.permalink.replace(/\/$/, '').split('/').pop() || '', use = content.match(/^```situation\r?\n([\s\S]*?)\r?\n```/m);
  if (m.tags.length > 1) throw new Error(`${who}: a story has one topic, so that it is listed in one place`);
  return { topic, clip: f.clip, use: use ? situationRows(use[1]) : null, url: m.permalink.replace(/\/?$/, '/'), title: m.title, summary: f.description, label: f.label || f.project || m.tags[0]?.label || 'Univers42', date: +new Date(m.date), minutes: Math.max(1, Math.round(m.readingTime || 1)), cover: f.cover, alt: f.alt, tone: f.tone || 'violet', number: f.number, project: f.project, ...(f.important && { important: String(f.important), until: f.until ? iso(f.until) : '' }) };
};
// The front page greets people who arrived after the last build. These accounts are not newcomers: machines, second accounts, people who asked not to be listed, authors of code we imported (for that repository only). Only a number stands for each, never the name.
const hashOf = v => { let h = 2166136261; for (const c of v) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
async function notNew() { const s = JSON.parse(await readFile(new URL('../tools/people-settings.json', import.meta.url), 'utf8')); return [...s.hide, ...s.machines, ...s.ignore, ...Object.keys(s.same), ...Object.entries(s.upstream).flatMap(([repo, l]) => l.map(n => `${n}/${repo}`))].map(n => hashOf(n.toLowerCase())); }
function fillHome(html, mag, stories, media, pages, wheel) {                     // the front page opens with the issue of the week
  const a = html.indexOf(A), b = html.indexOf(B); if (a < 0 || b < a) throw new Error('front/index.html: the markers stories:start and stories:end are missing');
  const lead = mag.issue.list[0], part = `${coverPage({ ...mag, media })}\n<ul class="by-topic" aria-label="Sections">${GENRES.map(g => [g, stories.filter(s => s.topic === g.id).length]).filter(x => x[1]).map(([g, n]) => `<li><a href="/stories/#${g.id}">${esc(g.label)} <span>${n}<span class="sr"> ${n === 1 ? 'story' : 'stories'}</span></span></a></li>`).join('')}</ul>\n<p class="all"><a class="btn paper" href="/stories/">All ${stories.length} stories ${ARROW}</a><a class="btn out" href="/write/">Write a story ${ARROW}</a></p>`;
  return (html.slice(0, a + A.length) + '\n' + part + '\n' + html.slice(b)).replace('data-pages=""', `data-pages="${pages.join(' ')}"`).replace('<script type="application/json" id="u42-data">{}</script>', () => `<script type="application/json" id="u42-data">${JSON.stringify(wheel).replace(/</g, '\\u003c')}</script>`).replace('data-logos=""', `data-logos="${esc(media.logos.join(' '))}"`)
    .replace(/<!-- issue:start -->[\s\S]*?<!-- issue:end -->/, `<a class="tonight" href="${esc(lead.url)}"><small>Issue ${mag.issue.n} · <time datetime="${mag.today}">${longDay(mag.today)}</time></small><b>${esc(lead.title)}</b><span>Read the story ${ARROW}</span></a>`);
}

// people/<username>.md: what a person says about themselves, in their own words. The first line is the headline.
async function ownWords(root) {
  const files = await readdir(join(root, 'people')).then(l => l.filter(n => n.endsWith('.md') && !/^(README|_)/i.test(n)), () => []), media = await readMedia();
  return Object.fromEntries(await Promise.all(files.map(async n => { const text = (await readFile(join(root, 'people', n), 'utf8')).trim(), [line, ...rest] = text.split(/\r?\n/); return [n.slice(0, -3).toLowerCase(), { line: line.replace(/^#+\s*/, ''), html: renderStory(rest.join('\n').trim(), { ...media, strict: true }).html }]; })));
}

export default function editorial({ siteDir }) {
  let home = async () => { throw new Error('the stories are not loaded yet'); };
  return {
    name: 'univers42-editorial',
    getPathsToWatch: () => ['data/*.json', 'front/index.html', 'data/magazine.yml', 'people/*.md', 'static/assets/projects.json', 'static/assets/stories/*.webp', 'static/assets/clips/*', 'static/assets/terminals/*.json', 'static/assets/logos/*.svg'].map(p => join(siteDir, p)),
    async loadContent() {
      const [plan, { releases }, words, front, { org, projects }, { people }, { readmes }, settings, sorted, media, logos] = await Promise.all([readFile(join(siteDir, 'data/magazine.yml'), 'utf8').then(load), json(siteDir, 'data/releases.json', { releases: [] }), ownWords(siteDir), readFile(join(siteDir, 'front/index.html'), 'utf8'), json(siteDir, 'static/assets/projects.json'), json(siteDir, 'static/assets/people.json'), json(siteDir, 'data/readmes.json', { readmes: {} }), json(siteDir, 'data/pages-settings.json', {}), json(siteDir, 'data/skills.json', {}), readMedia(), readdir(join(siteDir, 'static/assets/logos')).then(l => l.filter(n => n.endsWith('.svg')).map(n => n.slice(0, -4)), () => [])]);
      const crew = new Map(); for (const p of people) for (const r of Object.keys(p.repos)) { const k = r.toLowerCase(); if (!crew.has(k)) crew.set(k, []); crew.get(k).push({ login: p.login, id: p.id }); }
      const ids = new Set(SKILLS.map(k => k.id)), chosen = Object.fromEntries(Object.entries(sorted).filter(([k]) => k !== '_').map(([k, v]) => [k.toLowerCase(), v]));
      for (const [k, v] of Object.entries(chosen)) for (const id of v.split(' ')) if (!ids.has(id)) throw new Error(`data/skills.json: there is no kind "${id}" (${k}). The kinds are ${[...ids].join(', ')}`);
      const { terminals, ...light } = media;                    // the recordings are already inside the stories
      const hide = new Set((settings.hideReadme || []).map(n => n.toLowerCase()));
      const sentences = Object.fromEntries(Object.entries(settings.sentences || {}).map(([k, v]) => [k.toLowerCase(), v]));
      for (const w of Object.keys(words)) if (!people.some(p => p.login.toLowerCase() === w)) throw new Error(`people/${w}.md: nobody on the crew wall is called "${w}". The file must be named after a GitHub username`);
      return { org, plan, releases, people, words, media: { ...light, logos }, sentences, projects: projects.map(p => {
        const skills = skillsOf(p, chosen[p.name.toLowerCase()]), g = SKILLS.find(k => k.id === skills[0]), r = !hide.has(p.name.toLowerCase()) && readmes[p.name];
        return { name: p.name, url: pageOf(p.name), about: sentences[p.name.toLowerCase()] || p.description || '', genre: g.id, genreLabel: g.label, skills, tone: g.tone, language: p.language || '', pushed: p.pushed, created: p.created, empty: !p.size, archived: p.archived, fork: p.fork, license: p.license || '', site: /^https:\/\//.test(p.homepage || '') ? p.homepage : '', github: `https://github.com/${org}/${p.name}`, crew: crew.get(p.name.toLowerCase()) || [], readme: r ? { ...renderReadme(r, { org, repo: p.name }), edit: `https://github.com/${org}/${p.name}/blob/${r.branch}/${r.path}` } : null };
      }) };
    },
    async allContentLoaded({ allContent, actions }) {
      const { projects, media, sentences, plan, releases, people, words } = allContent['univers42-editorial'].default, blog = allContent['docusaurus-plugin-content-blog'].default;
      const stories = blog.blogPosts.filter(p => !p.metadata.unlisted).map(storyOf), known = new Set(projects.map(p => p.name.toLowerCase()));
      for (const s of stories) if (s.project && !known.has(s.project.toLowerCase())) throw new Error(`${s.url}: there is no project called "${s.project}" on the wall`);
      const about = new Map(); for (const s of stories) if (s.project) { const k = s.project.toLowerCase(); about.set(k, [...(about.get(k) || []), s]); }
      const row = p => ({ name: p.name, url: p.url, about: p.about, genre: p.genre, skills: p.skills, tone: p.tone, language: p.language, empty: p.empty, readme: !!p.readme && !p.readme.thin, story: about.has(p.name.toLowerCase()) });
      const rows = projects.map(row), day = today(), crews = new Map(projects.map(p => [p.name.toLowerCase(), p.crew])), crew = name => crews.get((name || '').toLowerCase());
      const all = issues(plan, stories, day), log = logbook({ projects, people, releases, stories, events: plan.events, today: day }), issue = all.at(-1);
      const mag = { issue, today: day, log: latest(log, 6), people: crewOf(issue, crew) }, slim = i => ({ ...i, list: i.list.map(s => s.url) });
      const last = new Map(); for (const r of releases) if (!last.has(r.project.toLowerCase())) last.set(r.project.toLowerCase(), { version: r.version, date: r.date });
      actions.setGlobalData({ mag: { ...mag, issue: slim(issue), count: all.length }, media, stories: stories.map(({ use, ...s }) => s), about: Object.fromEntries(projects.filter(p => about.has(p.name.toLowerCase())).map(p => [p.name.toLowerCase(), { name: p.name, url: p.url, genre: p.genreLabel, language: p.language, license: p.license, github: p.github, site: p.site, crew: p.crew, pushed: p.pushed, created: p.created, release: last.get(p.name.toLowerCase()) || null }])), names: projects.map(p => p.name), pages: Object.fromEntries(projects.map(p => [p.name.toLowerCase(), p.url])) });
      actions.addRoute({ path: '/projects/', component: '@site/src/editorial/ProjectList.js', exact: true, modules: { rows: await actions.createData('projects.json', rows) } });
      await Promise.all(projects.map(async p => {
        const near = rows.filter(r => r.genre === p.genre && r.name !== p.name && !r.empty).sort((a, b) => b.story - a.story || b.readme - a.readme || a.name.localeCompare(b.name)).slice(0, 4);
        const data = await actions.createData(`project-${p.name.replace(/\W/g, '_')}.json`, { ...p, release: last.get(p.name.toLowerCase()) || null, stories: about.get(p.name.toLowerCase()) || [], near });
        actions.addRoute({ path: p.url, component: '@site/src/editorial/ProjectPage.js', exact: true, modules: { project: data } });
      }));
      const personal = [...stories].sort((a, b) => (crew(a.project)?.length || 99) - (crew(b.project)?.length || 99));   // on a person's page, the projects made by few people come first
      const crewPages = people.map(p => ({ ...personOf(p, projects, personal), words: words[p.login.toLowerCase()] || null }));
      actions.addRoute({ path: '/people/', component: '@site/src/editorial/PeopleList.js', exact: true, modules: { people: await actions.createData('people.json', crewPages.map((p, i) => ({ did: [...new Set(Object.values(people[i].repos).flatMap(v => [...v[0]]))].join(''), login: p.login, id: p.id, since: p.since, url: p.url, projects: p.work.length, fields: p.fields.slice(0, 2), stories: p.stories.length, words: p.words?.line || '' }))) } });
      await Promise.all(crewPages.map(async (p, i) => actions.addRoute({ path: p.url, component: '@site/src/editorial/PersonPage.js', exact: true, modules: { person: await actions.createData(`person-${p.login.toLowerCase().replace(/\W/g, '_')}.json`, { ...p, next: crewPages[(i + 1) % crewPages.length].login }) } })));
      actions.addRoute({ path: '/logbook/', component: '@site/src/editorial/Logbook.js', exact: true, modules: { log: await actions.createData('logbook.json', log) } });
      actions.addRoute({ path: '/issues/', component: '@site/src/editorial/IssueList.js', exact: true, modules: { issues: await actions.createData('issues.json', all.map(i => ({ ...slim(i), name: plainTitle(i.title), lead: i.list[0] })).reverse()) } });
      await Promise.all(all.map(async i => actions.addRoute({ path: `/issues/${i.n}/`, component: '@site/src/editorial/IssuePage.js', exact: true, modules: { issue: await actions.createData(`issue-${i.n}.json`, { ...i, people: crewOf(i, crew), older: i.n > 1, newer: i.n < all.length }) } })));
      const pages = rows.filter(r => r.readme || r.story).map(r => r.name.toLowerCase());
      home = async () => fillHome(await readFile(join(siteDir, 'front/index.html'), 'utf8'), mag, stories, media, pages, { skills: SKILLS, old: OLD, by: SPOKEN, skip: await notNew(), wrote: Object.keys(words), of: Object.fromEntries(projects.map(p => [p.name.toLowerCase(), p.skills.join(' ')])), say: sentences, stories: Object.fromEntries([...about].map(([k, l]) => [k, l[0].url])) });
    },
    async postBuild({ outDir }) { await writeFile(join(outDir, 'index.html'), await home()); },
    // While writing (npm start), "/" is the front page too. Docusaurus joins the lists that two such functions return, so ours adds itself to the shared one.
    configureWebpack: (_, isServer) => isServer || process.env.NODE_ENV === 'production' ? {} : { devServer: { setupMiddlewares: list => {
      list.unshift({ name: 'front-page', middleware: (req, res, next) => /^\/(index\.html)?(\?|$)/.test(req.url) ? home().then(h => { res.setHeader('content-type', 'text/html; charset=utf-8'); res.end(h); }, next) : next() });
      return [];
    } } },
  };
}
