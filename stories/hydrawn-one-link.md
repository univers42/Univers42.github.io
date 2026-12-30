---
title: One link, two pencils
summary: Hydrawn is a whiteboard you share with a link. The hard part is not drawing. It is what happens when two people move the same thing.
project: hydrawn
label: Hydrawn
date: 2026-12-30
cover: hydrawn-board.webp
alt: A Hydrawn board with a hand-drawn diagram. You, one link and a friend are joined by arrows to the same board, next to a smiling face.
tone: lime
link: https://hydrawn-app.pages.dev
linkText: Open a board
---
Open Hydrawn and you are already on a board. Pick a tool and drag. When you want company, press Share and send the link.

From then on, each of you sees the other's shapes move while they move them. What one person has selected, the other cannot touch.

## Two halves that do not mix

The part that draws is written in Rust and runs inside your browser. It knows shapes, ink and geometry, and it never talks to the network.

The part that saves runs on a server, and it never draws. The only thing that travels between them is the drawing itself.

> The part that draws never talks to the network. The part that saves never draws.

Keeping them apart makes each one easier to test. The drawing half can be checked without a server, and the saving half without a screen.

## When two people disagree

Suppose you move a box while your friend, with a bad connection, moves the same one. Which position wins?

Hydrawn decides shape by shape and not board by board. The box with more edits wins. Your friend's other changes are kept, because they were about other shapes. The rule gives the same result whatever order the changes arrive in, so sending something twice does no harm.

```numbers
66 | small tests of the rules
25 | tests against a real database
1 | link to share
```

## What is still missing

There are no accounts yet, so treat a board as something you share and not as a safe. The project's README lists the known gaps, and it is a good place to find a first contribution.
