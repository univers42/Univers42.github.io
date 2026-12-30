import React, { useState } from 'react';
import Link from '@docusaurus/Link';
import { usePluginData } from '@docusaurus/useGlobalData';
import Shell from './Shell';
import Html from './Html';
import { logHtml } from './magazine.mjs';
import { monthOf } from './dates.mjs';

const KINDS = { Story: 'Stories', Release: 'Releases', Project: 'New projects', People: 'People', Event: 'Events' };
export default function Logbook({ log }) {
  const { media } = usePluginData('univers42-editorial'), [kind, setKind] = useState(''), list = log.filter(e => !kind || e.kind === kind);
  const months = [...list.reduce((m, e) => { const k = e.date.slice(0, 7); return m.set(k, [...(m.get(k) || []), e]); }, new Map())];
  return <Shell title="Logbook" description="What happened in Univers42, day by day.">
    <div className="front"><h1>Logbook</h1><div className="front-t"><p>What happened, day by day. It is read from GitHub every morning, so nobody has to write it down.</p><p className="ways"><Link to="/stories/">The magazine</Link><Link to="/issues/">All issues</Link></p></div></div>
    <div className="kinds" role="group" aria-label="Show">{['', ...Object.keys(KINDS).filter(k => log.some(e => e.kind === k))].map(k => <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>{KINDS[k] || 'Everything'}</button>)}<p role="status">{list.length} {list.length === 1 ? 'entry' : 'entries'}</p></div>
    {months.map(([k, items]) => <section className="month" key={k} aria-labelledby={`m${k}`}><h2 id={`m${k}`}>{monthOf(k + '-01').replace(/ .*/, '')} <span>{k.slice(0, 4)}</span></h2><Html html={logHtml(items, media)} /></section>)}
  </Shell>;
}
