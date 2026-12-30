---
title: "The same tangle, untied the same way every time"
description: "graph_render draws networks of points and links. Give it the same network twice, on any computer, and it gives back the same picture."
project: graph_render
label: Graph Render
date: 2026-12-30
cover: graph-clusters.webp
alt: "Hundreds of small points joined by thin lines have pulled themselves into separate glowing clusters on a dark background."
clip: graph-tour.mp4
tone: violet
link: https://github.com/Univers42/graph_render
linkText: Get the source
authors: univers42
tags: [graphics]
---
Take 50 friends and draw a line between those who know each other. On paper you get a ball of wool. The information is all there, and nobody can read it.

Programs that untie such a ball have existed for a long time. Many of them treat it as a physical thing: the points push each other away, the lines pull like springs, and you wait until everything settles. It works, but it often starts from a random position. Draw the same friends tomorrow and the picture has turned round, or a group has moved to the other side. You cannot say "look at the top left corner" to anybody.

graph_render keeps the springs and removes the luck.

```demo
graph-layouts | Pull our own projects into shape | Choose a drawing, drag a dot, or light up one subject or language to see what belongs to it.
```

The points in this demo are our public repositories, their subjects and the languages they are written in. Choose Rings, go to Spiral and come back: every dot returns to its place. The engine is the project's own, written in Rust and compiled for the browser.

```situation
You have | A list of who depends on whom, and a meeting where everybody must look at the same picture.
You do | Load it as a small file and pick a drawing.
You get | An image with a fingerprint, so you can check that the others see the same one.
```

## A fingerprint in the corner

The project comes with a studio, a page where you load a network and try things on it. At the bottom of the window there is a short code. It is computed from the position of every point, so if a single point moves, the code changes.

In this recording we start with 400 points and the code `cbef6cc6`. We turn them into a spiral, a wall of tiles, a ring and a sphere. Then we go back to the first drawing. Watch the code.

```video
graph-tour.mp4 | The studio shows a coloured network. It becomes a spiral, a mosaic of tiles, a ring and a sphere, and then the first network again, with the same code at the bottom.
0:00 | A network, untied. Code cbef6cc6
0:01 | A spiral
0:04 | Tiles, one for each point
0:06 | A ring
0:08 | A sphere
0:10 | The first drawing. Code cbef6cc6
```

The list in the studio has 51 drawings. Some are for trees, some for groups, some for three dimensions.

## Start the studio

You need Git, Rust 1.98 or newer with its WebAssembly target, and Node.js 22. This is the path we followed.

```sh
git clone https://github.com/Univers42/graph_render && cd graph_render
rustup target add wasm32-unknown-unknown
cargo build --release --target wasm32-unknown-unknown -p graph-wasm

mkdir -p app/public
cp target/wasm32-unknown-unknown/release/graph_wasm.wasm app/public/
cp -R fixtures app/public/

cd app
npm ci --ignore-scripts
npx vite build
npx vite preview --port 5174
```

Open `http://localhost:5174`. With Docker, the project's own script `scripts/studio.sh` is meant to do all of this in one step.

## Give it your own network

A network is a text file with two lists: the points, and the links between them. This is a complete one.

```json
{
  "nodes": [
    { "id": "a", "label": "Ana", "group": "Music" },
    { "id": "b", "label": "Leo", "group": "Football" }
  ],
  "edges": [
    { "id": "1", "source": "a", "target": "b" }
  ]
}
```

In the studio, open **Source** and choose a file. We gave it our own list, 204 points and 295 links, and the drawing took 7 thousandths of a second.

![The studio with our projects. Points in many colours are joined to a few large ones, and a panel on the right lists the drawings.](graph-own-file.webp "Every project we publish, linked to its languages and its subject.")

## Ask it a question

A drawing shows you that something is important. The studio can also say how much. It has eight kinds of analysis, and these two are the ones we used most.

```gallery
graph-bridges.webp | The same network, where most points are dim and a few shine brightly. | Bridges. The brightest point is on the most shortest paths. For us that is the C language.
graph-groups.webp | The same network coloured in many separate groups. | Groups, found without being told: 26 of them, in ten colours, so some colours come back. The program looks for points that are linked more to each other than to the rest.
```

## How to remove the luck

There is no trick in the springs. The difficulty is in the numbers.

Computers disagree about the last digits of things like a sine or a logarithm, because each system brings its own recipe. Usually nobody notices. In a drawing with springs, an error in the last digit pushes a point, which pushes the next one, and after a few hundred rounds the picture is different.

So the engine carries its own recipes for these functions, and it starts every drawing from a known position. Then it checks itself. A test program runs every drawing four times, twice as an ordinary program and twice as WebAssembly, and compares the results bit by bit.

```terminal
graph-same-twice
```

All 51 agree. We ran this on one type of processor. The project says that its automatic tests also compare two different types.

## What to know before you use it

Speed depends on where it runs. The project's own benchmark looks for the largest network that still moves smoothly while the springs work: 10,000 points as an ordinary program and 4,000 as WebAssembly, against 2,000 for the previous version written in TypeScript. It also marks the first figure as unstable, and it lists the races that it lost.

The README mixes two ages of the project, so parts of its text describe the older engine. And one of the drawings, `dot`, copies only a part of the famous program it is named after.
