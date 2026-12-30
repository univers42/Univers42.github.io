import React, { useEffect, useMemo, useState } from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { usePluginData } from '@docusaurus/useGlobalData';
import Shell from '../editorial/Shell';
import Html from '../editorial/Html';
import { renderStory } from '../editorial/render.mjs';
import { coverHtml, TONES } from '../editorial/cards.mjs';

const START = `Say in two or three sentences what the project is, and why somebody started it.

\`\`\`situation
You have | The moment somebody needs it.
You do | What they type or press.
You get | What they have afterwards.
\`\`\`

## What it does

Tell it the way you would to a friend. One example is worth more than ten adjectives.

> The one sentence you want people to remember.

## How it works

\`\`\`console
$ make
$ ./my-project
\`\`\`

## What we learned

What was hard? What would you do differently?
`;
const KEY = 'u42.draft', EMPTY = { title: '', description: '', project: '', topic: '', author: '', tone: 'violet', text: START };
const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'my-story';
const quote = s => JSON.stringify(s.replace(/\s+/g, ' ').trim());

export default function Write() {
  const { repo, genres } = useDocusaurusContext().siteConfig.customFields, { media, names } = usePluginData('univers42-editorial');
  const [d, set] = useState(EMPTY), [today, setToday] = useState('2026-01-01'), [ready, setReady] = useState(false), [said, say] = useState('');
  useEffect(() => {                                             // the draft stays in this browser until it is sent
    let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
    const p = new URLSearchParams(location.search).get('project'); set({ ...EMPTY, ...saved, ...(names.includes(p) && { project: p }) }); setToday(new Date().toISOString().slice(0, 10)); setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {} }, [d, ready]);
  const put = k => e => { say(''); set({ ...d, [k]: e.target.value }); };
  const project = names.find(n => n.toLowerCase() === d.project.trim().toLowerCase()), name = slug(d.title);
  const file = ['---', `title: ${quote(d.title || 'My story')}`, `description: ${quote(d.description || 'One sentence.')}`, project && `project: ${JSON.stringify(project)}`, `date: ${today}`, `tone: ${d.tone}`, d.topic && `tags: [${d.topic}]`, `authors: ${/^[\w-]+$/.test(d.author.trim()) ? d.author.trim() : 'univers42'}`, '---'].filter(Boolean).join('\n') + '\n\n' + d.text.trim() + '\n';
  const { html } = useMemo(() => renderStory(d.text, media), [d.text, media]);
  const base = `${repo}/new/main/stories?filename=${name}.md`, full = `${base}&value=${encodeURIComponent(file)}`, long = full.length > 7000;   // GitHub refuses very long addresses
  const missing = [!d.title.trim() && 'a title', !d.description.trim() && 'the sentence under it'].filter(Boolean);
  const copy = async done => { try { await navigator.clipboard.writeText(file); say(done); } catch { say('Your browser did not let us copy. Use Download instead.'); } };
  const send = e => { if (missing.length) { e.preventDefault(); say(`It still needs ${missing.join(' and ')}.`); document.getElementById(d.title.trim() ? 'w-desc' : 'w-title').focus(); } else if (long) copy('Copied. Paste it into the page that has just opened.'); };
  const download = () => { const a = document.createElement('a'), u = URL.createObjectURL(new Blob([file], { type: 'text/markdown' })); a.href = u; a.download = `${name}.md`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000); say(`Saved as ${name}.md`); };
  const label = project || genres.find(g => g.id === d.topic)?.label || 'U/42';
  return <Shell title="Write a story" description="Write about a project of Univers42, see the page as you type, and send it." className="write">
    <div className="front small"><h1>Write a story</h1><div className="front-t"><p>Write on one side, see the page on the other. Then send it to GitHub, where the team reads it before it goes online.</p><p className="ways"><Link to="/guides/">How it works</Link><Link to="/guides/markdown/">What you can write</Link></p></div></div>
    <div className="desk">
      <form className="pen" onSubmit={e => e.preventDefault()}>
        <label htmlFor="w-title">Title<input id="w-title" value={d.title} onChange={put('title')} maxLength={90} required /></label>
        <label htmlFor="w-desc">One sentence under it<textarea id="w-desc" rows={2} value={d.description} onChange={put('description')} maxLength={240} required /></label>
        <div className="two">
          <label>Project<input list="w-names" value={d.project} onChange={put('project')} autoComplete="off" aria-describedby="w-p" /><small id="w-p">{d.project && !project ? 'There is no project with this name.' : 'Leave empty if it is not about one project.'}</small></label>
          <label>Topic<select value={d.topic} onChange={put('topic')}><option value="">Choose one</option>{genres.filter(g => g.id !== 'unsorted').map(g => <option key={g.id} value={g.id}>{g.label}</option>)}</select></label>
        </div>
        <datalist id="w-names">{names.map(n => <option key={n} value={n} />)}</datalist>
        <div className="two">
          <label>Your GitHub username<input value={d.author} onChange={put('author')} autoComplete="off" spellCheck={false} aria-describedby="w-a" /><small id="w-a">Public. Leave empty to sign as Univers42.</small></label>
          <fieldset><legend>Colour</legend><div className="tones">{TONES.map(t => <label key={t} data-tone={t} title={t}><input type="radio" name="tone" value={t} checked={d.tone === t} onChange={put('tone')} /><span className="sr">{t}</span></label>)}</div></fieldset>
        </div>
        <label htmlFor="w-text">The story, in Markdown<textarea id="w-text" rows={22} value={d.text} onChange={put('text')} spellCheck /></label>
        <div className="go">
          <a className="btn lime" href={long ? base : full} target="_blank" rel="noopener" onClick={send}>{long ? 'Copy it and open GitHub' : 'Send it to GitHub'}</a>
          <button type="button" className="btn paper" onClick={download}>Download</button>
          <button type="button" className="btn paper" onClick={() => { if (confirm('Clear this draft?')) { set(EMPTY); say('Draft cleared.'); } }}>Clear</button>
        </div>
        <p role="status" className="said">{said}</p>
        <p className="fine">Your draft stays in this browser. Nothing is sent before you press the green button and confirm on GitHub.</p>
      </form>
      <section className="look read" data-tone={d.tone} aria-label="Preview">
        <div className="open"><Html as="span" className="cover" html={coverHtml({ label, project, tone: d.tone }, media)} />
          <div className="open-t"><h2 className="as-h1">{d.title || 'Your title'}</h2><p className="sum">{d.description || 'The sentence under it.'}</p></div></div>
        <Html className="body" html={html} />
      </section>
    </div>
  </Shell>;
}
