import React from 'react';
import Link from '@docusaurus/Link';
import Shell from '@site/src/editorial/Shell';

export default function BlogAuthorsListPage({ authors }) {
  return <Shell title="Writers" description="Who writes here.">
    <div className="front small"><h1>Writers</h1><div className="front-t"><p>Who writes here.</p><p className="ways"><Link to="/write/">Join them</Link></p></div></div>
    <ul className="rows">{authors.filter(a => a.page && a.count).map(a => <li key={a.key}><Link to={a.page.permalink}><b>{a.name}</b><span /><i>{a.count} {a.count === 1 ? 'story' : 'stories'}</i></Link></li>)}</ul>
  </Shell>;
}
