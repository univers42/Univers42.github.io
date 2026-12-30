---
title: Things that move
description: Clips, terminal recordings, comparisons and live demos.
---

A reader believes what they can see. These blocks show the project itself, and all of them can be paused, work with the keyboard and stay still for people who asked for no motion. [See them in action](./markdown.mdx).

You need the site [on your computer](./how-it-works.md) to add them.

## A clip

Record the window of your project for 5 to 20 seconds. Then:

```sh
npm run clip -- recording.mov my-clip 0 12
```

The numbers are the second where it starts and its length. You need `ffmpeg`. The command removes the sound, so nothing important may be only heard. In the story, use it like a picture, or list the moments a reader can jump to in a block called `video`.

## A terminal

Write your commands in a file, one per line. A line that starts with `# ` becomes a note.

```sh
npm run terminal -- commands.txt my-session "What the session shows"
```

The commands really run, and the story plays back what came out. To run them somewhere clean, add a shell after two dashes, such as `-- docker run --rm -i debian bash`. Read the recording before you publish it: it must not show a password, a private path or a real name.

## Before and after

Two pictures of the same size, in a block called `compare`, with a slider between them.

## A live demo

This is the best thing a story can have: your project, running in the page. Make a folder `static/assets/demos/my-demo/` with a file `index.js`:

```js
export default async function mount(root, { base, still }) {
  // Build your demo inside root. Load your own files from base, such as base + 'my.wasm'.
  // still is true when the visitor asked for no motion.
  return () => { /* stop your timers here */ };
}
```

Demos up to 400 KB start by themselves when the reader reaches them. Larger ones wait for a button that says how large they are.
