import React from 'react';
import Link from '@docusaurus/Link';
import { BlogPostProvider } from '@docusaurus/plugin-content-blog/client';
import BlogPostPageMetadata from '@theme/BlogPostPage/Metadata';
import BlogPostPageStructuredData from '@theme/BlogPostPage/StructuredData';
import ContentVisibility from '@theme/ContentVisibility';
import MDXContent from '@theme/MDXContent';
import { usePluginData } from '@docusaurus/useGlobalData';
import Head from '@docusaurus/Head';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Shell from '@site/src/editorial/Shell';
import Html from '@site/src/editorial/Html';
import { cardHtml, coverHtml, logoHtml } from '@site/src/editorial/cards.mjs';
import { personUrl } from '@site/src/editorial/magazine.mjs';
import { iso } from '@site/src/editorial/dates.mjs';
import { storyOf, day } from '../story';

export default function BlogPostPage({ content: Content }) {
  const { metadata: m, frontMatter: f } = Content, s = storyOf(Content), { media, stories, about } = usePluginData('univers42-editorial');
  const image = useBaseUrl(s.cover && !s.cover.startsWith('art:') ? `/assets/stories/${s.cover}` : '/assets/share.jpg', { absolute: true });
  const mdx = m.source.endsWith('.mdx'), p = s.project && about[s.project.toLowerCase()], next = m.nextItem || m.prevItem;
  const topic = m.tags[0], more = stories.filter(x => topic && topic.permalink.replace(/\/$/, '').endsWith('/' + x.topic) && x.url.replace(/\/$/, '') !== m.permalink.replace(/\/$/, '')).slice(0, 3);
  const body = <MDXContent><Content /></MDXContent>;
  return <BlogPostProvider content={Content} isBlogPostPage>
    <Shell>
      <BlogPostPageMetadata /><BlogPostPageStructuredData />
      <Head><meta property="og:image" content={image} /><meta name="twitter:image" content={image} /></Head>
      <article className="read" data-tone={s.tone}>
        <header className="open"><Html as="span" className="cover" html={coverHtml(s, media, { lazy: false })} {...(s.clip && { 'data-clip': s.clip })} />
          <div className="open-t"><h1>{s.title}</h1><div>
            <p className="sum">{s.summary}</p>
            <p className="meta"><b>{s.label}</b> <time dateTime={m.date}>{day(m.date)}</time> · {s.minutes} min read</p>
            <p className="by">{m.authors.length > 0 && <>By {m.authors.map((a, i) => <React.Fragment key={a.key}>{i > 0 && ', '}<Link to={a.page?.permalink || a.url}>{a.name}</Link></React.Fragment>)}</>}{m.tags.map(t => <React.Fragment key={t.permalink}>{' '}in <Link to={t.permalink}>{t.label}</Link></React.Fragment>)}</p>
          </div></div></header>
        {p && <aside className="card-p" aria-label={`The project: ${p.name}`}>
          <Link className="c-name" to={p.url}><Html as="span" html={logoHtml(p.name, media, s.tone, 72)} /><b>{p.name}</b></Link>
          <p>{[p.language, p.license].filter(Boolean).join(' · ')}{p.created && <span className="dates">Started {day(p.created)}{p.release && <>, version {p.release.version} on {day(p.release.date)}</>}</span>}</p>
          {p.crew.length > 0 && <ul aria-label="Who worked on it">{p.crew.slice(0, 8).map(c => <li key={c.login}><Link to={personUrl(c.login)} title={c.login}><img src={`https://avatars.githubusercontent.com/u/${+c.id}?s=80&v=4`} alt={c.login} width="44" height="44" loading="lazy" /></Link></li>)}</ul>}
          <p className="c-go"><Link to={p.url}>About the project</Link><a href={p.github} target="_blank" rel="noopener">Code</a>{p.site && <a href={p.site} target="_blank" rel="noopener">Site</a>}</p>
        </aside>}
        {p?.release && p.release.date > iso(m.date) && <p className="since">{p.name} has moved on since this story: version {p.release.version} came out on {day(p.release.date)}.</p>}
        <ContentVisibility metadata={m} />
        <div id="__blog-post-container">{mdx ? <div className="body">{body}</div> : body}</div>
        <div className="body tail"><p className="go">
          {f.link && <a className="btn lime" href={f.link} target="_blank" rel="noopener">{f.linkText || 'See the project'}</a>}
          {p && <Link className="btn out" to={p.url}>About the project</Link>}
        </p></div>
      </article>
      {more.length > 0 && <section aria-labelledby="more-h"><h2 className="p-h" id="more-h">More in {topic.label}</h2><Html className={`grid n${more.length}`} html={more.map(x => cardHtml(x, media)).join('')} /></section>}
      {next && <Link className="then" to={next.permalink}><span>Next story</span><b>{next.title}</b></Link>}
    </Shell>
  </BlogPostProvider>;
}
