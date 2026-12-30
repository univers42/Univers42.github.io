import React from 'react';
import Link from '@docusaurus/Link';
import Shell from '@site/src/editorial/Shell';
import StoryGrid from '@site/src/editorial/StoryGrid';

export default function BlogTagsPostsPage({ tag, items, listMetadata }) {
  const genre = tag.permalink.replace(/\/$/, '').split('/').pop();
  return <Shell title={`Stories: ${tag.label}`} description={tag.description}>
    <div className="front small"><h1>{tag.label}</h1><div className="front-t"><p>{tag.description}</p><p className="ways"><Link to={tag.allTagsPath}>All topics</Link><Link to={`/projects/?g=${genre}`}>Projects in this topic</Link></p></div></div>
    <StoryGrid items={items} metadata={listMetadata} />
  </Shell>;
}
