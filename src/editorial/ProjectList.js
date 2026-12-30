import React, { useEffect, useState } from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { usePluginData } from '@docusaurus/useGlobalData';
import Shell from './Shell';
import { breakable, logoHtml } from './cards.mjs';

const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export default function ProjectList({ rows }) {
  const { skills, old } = useDocusaurusContext().siteConfig.customFields, { media } = usePluginData('univers42-editorial'), [q, setQ] = useState(''), [g, setG] = useState(''), label = id => skills.find(x => x.id === id)?.label || '';
  useEffect(() => { const u = new URLSearchParams(location.search); setQ(u.get('q') || ''); const k = u.get('g'), now = label(k) ? k : Object.hasOwn(old, k || '') ? old[k] : ''; if (now) setG(now); }, []);
  const put = (nq, ng) => { setQ(nq); setG(ng); const u = new URLSearchParams(); if (nq) u.set('q', nq); if (ng) u.set('g', ng); history.replaceState(history.state, '', location.pathname + (u.size ? '?' + u : '')); };
  const words = plain(q).split(/\s+/).filter(Boolean);
  const list = rows.filter(r => (!g || r.skills.includes(g)) && words.every(w => plain(`${r.name} ${r.about} ${r.language} ${r.skills.map(label).join(' ')}`).includes(w)));
  list.sort((a, b) => b.story - a.story || b.readme - a.readme || a.empty - b.empty || a.name.localeCompare(b.name));
  return <Shell title="Projects" description={`${rows.length} projects by Univers42, each with its own page.`}>
    <div className="front"><h1>Projects</h1><div className="front-t"><p>{rows.length} projects, each with its own page. The first ones have a story to read.</p><p className="ways"><a href="/#wall">See them as a wall</a></p></div></div>
    <form className="find" role="search" onSubmit={e => e.preventDefault()}>
      <label>Search<input type="search" value={q} onChange={e => put(e.target.value, g)} placeholder="shell, vault, C…" /></label>
      <label>Category<select value={g} onChange={e => put(q, e.target.value)}><option value="">All categories</option>{skills.filter(x => rows.some(r => r.skills.includes(x.id))).map(x => <option key={x.id} value={x.id}>{x.label}</option>)}</select></label>
      <p role="status">{list.length === rows.length ? `${rows.length} projects` : `${list.length} of ${rows.length}`}</p>
    </form>
    {list.length ? <ul className="rows">{list.map(r => <li key={r.name}><Link to={r.url}><b><span dangerouslySetInnerHTML={{ __html: logoHtml(r.name, media, r.tone) }} /><span dangerouslySetInnerHTML={{ __html: breakable(r.name) }} /></b><span>{r.about}</span><i>{r.story ? 'Story' : r.empty ? 'No code yet' : r.language}</i></Link></li>)}</ul>
      : <p className="nothing">Nothing matches. <button type="button" className="btn paper" onClick={() => put('', '')}>Show everything</button></p>}
  </Shell>;
}
