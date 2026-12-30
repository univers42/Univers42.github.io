---
title: "The kit that arrives without colours"
description: "osionos-ui is a box of buttons, menus and switches that brings no palette of its own. Instead it hands you a list of the names it needs."
project: osionos-ui
label: osionos-ui
date: 2026-12-30
cover: osionos-ui-four.webp
alt: "One small web page cut into four vertical strips. Each strip wears different colours and corners, and the buttons and cards continue from one to the next."
clip: osionos-ui-pick.mp4
tone: lilac
link: https://github.com/Univers42/osionos-ui
linkText: Get the source
authors: univers42
tags: [web]
---

The picture above is one page, not four. The same buttons, the same cards, the same switch run from edge to edge. Only the colours and the corners change on the way.

A box of ready-made components usually comes with an opinion. Its blue is chosen, its corners are cut, and if you want another blue you spend an afternoon fighting it. This kit serves osionos, our notes application, which has nine palettes. A button that insists on its own blue would be wrong in most of them, so these components leave their opinions at home.

Each piece of osionos-ui is drawn with names: `--osio-accent` for the colour that asks to be pressed, `--osio-bg-surface` for the face of a card, `--osio-radius` for a corner. The page that uses the kit decides what they mean.

```demo
osionos-ui | Dress the page, then take a name away | Choose a set of colours, or make your own. Then remove one name and see what stops being visible.
```

```situation
You have | A React application with a look of its own, and no time to draw menus and switches.
You do | Add the kit and give your colours to the names that it asks for.
You get | Buttons, fields, menus and dialogs that look as if they were made for your page.
```

The components in the demo are the real ones. The four sets of colours are ours, written for this article: none of them needed a change in the kit. The longest gives a value to 32 names.

## A list you can check

There is a danger in this. When a browser meets a name that nobody has defined, it says nothing. It draws the button without a background, and the first person to notice is a visitor. You saw it if you removed the accent: the word "Save" stays there, white on almost white.

So the kit keeps a list. The file `tokens.css` holds every name that a component may read, with a value to start from. A small program compares that list with the source, in both directions: a name in use and missing from the list is an error, and so is a name on the list that nobody uses any more.

```terminal
osionos-ui-contract
```

The second half of that recording is not a trick. The published version fails its own check today, on five names. Three of them (`toggle-track`, `popover-max-h` and `overlay-from-transform`) are set by the components themselves, so no page has to supply them. The other two belong to an optional margin for floating panels. Nothing looks broken, but a check that is always red soon stops being read.

It also has a blind spot, which we met by accident. The list says that a control has the corners called `--osio-radius`, and never says what `--osio-radius` is. The program compares names, not meanings, so it does not mention this, and your first buttons have sharp corners. Two lines of your own cure it. They are in the example below.

## Try it

You need Node.js and a React 19 project. The kit is not on npm: you copy the source beside yours. It is also written for Tailwind CSS, a tool that turns short class names into styles. The README does not say so, and without it the components have no shape at all.

```sh
git clone --depth 1 https://github.com/Univers42/osionos-ui
npm install react@19 react-dom@19 zustand lucide-react@0.546
npm install @univers42/ui-collection tailwindcss @tailwindcss/cli
```

In your stylesheet, take the list, point Tailwind at the kit, and say what you want to be different:

```css
@import "tailwindcss";
@import "./osionos-ui/tokens.css";
@source "./osionos-ui/src";

:root {
  --osio-radius: 8px;
  --osio-radius-sm: 6px;
  --osio-accent: #713fce;
}
```

Then use a component like any other:

```tsx
import { Button } from './osionos-ui/src/atoms/Button';
import { Toggle } from './osionos-ui/src/primitives/Toggle';

<Toggle label="Send me letters" checked={letters} onChange={setLetters} />
<Button tone="primary">Save</Button>
```

We built this with the Tailwind command and esbuild, and got a violet switch and a violet button with round corners.

## An icon is a short word

The largest piece in the box is the icon picker. It searches emoji and line icons, and tints them.

```video
osionos-ui-pick.mp4 | On a dark page called Moon diary, somebody searches for a moon and picks it, then replaces it with a yellow star.
0:01 | The picker opens
0:03 | Searching for a moon
0:06 | Line icons instead
0:10 | A colour, then the star
```

Look at the grey box on the right. The page does not store a picture. It keeps a short piece of text, `🌙` or `icon:star;color=%23eab308`, which can travel in a file, a database or a message and be drawn again anywhere. The tests turn such words into icons and back, because a mistake there would spoil saved documents, not only a screen.

Part of what the picker knows comes from a second project, [UI-Collection](https://github.com/Univers42/UI-Collection). It is on npm and works without the kit. We counted 1,981 emoji and 96 icons in its picker. It has a tab for SVG drawings too, which is empty until you fill it.

![On the left a dark panel of emoji with a search field. On the right a wheel of small octagons in every colour, with eight named colours below.](osionos-ui-drawer.webp "UI-Collection on its own: its picker, and a colour wheel built from octagons.")

```sh
npm install @univers42/ui-collection react
```

## What is not there yet

The kit has no page of examples. You find the components by reading the folders, which are at least well named: `atoms`, `primitives`, `molecules`. The 71 tests cover rules and calculations, such as where a menu opens when there is no room below, and not how things look. In the picker, the tab called "GIFs" fetches its moving emoji from another company's server, so it stays blank for anybody who is offline.
