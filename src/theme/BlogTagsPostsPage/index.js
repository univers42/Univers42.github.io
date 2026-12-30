import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Shell from '@site/src/editorial/Shell';
import StoryGrid from '@site/src/editorial/StoryGrid';

export default function BlogTagsPostsPage({ tag, items, listMetadata }) {
  const { old } = useDocusaurusContext().siteConfig.customFields, genre = tag.permalink.replace(/\/$/, '').split('/').pop();
  return <Shell title={`Stories: ${tag.label}`} description={tag.description}>
    <div className="front small"><h1>{tag.label}</h1><div className="front-t"><p>{tag.description}</p><p className="ways"><Link to={tag.allTagsPath}>All topics</Link><Link to={`/projects/?g=${old[genre] || genre}`}>Projects of this kind</Link></p></div></div>
    <StoryGrid items={items} metadata={listMetadata} />
  </Shell>;
}
