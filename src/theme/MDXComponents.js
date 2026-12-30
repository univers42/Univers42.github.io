// Pieces a story or a guide written in .mdx can use without importing anything.
import React from 'react';
import Original from '@theme-original/MDXComponents';
import { usePluginData } from '@docusaurus/useGlobalData';
import { numbersHtml, pictureHtml, renderStory } from '../editorial/render.mjs';
import Html from '../editorial/Html';

const useMedia = () => usePluginData('univers42-editorial').media, usePictures = () => useMedia().pictures;
function StoryBody({ html, toc = '[]' }) {
  const parts = JSON.parse(toc);
  return <>{parts.length > 3 && <nav className="toc" aria-label="In this story"><ul>{parts.map(t => <li key={t.id}><a href={`#${t.id}`}>{t.text}</a></li>)}</ul></nav>}<Html className="body" html={html} /></>;
}
const Pull = ({ children }) => <p className="pull">{children}</p>;
const Numbers = ({ rows }) => <Html html={numbersHtml(rows)} style={{ display: 'contents' }} />;
function Picture({ name, alt, caption }) {
  const pictures = usePictures(), p = pictures[name];
  if (!p || !alt) throw new Error(p ? `The picture "${name}" needs an alt` : `The picture "${name}" is not in static/assets/stories/`);
  return <figure style={{ '--w': `${Math.round(p.w * .66)}px` }}><Html as="div" html={pictureHtml(name, alt, pictures)} />{caption && <figcaption>{caption}</figcaption>}</figure>;
}
function Engine({ children, terminals }) {                                  // shows a piece of Markdown, and what our engine makes of it
  const source = String(children).trim(), { html } = renderStory(source, { ...useMedia(), terminals });
  return <div className="try"><pre tabIndex={0} aria-label="What you write"><code>{source}</code></pre><Html className="body" role="group" aria-label="What it becomes" html={html} /></div>;
}
export default { ...Original, StoryBody, Pull, Numbers, Picture, Engine };
