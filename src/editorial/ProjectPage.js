import React from 'react';
import Link from '@docusaurus/Link';
import { usePluginData } from '@docusaurus/useGlobalData';
import Shell from './Shell';
import Html from './Html';
import { breakable, cardHtml, logoHtml } from './cards.mjs';
import { situationHtml } from './blocks.mjs';
import { day } from './dates.mjs';
import { personUrl } from './magazine.mjs';

export default function ProjectPage({ project: p }) {
  const { media } = usePluginData('univers42-editorial'), r = p.readme, n = p.name.length, use = p.stories.find(s => s.use)?.use, drawn = media.logos.includes(p.name.toLowerCase());
  const facts = [p.genreLabel, p.language, p.archived && 'Archived', p.fork && 'A fork', p.license].filter(Boolean);
  return <Shell title={p.name} description={p.about || `${p.name}, a project by Univers42.`}>
    <article data-tone={p.tone} className="project">
      <header className="p-open" style={{ '--n': Math.max(6, n) }}>
        <div className="p-name">{drawn && <Html as="span" html={logoHtml(p.name, media, p.tone, 140)} />}<h1>{p.name.split(/(?<=[-_.])/).map((t, i) => <React.Fragment key={i}>{i > 0 && <wbr />}{t}</React.Fragment>)}</h1></div>
        <div className="p-side">
          <p className="sum">{p.about || 'This repository has no description on GitHub yet.'}</p>
          <p className="meta">{facts.join(' · ')}{p.created && <> · started <time dateTime={p.created}>{day(p.created)}</time></>}{p.release && <> · version {p.release.version}, <time dateTime={p.release.date}>{day(p.release.date)}</time></>}{!p.empty && p.pushed && <> · updated <time dateTime={p.pushed}>{day(p.pushed)}</time></>}</p>
          <p className="go"><a className="btn lime" href={p.github} target="_blank" rel="noopener">Open on GitHub</a>{p.site && <a className="btn paper" href={p.site} target="_blank" rel="noopener">Visit its site</a>}</p>
        </div>
      </header>
      {use && <section className="p-use" aria-labelledby="use-h"><h2 id="use-h">When you would use it</h2><Html html={situationHtml(use)} /></section>}
      {p.crew.length > 0 && <section className="p-crew" aria-labelledby="crew-h"><h2 id="crew-h">Who worked on it</h2>
        <ul>{p.crew.map(m => <li key={m.login}><Link to={personUrl(m.login)}><img src={`https://avatars.githubusercontent.com/u/${+m.id}?s=80&v=4`} alt="" width="40" height="40" loading="lazy" />{m.login}</Link></li>)}</ul></section>}
      {p.stories.length > 0 && <section aria-labelledby="st-h"><h2 id="st-h" className="p-h">{p.stories.length === 1 ? 'Its story' : 'Its stories'}</h2><Html className={p.stories.length === 1 ? '' : 'grid'} html={p.stories.map(s => cardHtml(s, media, { lead: p.stories.length === 1 })).join('')} /></section>}
      {r && !r.thin ? <section className="readme" aria-label="README">
        <div className="r-in">
          <div className="r-top"><p>From the README on GitHub, drawn by <Link to="/projects/markdown-engine/">our own Markdown engine</Link>.</p>
            {r.toc.length > 3 && <details><summary>Contents</summary><ul>{r.toc.map(t => <li key={t.id}><a href={`#${t.id}`}>{t.text}</a></li>)}</ul></details>}</div>
          <Html className="md" html={r.html} />
          <p className="r-end"><a href={r.edit} target="_blank" rel="noopener">See this README on GitHub</a></p>
        </div>
      </section> : <section className="readme"><div className="r-in"><p className="none">{p.empty ? 'The repository exists, and the code does not yet.' : r ? 'Its README is still only a few words long. When it grows, it appears here.' : 'This project has no README yet. The day it gets one, it appears here.'}</p></div></section>}
      <section className="p-next"><h2>Do you know this project? <em>Tell its story.</em></h2><Link className="btn lime" to={`/write/?project=${encodeURIComponent(p.name)}`}>Write about {p.name}</Link></section>
      {p.near.length > 0 && <section aria-labelledby="near-h"><h2 id="near-h" className="p-h">More in {p.genreLabel}</h2><ul className="rows">{p.near.map(x => <li key={x.name}><Link to={x.url}><b><Html as="span" html={logoHtml(x.name, media, x.tone)} /><Html as="span" html={breakable(x.name)} /></b><span>{x.about}</span><i>{x.language}</i></Link></li>)}</ul></section>}
    </article>
  </Shell>;
}
