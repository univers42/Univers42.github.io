import React, { useState } from 'react';
import Link from '@docusaurus/Link';
import Shell from './Shell';
import Html from './Html';
import { nick } from './cards.mjs';
import { monthOf } from './dates.mjs';

export default function PeopleList({ people }) {
  const fields = [...new Set(people.flatMap(p => p.fields))].sort(), [f, setF] = useState(''), list = people.filter(p => !f || p.fields.includes(f));
  return <Shell title="People" description={`${people.length} people and the projects they work on.`}>
    <div className="front"><h1>People</h1><div className="front-t"><p>{people.length} people and what they work on, in the order they arrived. Nobody is ranked.</p><p className="ways"><a href="/#crew">See them on the wall</a><Link to="/guides/your-page/">Write your own page</Link></p></div></div>
    <form className="find" onSubmit={e => e.preventDefault()}><label>Works on<select value={f} onChange={e => setF(e.target.value)}><option value="">Everything</option>{fields.map(x => <option key={x}>{x}</option>)}</select></label><p role="status">{list.length === people.length ? `${people.length} people` : `${list.length} of ${people.length}`}</p></form>
    <ul className="faces">{list.map(p => <li key={p.login}><Link to={p.url}><img src={`https://avatars.githubusercontent.com/u/${+p.id}?s=320&v=4`} alt="" width="160" height="160" loading="lazy" decoding="async" /><Html as="b" html={nick(p.login)} /><span>{p.words || [p.fields.join(', '), p.since && `since ${monthOf(p.since)}`].filter(Boolean).join(', ')}</span></Link></li>)}</ul>
  </Shell>;
}
