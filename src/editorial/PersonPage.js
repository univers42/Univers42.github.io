import React from 'react';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { usePluginData } from '@docusaurus/useGlobalData';
import Shell from './Shell';
import Html from './Html';
import { breakable, nick, cardHtml, logoHtml } from './cards.mjs';
import { personUrl } from './magazine.mjs';
import { day, monthOf, shortDay } from './dates.mjs';

const SHOWN = 3, ROWS = 14, start = login => `# One line about you\n\nA few sentences in your own words: what you are learning, what you like to build, what you would like to do next.\n`;
export default function PersonPage({ person: p }) {
  const { media } = usePluginData('univers42-editorial'), { repo } = useDocusaurusContext().siteConfig.customFields, w = p.words;
  const file = `people/${p.login}.md`, edit = w ? `${repo}/edit/main/${file}` : `${repo}/new/main?filename=${encodeURIComponent(file)}&value=${encodeURIComponent(start(p.login))}`;
  const row = x => <li key={x.name}><Link to={x.url}><b><Html as="span" html={logoHtml(x.name, media, x.tone)} /><Html as="span" html={breakable(x.name)} /></b><span>{x.about}</span><i>{x.did.join(', ')}{x.day && <><br /><time dateTime={x.day}>{shortDay(x.day)}</time></>}</i></Link></li>;
  return <Shell title={p.login} description={w?.line || `${p.login} and the ${p.work.length} projects they work on in Univers42.`}>
    {!w && <Head><meta name="robots" content="noindex" /></Head>}{/* search engines find a person only after that person wrote something here */}
    <article className="person">
      <header className="who-open"><img src={`https://avatars.githubusercontent.com/u/${+p.id}?s=640&v=4`} alt={`The GitHub picture of ${p.login}`} width="320" height="320" />
        <div><Html as="h1" style={{ '--n': Math.max(7, p.login.length) }} html={nick(p.login)} /><p className="sum">{w?.line || (p.fields.length ? `Works on ${p.fields.map(f => f).join(', ')}.` : 'Helps with reviews and reports.')}</p>
          <dl>{p.since && <div><dt>First work here</dt><dd>{day(p.since)}</dd></div>}<div><dt>Projects</dt><dd>{p.work.length}</dd></div>{p.languages.length > 0 && <div><dt>In</dt><dd>{p.languages.join(', ')}</dd></div>}</dl>
          <p className="go"><a className="btn lime" href={`https://github.com/${encodeURIComponent(p.login)}`} target="_blank" rel="noopener">GitHub profile</a></p></div></header>
      {w && <section className="body own" aria-label="In their own words"><Html style={{ display: 'contents' }} html={w.html} /></section>}
      {p.stories.length > 0 && <section aria-labelledby="ps-h"><h2 className="p-h" id="ps-h">{p.stories.length === 1 ? 'A story they helped to build' : 'Stories they helped to build'}</h2><Html className={`grid n${Math.min(SHOWN, p.stories.length)}`} html={p.stories.slice(0, SHOWN).map(s => cardHtml(s, media)).join('\n')} />
        {p.stories.length > SHOWN && <details className="rest"><summary>{p.stories.length - SHOWN} more {p.stories.length - SHOWN === 1 ? 'story' : 'stories'}</summary><ul>{p.stories.slice(SHOWN).map(s => <li key={s.url}><Link to={s.url}>{s.title}</Link> <span>{s.label}</span></li>)}</ul></details>}</section>}
      <section aria-labelledby="pw-h"><h2 className="p-h" id="pw-h">{p.work.length === 1 ? 'Project' : 'Projects, newest first'}</h2>
        <ul className="rows work">{p.work.slice(0, ROWS).map(row)}</ul>{p.work.length > ROWS && <details className="rest"><summary>{p.work.length - ROWS} more {p.work.length - ROWS === 1 ? 'project' : 'projects'}</summary><ul className="rows work">{p.work.slice(ROWS).map(row)}</ul></details>}</section>
      <section className="p-next" id="own"><h2>{w ? <>Is this you? <em>Keep it fresh.</em></> : <>Is this you? <em>Say it in your words.</em></>}</h2><a className="btn lime" href={edit} target="_blank" rel="noopener">{w ? 'Change your page' : 'Write your page'}</a></section>
      <Link className="then" to={personUrl(p.next)}><span>Next person</span><b>{p.next}</b></Link>
    </article>
  </Shell>;
}
