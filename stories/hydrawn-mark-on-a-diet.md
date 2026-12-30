---
title: "A hydra that has to fit in sixteen pixels"
description: "Hydrawn's mascot has three heads, a tail and a belly. In a browser tab it gets 16 pixels. So it was drawn twice, from one file."
project: hydrawn-site
label: Hydrawn, the mark
date: 2026-12-30
cover: hydrawn-mark-two.webp
alt: "Two white cards. On the left a violet hydra with three heads, each ending in a black pen nib. On the right the same animal made of a few large square pixels."
clip: hydrawn-mark-draws.mp4
tone: violet
link: https://hydrawn.pages.dev/brand/
linkText: See the mark at every size
authors: univers42
tags: [web]
---

Look at the top of your browser. Every open page has a tiny picture beside its name, and that picture is often 16 pixels wide. It has 256 small squares in which to be recognised.

Now try to put a hydra in there. The mascot of Hydrawn, our shared whiteboard, has three necks, three faces, six horns, two arms, two feet, a tail and a pale belly. Each head ends in the nib of a fountain pen, and the animal stands on the line it has just drawn. At the size of a hand it is charming. At the size of a tab it is a stain.

Shrinking a drawing does not make a small drawing. Somebody has to decide what to give up. Try it yourself: the picture on the left stays whole, the one on the right is yours.

```demo
hydrawn-mark | Put the hydra on a diet | Choose a size, then take parts away. Judge by the tiny pictures under the big ones.
```

The seven buttons are the seven differences between the two drawings that the site really uses. Press them all and you have its small version, line for line.

## Less of everything, except the faces

Four of the seven steps remove something. The other three make something bigger, and those are easier to forget. A neck that is 5 units thick in the full drawing covers little more than one pixel in a tab, and turns pale. The small version makes it 7.5, so it stays violet. The skulls and the eyes grow too, because three round eyes are what says "animal".

The rule is written on the site: the full drawing from 48 pixels up, the small one from 32 down.

![Eight hydras in a row, from 320 pixels wide to 16. The five largest have arms, a belly and a line under the feet. The three smallest have none of these.](hydrawn-mark-sizes.webp "The change happens between 48 and 32. If you did not notice, it worked.")

## Try it

```situation
You have | A copy of the website's source, and Node.js 22.18 or newer.
You do | Ask one file, `src/lib/mark.ts`, for the drawing.
You get | An SVG image, sharp at any size, that you can open in a browser.
```

There is no image file to look for. The hydra is a short program that returns shapes: circles for the skulls, three curves for the necks, and one head that is drawn once and placed three times. The pages and the tab icon ask the same file, so nobody can change one and forget the other.

Well, almost nobody. Here we ask for the tab icon and look at what comes out.

```terminal
hydrawn-mark-favicon
```

The whole icon weighs about 2,000 bytes. The last command lists the kinds of shape in it, and one of them, `fd`, is missing from the list of colours above. Those are the horns. A shape without a colour is painted black, so the hydra in your tab has black horns, while everywhere else they are dark violet.

![The small hydra, enlarged: violet body and necks, dark pen nibs, and three horns in pure black.](hydrawn-mark-black-horns.webp "The tab icon as it is today, enlarged. The horns should be dark violet.")

At 16 pixels we had not seen it, and perhaps you would not have either. The cure is to add `.fd{fill:#4b47b8}` to the list.

To build the whole site, with the page that shows the mark on white, on dark and as an app icon:

```sh
git clone --depth 1 https://github.com/Univers42/hydrawn-site
cd hydrawn-site
corepack pnpm@10.32.1 install
corepack pnpm@10.32.1 build
```

The finished pages are in `dist`. Our build took five seconds, after a longer wait for the packages.

## It draws itself, once

On the front page the hydra appears in the order a hand would choose: body, arms, necks, heads, and last of all the line under its feet. Then a second line goes under the title.

```video
hydrawn-mark-draws.mp4 | The front page of Hydrawn. A violet body appears, grows three necks and three heads, and a wavy line is drawn below it.
0:00 | The body
0:01 | Necks, then heads
0:02 | Both lines
```

No video is involved. Each stroke is a dashed line with one very long dash, pushed into view. It plays once and stops, and a visitor whose computer asks for less movement gets the finished drawing at once.

What the file does not say is what you may do with the hydra. The repository has no licence yet, so look, learn, and draw your own animal. The story of the whiteboard itself is in [One link, two pencils](/stories/hydrawn-one-link/).
