---
title: "First, forge the hammer"
description: "At the 42 school you may not borrow the usual C toolbox, so you make your own. Ours now holds printers, tables, boxes and a crowd of sorting methods you can race."
project: libft
label: libft
date: 2026-12-30
cover: libft-merge.webp
alt: "Tall thin bars on a dark ground. They form one long staircase on the left, a smaller one in the middle, and a few bars still out of order on the right."
clip: libft-heap-merge.mp4
tone: lilac
link: https://github.com/Univers42/libft
linkText: Get the source
authors: univers42
tags: [systems]
---
Imagine a carpentry school that hands you wood on the first day, and no tools. You want to drive a nail? Make a hammer. That hammer will be with you for every table you build afterwards.

The 42 school teaches C this way. Ordinary C comes with a library of small functions that measure a word, copy a block of memory or print a number. Students write their own versions first. The result is called libft, and each student has one.

This one belongs to the collective. Several projects on this site have it inside: our shell Polish, the landscapes of fdf, the two stacks of push_swap. It has grown to nearly 500 source files. A good way in is the part where you can see it think.

```demo
ft-sorts | Race two ways of sorting | Choose two sorts and a list, and press Start the race. Then drag the slider to replay any moment.
```

Both sides get the same 48 bars. The code is the library's own C, compiled for the browser with a counter on each read and write of the list. Nothing is staged. Give both a list that is nearly in order and see who notices.

```situation
You have | A C exercise, and a rule that forbids the usual library.
You do | Add `libft.a` to your `gcc` line and call `ft_split`, `ft_printf` or `tim_sort`.
You get | Text cut into words, a clean printout or a list in order, from code you can open and read.
```

## Put it in your project

You need Linux with Git, `make` and a C compiler.

```sh
git clone https://github.com/Univers42/libft.git
make -C libft
```

That leaves one file that matters, `libft/build/lib/libft.a`. The headers, which tell your program what is inside, are in `libft/include`. Here is a program that counts words. It uses the library's splitter, its table (`t_hash`, which finds a value by its name) and its printer. In the recording, the library is in the folder next door.

```terminal
libft-words
```

From the folder where you cloned it, the line is:

```sh
gcc words.c -Ilibft -Ilibft/include libft/build/lib/libft.a -pthread -lm -o words
```

## The same as the original, to the letter

`printf` is the function that prints nearly everything in C, and it is full of small print. What happens to a negative number with a plus sign and eight digits? Writing your own version is easy to start and hard to finish.

So the library comes with a program that prints 14 awkward cases twice, with ours and with the system's, and compares them.

```sh
make -C libft/showcase run-printf
```

```terminal
libft-printf
```

Some kinds are missing, among them `%f`, for numbers with decimals, and `%o`, for base eight. If you print prices, you will notice.

## It draws, too

A program in a terminal can only write characters. With enough care, characters make a table, a chart, a menu or a timeline. The hard part is width: a colour code takes no room on the screen and an emoji takes two places, so counting letters gives crooked boxes.

```sh
make -C libft/showcase run-render
```

```video
libft-drawing.mp4 | A terminal fills with frames, coloured messages, a small table, a bar chart, a timeline and a menu, all made of characters.
0:00 | Frames and messages
0:04 | A table
0:05 | A chart, a timeline and a menu
```

The messages in that clip are sample text, there to show the colours.

## A crowd of sorts

Why keep so many ways to do one job? Because each is an idea, and you only understand an idea like that by building it. Bubble sort compares neighbours and is hopeless on long lists. Heap sort keeps the largest value on top of a pile. Merge sort makes short ordered runs and joins them two by two: the picture at the top is a merge sort, stopped on the way.

![Two charts side by side during a race. On the left, heap sort has part of its bars in order. On the right, merge sort joins ordered runs.](libft-heap-merge.mp4 "Heap sort on the left, merge sort on the right, with the same list.")

In this race merge sort touched the list 544 times and heap sort 1,682 times. Read the figure with care. Merge sort copies pieces to a table beside the list, and the counter does not see that table. There is a second way to judge, which is a clock and a longer list.

```terminal
libft-sorts
```

Our computer was busy that day, so look at the distance between the groups and not at the decimals. On 30,000 numbers, most of the good ones need two or three milliseconds. Gnome sort needs two seconds.

## Four that we left out

The demo offers 18 sorts, and each of them gave the right answer on all of 100 lists. The library has more. Some of the others work too, and some do not.

`ft_cycle_sort` got most random lists wrong. `tree_sort` does not keep values that appear twice. `bitonic_sort` is only right when the length is a power of two, such as 64. `strand_sort` crashed in one of our tries and never came back in another. The library has 19 test programs and they all pass. None of them asks these four.

The last test of a tool is the job, and these have not had one yet. Leave them in the box for now. For everyday work, `tim_sort` was right each time and among the quickest.
