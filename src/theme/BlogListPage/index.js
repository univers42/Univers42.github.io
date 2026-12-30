import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { usePluginData } from '@docusaurus/useGlobalData';
import Shell from '@site/src/editorial/Shell';
import Html from '@site/src/editorial/Html';
import { cardHtml } from '@site/src/editorial/cards.mjs';
import { coverPage } from '@site/src/editorial/magazine.mjs';

const SHOWN = 6;                                                // more than this, and the rest waits on the page of the category
export default function BlogListPage({ metadata }) {
  const { media, stories, mag } = usePluginData('univers42-editorial'), { genres, skills, old } = useDocusaurusContext().siteConfig.customFields;
  const issue = { ...mag.issue, list: mag.issue.list.map(u => stories.find(s => s.url === u)) }, shown = list => list.slice(0, SHOWN);
  const parts = genres.map(g => ({ ...g, list: stories.filter(s => s.topic === g.id) })).filter(g => g.list.length), loose = stories.filter(s => !s.topic);
  if (loose.length) parts.push({ id: 'more', label: 'More stories', blurb: '', list: loose });
  return <Shell title="The magazine" description={metadata.blogDescription}>
    <Html as="section" className="mag" aria-labelledby="issue-h" html={coverPage({ ...mag, issue, media, h: 'h1' })} />
    <div className="all-t"><h2>All {stories.length} stories</h2><p className="ways"><Link to="/issues/">All issues</Link><Link to="/people/">All people</Link><Link to="/write/">Write one</Link></p></div>
    <nav className="cats" aria-label="Categories"><ul>{parts.map(g => <li key={g.id}><a href={`#${g.id}`}>{g.label} <span>{g.list.length}<span className="sr"> {g.list.length === 1 ? 'story' : 'stories'}</span></span></a></li>)}</ul></nav>
    {parts.map(g => <section key={g.id} className="cat" data-tone={g.tone} aria-labelledby={g.id}>
      <div className="cat-t"><h2 id={g.id}>{g.label}</h2><p>{g.blurb}{old[g.id] && <> <Link to={`/projects/?g=${old[g.id]}`}>Every {skills.find(k => k.id === old[g.id]).label} project</Link></>}</p></div>
      <Html className={`grid n${shown(g.list).length}`} html={shown(g.list).map(s => cardHtml(s, media)).join('\n')} />
      {g.list.length > SHOWN && <p className="pages"><Link className="btn paper" to={`/stories/topics/${g.id}/`}>All {g.list.length} stories in {g.label}</Link></p>}
    </section>)}
  </Shell>;
}
