import React from 'react';
import Link from '@docusaurus/Link';
import { usePluginData } from '@docusaurus/useGlobalData';
import { cardHtml } from './cards.mjs';
import { storyOf } from '../theme/story';
import Html from './Html';

export default function StoryGrid({ items, metadata, lead = true }) {
  const { media } = usePluginData('univers42-editorial'), stories = items.map(i => storyOf(i.content)), first = lead && stories.length !== 2;
  return <>
    <Html className="grid" html={stories.map((s, i) => cardHtml(s, media, { lead: first && !i, tag: 'h2', eager: !i })).join('\n')} />
    {(metadata?.previousPage || metadata?.nextPage) && <nav className="pages" aria-label="More stories">
      {metadata.previousPage && <Link className="btn paper" to={metadata.previousPage}>Newer stories</Link>}
      <span>Page {metadata.page} of {metadata.totalPages}</span>
      {metadata.nextPage && <Link className="btn paper" to={metadata.nextPage}>Older stories</Link>}
    </nav>}
  </>;
}
