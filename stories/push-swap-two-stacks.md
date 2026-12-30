---
title: "Sort a hundred numbers without ever picking one up"
description: "push_swap may only touch the top and the bottom of two stacks. It answers with a list of moves, and the whole game is to make that list short."
project: push-swap
label: push_swap
date: 2026-12-30
cover: push-swap-weave.webp
alt: "A picture made of coloured threads. Tangled threads on the left become ordered bands, a dark line climbs and comes back down, and the right edge is one smooth gradient."
tone: violet
link: https://github.com/Univers42/push-swap
linkText: Get the source
authors: univers42
tags: [algo]
---
The picture above is a hundred numbers being sorted. Each thread is one number, dark for the small ones and light for the large. Time runs from left to right. On the left the threads are in a random order. On the right they are a clean gradient.

What happens in between is strange because the rules are strange. The numbers sit in a stack, like plates. There is a second stack, empty. You may swap the top two plates, move the top plate to the other stack, or send a plate from the top to the bottom and back. That is all. You may never reach into the middle.

push_swap is an exercise from the 42 school. The program does not sort anything itself. It prints the moves that would, and the shorter the list, the better the mark.

```demo
two-stacks | Watch push_swap sort your numbers | Choose a plan and press Play, or type numbers of your own. The figure beside each plan is the number of moves it needs.
```

The program in this demo is the project's C code, compiled for the browser. It chooses the moves. The page only carries them out.

```situation
You have | Two stacks, eleven allowed moves and a shuffled list of numbers.
You do | Give the list to `./push_swap`.
You get | One move per line, in an order that ends with everything sorted.
```

## From nothing to a sorted stack

You need Linux with Git, `make` and a C compiler. We used a 64-bit PC image of Debian. Some parts of the project live in other repositories that are listed by SSH address, so the first line tells Git to use ordinary web addresses. Then `make` writes the same rule into your own Git settings, where it stays.

```sh
git -c url."https://github.com/".insteadOf="git@github.com:" \
  clone --recurse-submodules https://github.com/Univers42/push-swap
cd push-swap
make
./push_swap 3 1 2
```

The answer is `ra`: rotate the first stack once. The 3 goes to the bottom, and you have 1, 2, 3.

Longer lists are more fun. The school provides a small referee, and a copy of it is in the repository. It reads the moves, plays them, and says OK or KO.

```terminal
push-swap-run
```

Full marks need 700 moves or fewer for 100 numbers, and 5,500 or fewer for 500. The default plan passes both with room to spare. The list is different at each run, so your counts will move a little.

## Four plans, four handwritings

The project does not contain one answer. It contains several, and you choose when you build it: `make` for the default, `make greedy`, `make k_sort` or `make radix`.

If you draw every state of the two stacks side by side, each plan leaves its own drawing. The dark line separates the stacks: the first stack is above it, the second one below.

```gallery
push-swap-piles.webp | Threads sorted in three bands of colour that are split again and again. The dark line comes down in steps. | Three piles, 544 moves
push-swap-cheapest.webp | Big moving areas of colour with irregular edges. The upper stack turns back and forth to meet each number. | Cheapest first, 577 moves
push-swap-window.webp | One tall peak. The left side is a tangle and the right side is a smooth gradient that grows row by row. | Rolling window, 525 moves
push-swap-digits.webp | Seven sharp triangles in a row, like a saw. Only the last one is smooth. | Binary digits, 1002 moves
```

These four pictures start from the same hundred numbers.

**Three piles** splits the numbers into large, middle and small, and puts the piles in different places: the top of one stack, the bottom of the other. Then it does the same to each pile. When a pile has three numbers or fewer, it sorts them directly.

**Cheapest first** looks at every number waiting in the second stack. For each one it counts the moves needed to bring it home, and it takes the cheapest. Then it counts everything again.

**Rolling window** sends the small numbers across first, but it accepts any number inside a window that slides upwards. The second stack ends up almost in order, so coming back is easy.

**Binary digits** never compares two numbers. It writes each rank in binary and looks at one digit at a time. A hundred ranks need seven digits, and you can count seven teeth in the saw. It is simple, and it costs about twice as many moves.

## Two moves for the price of one

There is a trick that all of them share. If one stack must rotate, and the other must rotate too, a single move does both. So before printing, the program reads its own list again and looks for pairs like `ra` and `rb` that can become one `rr`.

Very short lists skip the plans. For 12 numbers or fewer, the program always goes cheapest first.

We ran the compiled version on random lists, ten times for each plan with 500 numbers and forty times with 100. Every list came out sorted.

```numbers
545 | moves for 100 numbers with three piles, on average
3,873 | moves for 500 numbers, same plan
700 | the limit for full marks at 100
5,500 | the limit for full marks at 500
```

## What does not work yet

The project also has a referee of its own, `checker`, built with `make bonus`. It crashes on every list. One line in it, meant to clear a structure, also erases the address of the stack that was prepared just before. The school's `checker_linux` does the job meanwhile.

The Makefile offers two more plans, `lis` and `queue`. Today they call the cheapest-first plan and give the same moves. And the code is generous with itself: its README says plainly that some parts repeat each other.
