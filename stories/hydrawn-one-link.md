---
title: "One link, two pencils"
description: "Hydrawn is a whiteboard you share with a link. The hard part is not drawing. It is what happens when two people move the same thing."
project: hydrawn
label: Hydrawn
date: 2026-12-30
cover: hydrawn-board.webp
alt: "A Hydrawn board with a hand-drawn diagram. You, one link and a friend are joined by arrows to the same board, next to a smiling face."
tone: lime
link: https://hydrawn-app.pages.dev
linkText: Open a board
authors: univers42
tags: [apps]
---
Open Hydrawn and you are already on a board. Pick a tool and drag. When you want company, press Share and send the link.

```situation
You have | An idea that is easier to draw than to say, and a friend in another city.
You do | Draw the first box, press Share, and send the link.
You get | Both of you on the same board, each with a pencil.
```

From then on, each of you sees the other's shapes move while they move them. What one person has selected, the other cannot touch.

![Six browsers side by side on the same board. A shape, a film and a note that one person adds appear in the other five.](hydrawn-crowd.mp4 "Six browsers on one board. The film on it is Big Buck Bunny, © Blender Foundation, CC BY 3.0. The red panda photo is in the public domain.")

## Write the boxes, then move them

A diagram with twelve boxes is quicker to type than to draw. Open the Mermaid window, write which box leads to which, and press Insert.

What arrives is not a picture. Every box is a shape you can move and recolour, and the arrows follow.

![A diagram written as text becomes shapes on the board. Two boxes change colour and two are moved, and the arrows follow.](hydrawn-diagram.mp4 "Text in, shapes out: the arrows stay attached when a box moves.")

## Two halves that do not mix

The part that draws is written in Rust and runs inside your browser. It knows shapes, ink and geometry, and it never talks to the network.

The part that saves never draws. On our public site it keeps the board in your own browser, and puts a locked copy online when you share. If you run Hydrawn yourself, a server does that work. The only thing that travels between the two halves is the drawing itself.

> The part that draws never talks to the network. The part that saves never draws.

Keeping them apart makes each one easier to test. The drawing half can be checked without a server, and the saving half without a screen.

## When two people disagree

Suppose you move a box while your friend, with a bad connection, moves the same one. Which position wins?

Hydrawn decides shape by shape and not board by board. The box with more edits wins. Your friend's other changes are kept, because they were about other shapes. The rule gives the same result whatever order the changes arrive in, so sending something twice does no harm.

```numbers
150+ | small tests of the rules both halves share
60+ | tests against a real database
1 | link to share
```

## What is still missing

There are no accounts, so treat a board as something you share and not as a safe. The project's README lists the known gaps, and it is a good place to find a first contribution.
