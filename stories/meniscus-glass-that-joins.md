---
title: "Two drops touch, and there is one"
description: "Meniscus puts liquid glass in a web page. Its buttons are not separate pieces of glass. They are one surface that joins and splits like water."
project: meniscus
label: Meniscus
date: 2026-12-30
cover: meniscus-lake.webp
alt: "Three pieces of clear glass have joined into one shape over a painted lake. The mountains behind them are bent along the rim."
clip: meniscus-search.mp4
tone: violet
link: https://github.com/Univers42/meniscus
linkText: Get the source
authors: univers42
tags: [web]
---
Put two drops of water on a table and push one towards the other. For a moment nothing happens. Then they are one drop, and you cannot say where the first one ended.

Most glass on the web does not do that. Each button is its own small pane with a blur behind it. Push two together and you get two panes that overlap.

Meniscus starts from the drop. It is a set of React components (buttons, switches, menus, a search field) that all draw on the same sheet of glass. You can pull the real thing apart here.

```demo
meniscus | Drag the glass over the lake | Move each piece with a finger, a mouse or the arrow keys. Raise the reach and the pieces join from further away.
```

```situation
You have | A music player in React, with three buttons that float over the cover of the album.
You do | Put them inside one `GlassContainer` and set the spacing between them.
You get | One piece of glass with three buttons in it, which splits when you move the buttons apart.
```

## One surface, many shapes

For any point on the screen, Meniscus asks a single question: how far is this point from the nearest edge of glass? With one button the answer is a simple distance. With two, it takes the smaller of the two distances, but it rounds off the place where they meet. That rounding is the neck you see between two pieces.

> Buttons do not touch each other. They are asked about together.

The same answer gives everything else. Where the distance is zero, there is a rim, so light catches it. Just inside the rim, the glass is thick and curved, so the picture behind it bends. In the middle it is flat, so you can read through it.

![A search field grows into a list while somebody types. A round button grows into a menu. Three round buttons separate and join again.](meniscus-search.mp4 "The project's own playground, recorded frame by frame.")

Movement follows the same idea. A shape has a name. If the button called "menu" disappears and a panel called "menu" appears, Meniscus treats them as the same glass and lets it grow from one into the other. Springs do the moving, so nothing stops dead.

## Put it in your page

You need Node.js and a React project, version 18 or later. The package is not on npm yet, so build it once and install the file.

1. Get the source and make the package.

```sh
git clone https://github.com/Univers42/meniscus && cd meniscus
npm install
npm run build
npm pack
```

2. In your own project, install the file you just made.

```sh
npm install ../meniscus/univers42-meniscus-0.1.0.tgz
```

3. Put some buttons in a container. Everything inside one container is one sheet of glass.

```tsx
import { GlassContainer, Button } from "@univers42/meniscus";
import "@univers42/meniscus/styles.css";

export const Player = () => (
  <GlassContainer spacing={24}>
    <Button>Back</Button>
    <Button prominence="primary">Play</Button>
    <Button>Next</Button>
  </GlassContainer>
);
```

To look around first, run `npm run demo` in the Meniscus folder and open the address it prints. The playground is on the first page and every component is on `/gallery.html`.

## Controls that forgive you

There are 14 components, and each one works with the keyboard. Our favourite is the slider that confirms something. Drag it past 70 percent and it commits. Let go earlier and it springs back, at the speed your hand gave it. With the keyboard you press Enter twice, so one slip cannot confirm anything.

```video
meniscus-controls.mp4 | A glass selector is dragged across three labels. A slider is released too early and springs back, then goes all the way and turns green. A list opens out of its own button.
0:00 | The selector follows the hand
0:02 | Too short, so it springs back
0:04 | Past the line, so it confirms
0:05 | A button becomes its own list
```

If your system asks for less movement, less transparency or more contrast, the glass obeys: the springs go, or the panes turn solid. And once the last spring has settled, the drawing loop stops until something moves.

## The lens that was not bending

While preparing this page we laid a grid behind the glass, and something was wrong. The rim was not bending anything. The whole picture behind the glass had slid by 24 pixels instead.

```compare
meniscus-flat.webp | The published code over a grid. Every line behind the glass is shifted by the same amount, and all of them stay straight up to the rim. | As published
meniscus-bent.webp | The repaired copy over the same grid. The lines stay in place in the middle and curve at the rim. | One line changed
```

The bend is described by a small picture, computed for each shape. The browser was told to draw it at 100 percent of a box that measured zero by zero. It drew nothing, and "nothing" happens to mean "move everything". We saw it in Chrome 153 and 159. The project has a test for the lens, but the test only asks whether the glass changes the picture behind it. It did.

Giving that box a real size repairs it. The demo and the clips on this page run on a copy with that one line changed. The published code does not have the change yet.

## What it does not do

The bending only works in Chrome, Edge and their relatives. Safari and Firefox get frosted glass: the same shapes, the same springs, blur in place of the lens. The switch in the demo shows you that version.

The glass cannot see how bright the picture behind it is, so you tell it, with a setting called `backdropLuminance`. Get it wrong and your labels are hard to read. A few parts are adapted from three other open-source projects, and the file `NOTICE.md` says which lines came from whom.
