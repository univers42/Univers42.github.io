import React from 'react';
import Link from '@docusaurus/Link';
import Shell from '@site/src/editorial/Shell';
import StoryGrid from '@site/src/editorial/StoryGrid';

export default function BlogAuthorsPostsPage({ author, items, listMetadata }) {
  return <Shell title={`Stories by ${author.name}`} description={`Everything ${author.name} has written here.`}>
    <div className="front small"><h1>{author.name}</h1><div className="front-t"><p>{author.count === 1 ? 'One story' : `${author.count} stories`} signed {author.name}.</p><p className="ways"><Link href={author.url}>On GitHub</Link><Link to="/stories/">All stories</Link></p></div></div>
    <StoryGrid items={items} metadata={listMetadata} />
  </Shell>;
}
