---
title: "Two computers shake the same hand"
description: "draw-engine makes boxes that look drawn by hand. The wobble is on purpose, and everybody who opens the drawing sees exactly the same one."
project: draw-engine
label: draw-engine
date: 2026-12-30
cover: draw-engine-houses.webp
alt: "The same house drawn twice, side by side, with shaky lines and hatched walls. Every crooked line on the left is crooked in the same way on the right."
clip: draw-engine-shapes.mp4
tone: lilac
link: https://github.com/Univers42/draw-engine
linkText: Get the source
authors: univers42
tags: [graphics]
---
A perfect rectangle says that the plan is finished. A slightly crooked one says that you may still argue with it. That is why so many drawing boards make their lines tremble.

The trembling has a problem. If your computer chooses it by chance, my computer will choose differently. We open the same drawing and see two. Worse, the lines would jump each time the picture is painted again.

draw-engine solves this with one small number. Every shape carries a **seed**, and all the wobble grows from it. Same seed, same shake, on any computer.

```demo
shaky-line | Draw a box, and watch it arrive at a friend's | Drag on the left board. Only the short message under the boards travels. Then send it without its seed.
```

```situation
You have | A web app where several people must sketch on the same page.
You do | Give the engine a canvas, and send its shapes to the others as text.
You get | The same crooked lines on every screen, from a few numbers per shape.
```

## What the seed holds together

Here is one house, described once and painted twice. In the second picture we changed nothing except the seeds. Move the handle and look at the corners, the roof and the hatching.

```compare
draw-engine-seed.webp | A child's drawing of a house, a tree and a sun, in shaky lines with hatched colours. | These seeds
draw-engine-noseed.webp | The same house in the same place, but every line trembles differently. | Other seeds
```

The hand behind the lines is not ours. It is a well-known open-source library called rough.js, by the GitHub user pshihn. The project rewrote it in Rust, line for line, and kept its licence next to the code. To be sure that nothing was lost, the tests compare the new version with drawings recorded from the original, number by number. We ran them, and all 13 tests passed.

## How shaky, and how full

Two settings do most of the work. One says how much the hand trembles, from a ruler to a bus on a bad road. The other says how a shape is filled.

![Twelve shapes in three rows. The top row is neat, the middle row trembles a little, the bottom row is loose and overshoots its corners. The columns show diagonal lines, crossed lines, a zigzag and flat colour.](draw-engine-fills.webp "Three amounts of shake and four ways to fill. All twelve shapes use the same seed.")

## It guesses what you meant

Drawing a good circle with a mouse is hard. With the `autoshape` tool you draw a bad one and let go. The engine replaces it with a circle, a box, a diamond, a line or an arrow.

It does not compare your stroke with stored pictures. It measures it. For a box, nearly all the turning happens at four corners. For an ellipse, the turning is spread all the way round. If the stroke looks like nothing it knows, it stays exactly as you drew it.

```video
draw-engine-shapes.mp4 | A loose stroke becomes a hatched box, a second one an ellipse and a third one a diamond. Two arrows connect them. Then the ellipse is dragged up and down, and both arrows follow it.
0:00 | A careless box
0:02 | A careless circle
0:04 | A careless diamond
0:05 | Two arrows
0:07 | The arrows hold on
```

The arrows in the clip are attached. Each one remembers the shapes at its two ends, so when you move the circle, the arrows find their own way back to it.

## Put it on your page

This is an engine, not an app. It has no buttons and no menus. It gives you a canvas that understands a pointer and a keyboard, and the rest is yours.

You need Rust with its WebAssembly target, and `wasm-bindgen` 0.2.128, which connects the result to JavaScript. The first build took us almost nine minutes.

```sh
git clone https://github.com/Univers42/draw-engine && cd draw-engine
cargo build --release --target wasm32-unknown-unknown
for part in draw_engine draw_trace; do
  wasm-bindgen --target web --out-dir pkg \
    target/wasm32-unknown-unknown/release/$part.wasm
done
```

If you have Docker, the project wraps the same work in `make wasm`.

Then give it a canvas. These lines are the heart of the program behind our clip. We only added the colours, the changes of tool and the pointer:

```ts
import { bindCanvas } from "./draw-engine/src/host/bindCanvas";
import { loadDrawEngine } from "./draw-engine/src/engine";

await loadDrawEngine();
const { engine } = bindCanvas({
  canvas: document.querySelector("canvas")!,
  container: document.getElementById("board")!,
  callbacks: { onSceneChange: (json) => save(json) },
});
engine.setTool("autoshape");
```

`save` is your own function. It receives the drawing as text every time something changes. Bundle the page with any tool that reads TypeScript, and put `draw_engine_bg.wasm` beside the result.

## Before you choose it

The package is not on npm, so you build it yourself. It is also big: the main file weighs 4.4 MB before your server compresses it. That is why the demo above uses only the part that shakes, which weighs 64 kB.

The README does something rare. It refuses to say that the engine is fast. It lists a few build times, and then warns that painting may be slower than ordinary JavaScript until somebody measures it.
