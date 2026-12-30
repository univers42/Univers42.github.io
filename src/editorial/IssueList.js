import React from 'react';
import Link from '@docusaurus/Link';
import { usePluginData } from '@docusaurus/useGlobalData';
import Shell from './Shell';
import Html from './Html';
import { coverHtml } from './cards.mjs';
import { span } from './dates.mjs';

export default function IssueList({ issues }) {
  const { media } = usePluginData('univers42-editorial');
  return <Shell title="Issues" description="Every issue of the magazine, newest first.">
    <div className="front"><h1>Issues</h1><div className="front-t"><p>A new one every Monday, with one important story and three more.</p><p className="ways"><Link to="/stories/">The magazine</Link><Link to="/logbook/">The logbook</Link></p></div></div>
    <ol className="stack" reversed>{issues.map(i => <li key={i.n} data-tone={i.lead.tone}><Link to={`/issues/${i.n}/`}><Html as="span" className="cover" html={coverHtml(i.lead, media, {})} /><span className="stack-t"><small>Issue {i.n}, {span(i.from, i.to)}</small><b>{i.name}</b><span>{i.lead.title}, and {i.list.length - 1} more</span></span></Link></li>)}</ol>
  </Shell>;
}
