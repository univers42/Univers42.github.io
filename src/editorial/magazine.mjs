// The magazine: one issue a week, a logbook that fills itself, and what we know about a person.
// Everything is worked out from dates, so the same day always gives the same page. The programme is data/magazine.yml.
import { esc } from './render.mjs';
import { cardHtml, logoHtml, ARROW } from './cards.mjs';

import { DAY, WEEK, iso, at, dayAndMonth, longDay, monthOf, span } from './dates.mjs';

export const slugOf = url => url.replace(/\/$/, '').split('/').pop();
export const emphasis = t => esc(t).replace(/\*([^*]+)\*/g, '<em>$1</em>');
export const plainTitle = t => t.replace(/\*/g, '');
const and = l => l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l.at(-1)}`;

// "important: why" in a story opens the magazine from the day of the story to "until" (two weeks when nothing is said).
const urgent = (s, day) => s.important && iso(s.date) <= day && day <= (s.until || iso(+at(s.date) + 2 * WEEK));

// Every issue from the first one to the one of today. Past issues never see stories that came later.
export function issues(plan, stories, today) {
  const start = at(plan.first), now = at(today); if (new Date(start).getUTCDay() !== 1) throw new Error('data/magazine.yml: "first" must be a Monday');
  const bySlug = new Map(stories.map(s => [slugOf(s.url), s]));
  const find = (slug, n) => { const s = bySlug.get(slug); if (!s) throw new Error(`data/magazine.yml, issue ${n}: there is no story called "${slug}"`); return s; };
  const planned = (plan.issues || []).map((p, i) => { const list = [p.important, ...(p.with || [])]; if (new Set(list).size !== list.length) throw new Error(`data/magazine.yml, issue ${i + 1}: a story is named twice`); return { title: p.title, why: p.why, list: list.map(x => find(x, i + 1)) }; });
  const used = new Map(), out = [], count = Math.max(1, Math.floor((now - start) / WEEK) + 1);
  for (let i = 0; i < count; i++) {
    const from = iso(start + i * WEEK), to = iso(start + i * WEEK + 6 * DAY), last = i === count - 1, day = last ? iso(Math.max(now, start)) : to;
    const ready = stories.filter(s => iso(s.date) <= to || i < planned.length); let { title, why, list } = planned[i] || {};
    if (!list) {                                                // nothing planned: stories nobody has read here yet, newest first, then the ones that waited longest
      list = [...ready].sort((a, b) => (used.get(a.url) ?? -1) - (used.get(b.url) ?? -1) || b.date - a.date || (a.url < b.url ? -1 : 1)).slice(0, 4);
      const fresh = list.some(s => !used.has(s.url)); title = fresh ? 'New in the *workshop*' : 'Worth reading *again*'; why = fresh ? 'What people finished lately, with one story to start with.' : 'Four stories that have not been on the cover for a while.';
    }
    const now1 = stories.filter(s => urgent(s, day)).sort((a, b) => b.date - a.date)[0];
    if (now1) list = [now1, ...list.filter(s => s !== now1)].slice(0, 4);
    for (const s of list) used.set(s.url, i);
    out.push({ n: i + 1, from, to, title, why, reason: now1 ? String(now1.important) : '', list });
  }
  return out;
}

// What happened, newest first. Each line comes from something with a date: a release, a first day, an event, a story.
export function logbook({ projects, people, releases, stories, events, today }) {
  const log = [], add = (date, kind, title, text, url, p) => iso(date) <= today && log.push({ date: iso(date), kind, title, text, url, p });
  const page = new Map(projects.map(p => [p.name.toLowerCase(), p])), group = (list, key) => [...list.reduce((m, x) => { const k = key(x); return m.set(k, [...(m.get(k) || []), x]); }, new Map()).values()];
  for (const l of group(releases, r => `${r.project}${r.date.slice(0, 7)}`)) { const p = page.get(l[0].project.toLowerCase()); if (p) add(l[0].date, 'Release', `${p.name} ${l[0].version}`, l.length > 1 ? `The newest of ${l.length} versions in ${monthOf(l[0].date)}.` : p.about, p.url, p.name); }
  for (const l of group(projects.filter(p => !p.empty && !p.fork && p.created && /^\w/.test(p.name)), p => iso(p.created))) l.length > 2 ? add(l[0].created, 'Project', `${l.length} new projects`, `${and(l.slice(0, 3).map(p => p.name))}${l.length > 3 ? ` and ${l.length - 3} more` : ''}.`, '/projects/') : l.forEach(p => add(p.created, 'Project', `${p.name} begins`, p.about, p.url, p.name));
  for (const l of group(people.filter(p => p.since), p => p.since)) add(l[0].since, 'People', l.length > 3 ? `${l.length} people arrive` : `${and(l.map(p => p.login))} ${l.length > 1 ? 'arrive' : 'arrives'}`, `First work on ${l.length > 3 ? 'our projects' : and([...new Set(l.map(p => Object.entries(p.repos).sort((a, b) => (a[1][1] || '9') < (b[1][1] || '9') ? -1 : 1)[0][0]))])}.`, l.length > 1 ? '/people/' : personUrl(l[0].login));
  for (const l of group(stories, s => iso(s.date))) l.length > 2 ? add(l[0].date, 'Story', `${l.length} stories`, `“${l[0].title}”, “${l[1].title}” and ${l.length - 2} more.`, '/stories/') : l.forEach(s => add(s.date, 'Story', s.title, s.summary, s.url, s.project));
  for (const e of events || []) add(e.date, 'Event', e.title, e.text || '', e.link);
  const rank = ['Event', 'Story', 'Release', 'Project', 'People'];
  return log.sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : rank.indexOf(a.kind) - rank.indexOf(b.kind) || (a.title < b.title ? -1 : 1));
}
// A few lines for the cover: the newest of each kind, then the newest of the rest. One project appears once, and a plan is not news.
export const latest = (log, n) => {
  const pick = new Set(), seen = new Set(), news = log.filter(e => !/\(planned\)/.test(e.text)), take = e => { if (e && pick.size < n && !(e.p && seen.has(e.p))) { pick.add(e); if (e.p) seen.add(e.p); } };
  for (const k of ['Event', 'Story', 'Release', 'Project', 'People']) take(news.find(e => e.kind === k && !(e.p && seen.has(e.p))));
  for (const e of news) if (e.kind !== 'Story' && e.kind !== 'People') take(e);
  return log.filter(e => pick.has(e));
};

export const personUrl = login => `/people/${login.toLowerCase()}/`;
export const face = (p, size, cls = '') => `<img${cls && ` class="${cls}"`} src="https://avatars.githubusercontent.com/u/${+p.id}?s=${size * 2}&amp;v=4" alt="" width="${size}" height="${size}" loading="lazy" decoding="async">`;
const DID = { b: 'Built', r: 'Reviewed', t: 'Reported' };
export function personOf(p, projects, stories) {
  const page = new Map(projects.map(x => [x.name.toLowerCase(), x]));
  const work = Object.entries(p.repos).map(([name, [did, day]]) => ({ ...page.get(name.toLowerCase()), did: [...did].map(k => DID[k]).filter(Boolean), built: did.includes('b'), day: day || '' })).filter(x => x.name).map(({ name, url, about, genre, genreLabel, tone, language, did, built, day }) => ({ name, url, about, genre, genreLabel, tone, language, did, built, day }));
  work.sort((a, b) => (a.day || '9') < (b.day || '9') ? 1 : -1);
  const built = new Set(work.filter(w => w.built).map(w => w.name.toLowerCase())), tally = k => { const m = new Map(); for (const w of work) if (w.built && w[k]) m.set(w[k], (m.get(w[k]) || 0) + 1); return [...m].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).map(x => x[0]); };
  return { login: p.login, id: p.id, since: p.since, url: personUrl(p.login), work, languages: tally('language').slice(0, 6), fields: tally('genreLabel').slice(0, 4), stories: stories.filter(s => s.project && built.has(s.project.toLowerCase())) };
}

/* ---- the pages ---- */
export const logHtml = (list, media) => `<ol class="log">${list.map(e => `<li data-kind="${e.kind}"><time datetime="${e.date}"><b>${dayAndMonth(e.date)[0]}</b> ${dayAndMonth(e.date)[1]}<span class="sr"> ${e.date.slice(0, 4)}</span></time><div><p class="kind">${e.kind}</p><p class="log-t">${e.url ? `<a href="${esc(e.url)}">${esc(e.title)}</a>` : esc(e.title)}</p>${e.text ? `<p class="log-x">${esc(e.text)}</p>` : ''}</div>${e.p ? logoHtml(e.p, media, 'violet', 36) : ''}</li>`).join('')}</ol>`;
export const crewOf = (issue, crew) => { const m = new Map(); for (const s of issue.list) for (const p of crew(s.project) || []) if (!m.has(p.login)) m.set(p.login, p); return [...m.values()].sort((a, b) => a.login.toLowerCase() < b.login.toLowerCase() ? -1 : 1); };

// The cover of an issue. The front page and /stories/ show the same one.
export function coverPage({ issue, today, log, people, media, h = 'h2', now = true }) {
  const [lead, ...rest] = issue.list, sub = h === 'h1' ? 'h2' : 'h3';
  return `<header class="mast"><p class="mast-l"><b>Issue ${issue.n}</b><span>${span(issue.from, issue.to)}</span>${now ? `<time datetime="${today}">${longDay(today)}</time>` : ''}</p>
<${h} class="mast-h" id="issue-h">${emphasis(issue.title)}</${h}>${issue.why ? `<p class="mast-w">${esc(issue.why)}</p>` : ''}</header>
<div class="cover-g${log ? '' : ' alone'}"><div class="cover-l">${cardHtml(lead, media, { tag: sub, eager: h === 'h1', flag: 'Important', reason: issue.reason, big: true })}</div>
${log ? `<aside class="cover-s" aria-labelledby="log-h"><${sub} id="log-h">What happened</${sub}>${logHtml(log, media)}<p><a class="more" href="/logbook/">The whole logbook ${ARROW}</a></p></aside>` : ''}</div>
<div class="trio">${rest.map(s => cardHtml(s, media, { tag: sub })).join('\n')}</div>
${people.length ? `<section class="folk" aria-labelledby="folk-h"><${sub} id="folk-h">The people behind this issue</${sub}><ul>${people.map(p => `<li><a href="${personUrl(p.login)}">${face(p, 56)}<span>${esc(p.login)}</span></a></li>`).join('')}</ul></section>` : ''}`;
}
