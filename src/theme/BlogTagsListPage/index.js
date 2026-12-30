import React from 'react';
import Link from '@docusaurus/Link';
import Shell from '@site/src/editorial/Shell';

export default function BlogTagsListPage({ tags }) {
  return <Shell title="Topics" description="Every topic with at least one story.">
    <div className="front small"><h1>Topics</h1><div className="front-t"><p>Every topic with at least one story.</p><p className="ways"><Link to="/stories/">All stories</Link></p></div></div>
    <ul className="rows">{[...tags].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label)).map(t => <li key={t.permalink}><Link to={t.permalink}><b>{t.label}</b><span>{t.description}</span><i>{t.count} {t.count === 1 ? 'story' : 'stories'}</i></Link></li>)}</ul>
  </Shell>;
}
