---
title: "Ask for 100 bytes, get 128"
description: "Every program borrows memory all day and never sees who lends it. ft_malloc is our own lender: watch where it puts your bytes, and what it keeps for itself."
project: ft_malloc
label: ft_malloc
date: 2026-12-30
cover: ft-malloc-shelves.webp
alt: "Rows of equal boxes on a dark wall. Some are empty outlines, others are filled: a thin band on the left, a wide pale part, and a striped rest."
clip: ft-malloc-asking.mp4
tone: coral
link: https://github.com/Univers42/ft_malloc
linkText: Get the source
authors: univers42
tags: [systems]
---
A program needs a place for a name, a picture, a list that keeps growing. It does not know in advance how much. So it asks while it runs: 100 bytes, please. A moment later it gives them back.

Somebody has to answer. In most C programs that is a function called `malloc`, which comes with the system. It works so quietly that it is easy to forget. One of the projects of the 42 school is to write it again, and this is ours.

The first surprise is that the lender does not give you what you asked for. It gives you more.

```demo
ft-malloc | Borrow some memory | Type a number of bytes and ask for them. Press a filled place to give it back.
```

This is the project's C code, compiled for the browser. The page only draws what the library did. The list at the bottom is the library's own printout.

```situation
You have | A C program that runs for a while and uses more memory each minute.
You do | Build it with the debug version of the library and call `malloc_leak_map()`.
You get | The file and the line of each block that nobody gave back.
```

## A cupboard with fixed shelves

You could cut memory to measure, like cloth. Then every return would leave a hole of an odd size, and the next request would have to search for one that fits.

ft_malloc uses shelves instead. One shelf has places of 32 bytes, the next has 64, then 128, and so on, always double. Your request goes to the first shelf where it fits. Nothing has to be searched, and any returned place is right for the next request on that shelf.

In front of your bytes there is a label of 16 bytes. It says how large the block is and whether it is in use. Behind them, there are four guard bytes. So 100 becomes 120, and 120 goes into a place of 128. Ask for 109 and you need 129 in all. That is one byte too many, and you get 256.

> Ask for 109 bytes and you get a place of 256.

That is the price of the method: close to half of a place can stay empty. What you buy with it is fewer trips.

Going to the system for memory is slow, like going to the wholesaler. The library brings back 64 kilobytes at a time for a small shelf, which is 512 places of 128 bytes. The other 511 requests are served from the cupboard. A block that you return goes on top of a short pile that belongs to your thread (a thread is one of several lines of work inside a program). The next request of that size takes it from there, without waiting for anybody else.

## Borrow your first bytes

You need Linux with Git, `make` and a C compiler.

```sh
git clone https://github.com/Univers42/ft_malloc.git
make -C ft_malloc
```

Then write a program, `party.c`, with `#include "public.h"` at the top. The functions have the usual names with `ft_` in front. `show_alloc_mem()` prints everything that is on loan. Our recording was made in a folder next door, so its paths start with `../`. From the folder where you typed the lines above, build with these:

```sh
gcc party.c -Ift_malloc/include -Lft_malloc/bin -lft_malloc \
  -Wl,-rpath,ft_malloc/bin -o party
./party
```

```terminal
ft-malloc-first
```

Two blocks are on loan, and the printout counts what you asked for, not the size of the places. After the last `ft_free`, the total is zero. The large block has moved to another group: the library sorts blocks into tiny (up to 128 bytes), small (up to 1,024) and large.

## The label pays its rent

Sixteen bytes on every block looks like waste. It is also a memory of what happened to the block.

Give the same block back twice, a classic mistake, and the label already says "free". The library stops the program with `free: already freed block`, before the damage spreads. You can try it with the last button of the demo.

The debug version goes further.

```sh
make -C ft_malloc debug
gcc -g leak.c -Ift_malloc/tests/leakcheck -Ift_malloc/include \
  -Lft_malloc/bin -lft_malloc_dbg -Wl,-rpath,ft_malloc/bin -o leak
./leak
```

At the top of `leak.c`, write `#define FT_MALLOC_DEBUG`, then include `ft_malloc_debug.h`. Every request now remembers the line that made it.

```terminal
ft-malloc-mistakes
```

The first program loses 900 bytes, and the map names the line. The second writes six letters into five bytes. Without a check, that can go unnoticed for years. Here the size written behind the block no longer matches the one in front of it, and the program stops at line 10, where the block comes back.

## What it does not do

It does not take the place of the system's `malloc` by itself. A program has to call `ft_malloc`. For a program that is already built, the tests contain a small adapter: `make -C ft_malloc bin/libft_preload.so` builds it, and Linux can load it in front of the program with `LD_PRELOAD`. Without one of the two, the program keeps its old lender.

The project's 27 checks pass on our Linux copy. Its speed is a longer story. There is a benchmark of 50 cases (`make bench`), and the result depends on the case and on how busy the computer is, so we would rather give you the command than a number. Some parts of the README are behind the code: when the two disagree, believe the code.
