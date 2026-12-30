// Starts a story with everything in place:  npm run story -- polish my-title-in-short
import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { genreOf } from '../src/editorial/genres.mjs';

const [wanted = '', slug = ''] = process.argv.slice(2), at = p => new URL('../' + p, import.meta.url), stop = m => { console.error(m); process.exit(1); };
if (!wanted || !/^[a-z0-9-]+$/.test(slug)) stop('Use it like this: npm run story -- polish my-title-in-short\nFirst the name of the repository, then the address of the story: small letters, digits and dashes.');
const { projects } = JSON.parse(await readFile(at('static/assets/projects.json'), 'utf8')), { categories = {} } = JSON.parse(await readFile(at('data/pages-settings.json'), 'utf8')), p = projects.find(x => x.name.toLowerCase() === wanted.toLowerCase());
if (!p) stop(`There is no public repository called ${wanted}.`);
const file = at(`stories/${slug}.md`); if (existsSync(file)) stop(`stories/${slug}.md already exists.`);
const g = genreOf(p.topics, Object.entries(categories).find(([k]) => k.toLowerCase() === p.name.toLowerCase())?.[1]);
await writeFile(file, `---
title: "The idea, as a sentence"
description: ${JSON.stringify(p.description || 'One sentence about it.')}
project: ${JSON.stringify(p.name)}
label: ${JSON.stringify(p.name)}
date: ${new Date().toISOString().slice(0, 10)}
tone: ${g.tone}
link: https://github.com/Univers42/${p.name}
linkText: Get the source
authors: univers42
tags: [${g.id === 'unsorted' ? 'tools' : g.id}]
draft: true
---
Start with the problem. What was annoying, slow or impossible before this project?

\`\`\`situation
You have | The moment somebody needs it.
You do | What they type or press.
You get | What they have afterwards.
\`\`\`

## Use it

1. What you need first.
2. The first command, and what you see.

\`\`\`sh
git clone https://github.com/Univers42/${p.name}.git
\`\`\`

## How it works

The part you would explain to a friend with a pencil.

## What it does not do yet
`);
console.log(`Made stories/${slug}.md in "${g.label}". Run npm start and open http://localhost:3000/stories/${slug}/\nRemove the line "draft: true" when it is ready.`);
