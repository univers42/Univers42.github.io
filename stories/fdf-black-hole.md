---
title: A black hole made of lines
summary: FdF began as a school exercise: draw a map as wires. It now bends light around a black hole, and it still draws every pixel by itself.
project: fdf
label: FdF
date: 2026-12-30
cover: fdf-hole.webp
alt: A wireframe landscape in FdF curves around a black hole with a bright ring, in front of a field of stars.
tone: ink
link: https://github.com/Univers42/fdf
linkText: Get the source
---
The exercise has a simple rule. You get a file full of numbers, and each number is a height. Draw the landscape with lines.

FdF does that. Then it keeps going.

## No graphics card, no engine

FdF is written in C and opens a plain window. Nothing else draws for it. It computes every line, triangle and shadow itself, and copies the finished picture to the screen.

That sounds slow. It is not, because most of the work is avoided. Lines use whole-number arithmetic instead of divisions. When the points of a map are closer together than one pixel, FdF skips them, and nobody can see the difference.

```numbers
4.5 million | points in the biggest benchmark map
127 | frames per second while it moves
107 ms | to read that map from its file
```

## Bending light

The black hole is one of the backgrounds. Light that passes close to it changes direction, so the stars behind it slide aside and gather in a bright ring.

The part we like most is that your own map is bent too. Bring the wires close to the hole and they curve around it.

> The black hole bends the wires, not only the stars.

![The same map as a solid landscape under a pale sun, seen from the ground in first person.](fdf-camera.webp "The first-person camera, over the same map.")

## Things to try first

- Press `F` to walk through the map in first person.
- Press `T` to melt the landscape into a torus, a galaxy or a Klein bottle. There are 17 shapes.
- Press `B` until the black hole appears, then `G` for snow, and watch the snow fall in.

```sh
git -c url.https://github.com/.insteadOf=git@github.com: clone --recursive https://github.com/Univers42/fdf && cd fdf
make
FDF_BG=12 ./fdf test_maps/42.fdf
```

You need Linux with X11. The speeds above are the project's own measurements, in a window of 2920 by 2000 pixels.
