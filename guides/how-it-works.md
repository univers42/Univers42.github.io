---
title: How the site works
description: The two engines, the folders and the commands.
---

The site has two halves. The front page is a film with a wall of projects, written by hand in one file. Everything else is the editorial you are reading, made with Docusaurus.

## Two engines, one look

| What | Drawn by | Why |
| --- | --- | --- |
| Stories in `.md`, READMEs, the preview of the Write page | [Univers42/markdown-engine](/projects/markdown-engine/) | It accepts the Markdown people already write for GitHub |
| Guides, stories in `.mdx` | Docusaurus | It can mix text and React components |

Docusaurus also takes care of the addresses, the topics, the writers, the RSS feed, and the check that no link is broken.

## The folders

| Path | What it is |
| --- | --- |
| `stories/` | One file per story |
| `guides/` | One file per guide |
| `front/index.html` | The front page |
| `static/assets/` | Pictures, clips, terminal recordings, demos, logos, and the lists read from GitHub |
| `data/skills.json` | Which project is of which kind, for the wheel and the filters |
| `data/pages-settings.json` | Sentences for a few projects, and READMEs to hide |
| `data/readmes.json` | The last READMEs read from GitHub |
| `src/editorial/` | How stories and projects look, and the blocks a story can use |
| `src/theme/` | The Docusaurus pages we replaced |
| `plugins/` | The project pages, and the stories of the front page |

## See it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```sh
git clone https://github.com/Univers42/Univers42.github.io.git
cd Univers42.github.io
npm ci
npm start
```

The site opens at `http://localhost:3000`, and changes while you write.

## Use a newer Markdown engine

The version is written in `package.json`, as the address of one exact commit. Change the commit, run `npm install`, then `npm test`.
