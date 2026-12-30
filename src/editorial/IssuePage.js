import React from 'react';
import Link from '@docusaurus/Link';
import { usePluginData } from '@docusaurus/useGlobalData';
import Shell from './Shell';
import Html from './Html';
import { coverPage, plainTitle } from './magazine.mjs';
import { span } from './dates.mjs';

export default function IssuePage({ issue: i }) {
  const { media } = usePluginData('univers42-editorial');
  return <Shell title={`Issue ${i.n}: ${plainTitle(i.title)}`} description={i.why || `The issue of ${span(i.from, i.to)}.`}>
    <Html as="section" className="mag" aria-labelledby="issue-h" html={coverPage({ issue: i, people: i.people, media, h: 'h1', now: false })} />
    <nav className="pages" aria-label="Other issues">
      {i.older && <Link className="btn paper" to={`/issues/${i.n - 1}/`}>Issue {i.n - 1}</Link>}
      <Link to="/issues/">All issues</Link>
      {i.newer && <Link className="btn paper" to={`/issues/${i.n + 1}/`}>Issue {i.n + 1}</Link>}
    </nav>
  </Shell>;
}
