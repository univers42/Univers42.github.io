---
title: "Your rival is a skyline"
description: "Red Tetris puts several players in one room with the same falling pieces. You never see their boards, only ten column heights."
project: red-tetris
label: Red Tetris
date: 2026-12-30
cover: red-tetris-cover.webp
alt: "Two Tetris boards side by side. The left one is tall and stands on two solid rows. Beside each board, a small panel shows the outline of the other player's pile."
clip: red-tetris-duel.mp4
tone: coral
link: https://github.com/Univers42/red-tetris
linkText: Get the source
authors: univers42
tags: [gaming]
---
You are playing Tetris against somebody in the next room. You want to know one thing: are they in trouble?

Red Tetris answers with a silhouette. It never shows you the other board. You get ten columns and the height of each one, like a city seen from far away at night. A tall, crooked skyline is good news. A flat one means that your rival is calm, and probably about to hurt you.

```demo
falling-skyline | Play, and watch what your rival would see | Press Start, then use the arrow keys and the space bar, or the buttons. The second button sends you the trouble that a rival would.
```

The rules in this demo are the project's own code. We added the drawing and the buttons.

```situation
You have | Three friends, a laptop and ten minutes before the train.
You do | Start the server and give everybody the address `/friday/` followed by their name.
You get | One room, the same pieces for all of you, and grey rows for whoever is slow.
```

## Open a room

You need Node.js. We used version 22.

```sh
git clone https://github.com/Univers42/red-tetris && cd red-tetris
npm ci
npm run build
npm start
```

Open `http://localhost:3004`. The first screen asks for a room and a name. There is also a shortcut: the address itself can carry both, so `http://localhost:3004/friday/ana` puts Ana straight into the room called friday. The first person to arrive is the host. The host picks the rules and presses Start. If the host leaves, the next player takes over.

```gallery
red-tetris-room.webp | A waiting room called friday with one player, marked as host. Three buttons offer classic, invisible and gravity. Gravity is chosen, above a red Start Game button. | The host chooses the rules for everybody.
red-tetris-invisible.webp | A game in invisible mode. The board looks empty except for the falling piece, whose landing place floats in the middle of nothing. | Invisible mode. That board is half full.
```

The arrow keys move and turn the piece. The space bar drops it.

## The same pieces, in the same order

Luck would spoil a duel, so there is none between players. When a game starts, the server shuffles the seven shapes, deals them, shuffles again, and so on until it has 500 pieces. Every player receives that one list. If you got a bad piece at the wrong moment, so did they.

What you do with the pieces is the weapon. Clear one row and nothing happens elsewhere. Clear two at once and each rival gets a grey row that pushes their board up. Three rows send two, and four send three.

```video
red-tetris-duel.mp4 | Two players in one room, side by side. The right one clears two rows and a grey row appears on the left. The left one clears four rows, and three grey rows appear on the right.
0:00 | Same pieces, two ways to stack them
0:03 | One grey row for the player on the left
0:04 | A long bar clears four rows at once
0:05 | Three grey rows for the player on the right
0:06 | They are sent straight back
```

The players in this recording are two small scripts of ours that read their board and press keys. The room, the server and the rules are the real ones.

## Two ways to lose faster

**Invisible** hides every piece as soon as it has landed. You play from memory. Your rivals still receive your skyline, so for once they know your board better than you do.

**Gravity** changes what a landing means. In normal Tetris a block can hang over a hole for ever. Here everything drops until it rests on something, so one piece can fill gaps far below it.

![In gravity mode a vertical bar goes down the right side. A second one goes down the left, falls into the gaps, and three rows disappear at once.](red-tetris-gravity.mp4 "Gravity mode. The last bar clears three rows in one go.")

Each cleared row also shortens the time between two steps, by 15 thousandths of a second in the classic rules and 20 with gravity.

## Ten numbers on the wire

The skyline is a design choice, and it is also cheap. A board has 200 cells. Each time a piece lands, your browser sends the server a list of ten numbers, one height per column, and the server passes it on. The demo above prints that list under the buttons.

Your browser runs your own board. It uses a file of small functions that take a board and give back a new one, without touching anything else: place this piece, clear the rows, add a grey row. That style makes them easy to test. There are 237 tests in the repository, and all of them passed when we ran `npm test`.

## The grey rows are too kind

We found a fault while recording. The code calls the grey rows "indestructible", but a grey row is a full row, and full rows are what the game removes. So your next piece clears them, you score for them, and they count as an attack. Three grey rows give you 500 points and send two rows back. Those two send one. You can see the echo in the clip, and make it happen in the demo with the second button.

The usual cure is to leave one gap in each grey row, or to skip them when looking for full rows. Until then, the best defence in Red Tetris is to be attacked.
