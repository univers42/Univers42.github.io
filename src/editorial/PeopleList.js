import React, { useState } from 'react';
import Link from '@docusaurus/Link';
import Shell from './Shell';
import Html from './Html';
import { nick } from './cards.mjs';
import { monthOf } from './dates.mjs';

export default function PeopleList({ people }) {
  const fields = [...new Set(people.flatMap(p => p.fields))].sort(), [f, setF] = useState(''), [q, setQ] = useState(''), [d, setD] = useState(''), t = q.trim().toLowerCase();
  const list = people.filter(p => (!f || p.fields.includes(f)) && (!d || p.did.includes(d)) && (!t || p.login.toLowerCase().includes(t)));
  return <Shell title="People" description={`${people.length} people and the projects they work on.`}>
    <div className="front"><h1>People</h1><div className="front-t"><p>{people.length} people and what they work on, in the order they arrived. Nobody is ranked.</p><p className="ways"><a href="/#crew">See them in one picture</a><Link to="/guides/your-page/">Write your own page</Link></p></div></div>
    <form className="find" role="search" onSubmit={e => e.preventDefault()}><label>Username<input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Yours, or a friend’s" autoCapitalize="off" spellCheck="false" /></label><label>Did<select value={d} onChange={e => setD(e.target.value)}><option value="">Anything</option><option value="b">Built</option><option value="r">Reviewed</option><option value="t">Reported</option></select></label><label>Works on<select value={f} onChange={e => setF(e.target.value)}><option value="">Everything</option>{fields.map(x => <option key={x}>{x}</option>)}</select></label><p role="status">{list.length === people.length ? `${people.length} people` : `${list.length} of ${people.length}`}</p></form>
    {!list.length && <p className="none">Nobody matches that. Anyone who reports, reviews or builds something appears here by themselves: <a href="/#crew">see how</a>.</p>}
    <ul className="faces">{list.map(p => <li key={p.login}><Link to={p.url}><img src={`https://avatars.githubusercontent.com/u/${+p.id}?s=320&v=4`} alt="" width="160" height="160" loading="lazy" decoding="async" /><Html as="b" html={nick(p.login)} /><span>{p.words || [p.fields.join(', '), p.since && `since ${monthOf(p.since)}`].filter(Boolean).join(', ')}</span></Link></li>)}</ul>
  </Shell>;
}
