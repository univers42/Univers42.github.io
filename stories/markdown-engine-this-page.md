---
title: "This page used to be a tree"
description: "Our Markdown engine turned the words you are reading into a page. Type your own, see the tree in the middle, and try to break in."
project: markdown-engine
label: Markdown engine
date: 2026-12-30
cover: markdown-engine-bread.webp
alt: "On the left, a recipe typed with stars and dashes. On the right, the same recipe with a large title, bold words and a list."
clip: markdown-engine-typing.mp4
tone: lime
link: https://github.com/Univers42/markdown-engine
linkText: Get the source
authors: univers42
tags: [web]
---
This article is a plain text file. There is no button for bold in it and no menu for titles. A star on each side of a word makes it lean. A number sign makes a title. That way of writing is called Markdown, and you may know it from chat apps and from GitHub.

Something has to read those stars and draw the page. On this site, that something is ours.

Type in the first box. The second is the page. The third is what the engine sees in between.

```demo
markdown-engine | Type here and watch the tree grow | Point at a branch and its part of the page lights up. Then load the hostile text.
```

## Why there is a tree

You could go through the text and swap every star for a tag. Many small tools do. It works until somebody puts a bold word in a link, in a table, in a list.

The engine reads the text once and builds a tree. The recipe has a title, and the title holds some words and one word in italics. After that, nobody looks at the stars again. Whoever wants to show the page walks through the tree.

> After that, nobody looks at the stars again.

That is why one text can come out in three ways: as HTML for a web page, as React elements for an app, and as coloured characters for a terminal.

```terminal
markdown-engine-three-ways
```

```situation
You have | A small command-line tool, and a help page written in Markdown that looks like noise in a terminal.
You do | Read the file with `parse` and hand the tree to `renderTerminal`.
You get | Titles, tables with borders and ticked boxes, straight in the terminal.
```

## Text from strangers

This site also shows the README of every project, and a README is text that somebody else wrote. Markdown allows raw HTML in the middle of the text, and HTML can carry a script. Showing a page must never mean running it.

So the engine has a mode for untrusted text. It does not look for bad things, because there is always one more. It has a short list of harmless tags and a list of what each may carry. Everything else is left out. Load the hostile text in the demo: the title and the greeting arrive, and the scripts do not.

The tests attack it with 118 texts of that kind: addresses with a hidden line break inside, tags in tags, pictures that call a function when they fail to load. We ran them all while writing this, with the rest of the suite.

```numbers
518 | tests, all passing in our run
118 | hostile texts among them
200 KB | the longest untrusted text it accepts
```

## A bad text must not be a slow text

There is a quieter attack. Some readers of text go back to the beginning each time they are unsure. Give them 10,000 opening brackets and no closing one, and they go back 10,000 times. The page freezes.

Here the tests build texts like that on purpose, make them longer, and check that the work grows at the same pace as the text and no faster. In the demo, "100 copies of it" gives you a feeling for this. The time is on the last line.

## Use it yourself

We used Node.js 22. The engine is published as TypeScript source and not as a finished package, so your own build tool has to compile it. Here is a complete first run with esbuild, which comes with the project.

1. Get it.

```sh
git clone https://github.com/Univers42/markdown-engine && cd markdown-engine
npm install
```

2. Save this as `try.ts`.

```ts
import { readFileSync } from "node:fs";
import { parse, renderHtml } from "./index";
import { renderTerminal } from "./terminal";

const tree = parse(readFileSync("README.md", "utf8"));
console.log(process.argv[2] === "html" ? renderHtml(tree) : renderTerminal(tree));
```

3. Compile it and run it.

```sh
npx esbuild try.ts --bundle --platform=node --outfile=try.js
node try.js
node try.js html
```

For text you did not write, call `parse(text, { htmlSubset: true })`. This site does, for this very paragraph.

To play without writing code, `npm run dev` opens a small playground on port 3000.

![Somebody types a recipe with stars and dashes on the left. A title, a bold word and a list appear on the right.](markdown-engine-typing.mp4 "The project's playground. The editor adds the dash of the next line by itself.")

## Two engines in one house

If you type a table in that playground, it stays a row of bars. This surprised us too. The repository holds two parsers. The complete one reads tables, notes and footnotes, and it is the one behind the demo above and behind this site. The playground still runs the smaller one, which has a different talent: when you change one line of a long document, it reads only the lines around it again.

For now the two live side by side. There is no package on npm either, so you take the engine from GitHub.
