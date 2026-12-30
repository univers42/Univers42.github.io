---
title: "What if the computer said no?"
description: "Programs ask for memory all day, and the answer is always yes. Torturette runs yours again and again, and says no to one request at a time."
project: Torturette
label: Torturette
date: 2026-12-30
cover: torturette-banner.webp
alt: "The word Torturette in large orange blocks on a dark terminal, above the line: Is the human a perfect being? Your program, almost certainly not."
tone: coral
link: https://github.com/Univers42/Torturette
linkText: Get the source
authors: univers42
tags: [tools]
---
A program in C asks the computer for memory every time it has something to keep: a name, a line, a picture. The computer almost always says yes. So the few lines written for the day it says no are never run, and nobody knows whether they work.

Torturette is the day it says no.

```situation
You have | A C program that works, and passes every memory check you know.
You do | Put its files in one folder and type `make torture`.
You get | One line for every request for memory, with what your program does when that one is refused.
```

## A small program with a hidden mistake

Here is an example we wrote for this page. It copies the words you type into a new list, prints them, and gives the memory back. It asks for memory five times: once for the list, then once for each of four words.

If a copy fails, the program stops. That looks careful. Press play.

```terminal
torturette-one-by-one
```

Valgrind, the usual tool for this, watched one run and found nothing wrong. It was right: in that run, nothing was refused. Torturette refused each request in turn. In four cases out of five, the program stopped without returning what it already had. In C, memory that nobody returns is called a leak.

The later the refusal comes, the more is lost. You can be the one who refuses.

```demo
refuse-one | Refuse one request | Pick a block to refuse it, then compare the first version with the repaired one. This is a replay: the sizes and verdicts are the ones Torturette printed for our example.
```

## Try it on your own code

You need Linux, a C compiler and `make`. The usual Linux families work, but Alpine does not, because Torturette relies on a part of the standard C library that Alpine does not have.

```sh
git clone https://github.com/Univers42/Torturette.git
cd Torturette
make
```

The build fetches one library from another of our projects, and compares its fingerprint with the one written in the repository. A file that does not match is refused.

Now copy your `.c` and `.h` files into the folder and run them. If your program takes arguments, write them at the end. One that starts with a dash goes inside `ARGS="..."`, or `make` keeps it for itself:

```sh
cp ~/my-project/*.[ch] .
make torture one shell many tests
```

First you see the output of your own program. Then comes the table, with one row for each request. **OK** means the program gave everything back. **KO** says how much it left behind, and the analysis below names the function and the line where the first lost block was requested. It cannot do that for a copy made by the C library itself, with `strdup` for example.

![The end of a Torturette report. Four cases of a leak, each pointing to the same line of the function copy_words, then a last sentence: The Moulinette does not see this, but I do, and you make me cringe.](torturette-report.webp "The end of the report for our example. The last sentence changes from one run to the next. None of them are kind.")

The Moulinette in that picture is the program that marks exercises at 42, the school. Torturette was given a bad temper on purpose, and it insults you in the menus too.

## The repair is five lines

Now that we know where, the correction is short. Before giving up, walk back through the list and free every copy already made, then the list itself.

```terminal
torturette-repaired
```

Same program, same five refusals, nothing lost.

## One twin for every request

Starting the program again for each test would be slow, and a program can behave differently the second time. Torturette does something else. It slips a small library between your program and the system, so every request passes through it.

At each request, it makes a copy of the running program, exactly as it is at that moment. The copy hears no, and lives with it until it ends. The original hears yes and carries on to the next request.

> Every request for memory gets a twin that hears no.

The same trick works for threads, the parallel workers a program can start. If one cannot be started, another may wait for it forever. Torturette stops a copy that has not finished after five seconds, and reports that it hangs.

## Who tests the tester?

A tool that always answers "OK" would look perfect on good code. So Torturette is tested on programs that are broken on purpose, and it fails its own test if it lets one of them pass. We ran those checks: 20 verdicts out of 20 were the expected ones.

There is a harder test. A script plants one small bug in a program, such as a missing `free`, and looks at whether the verdict changes. There are three such programs. On our machine it noticed 22 bugs out of 29 in the first, 31 out of 51 in the second, and 12 out of 18 in the third.

The ones it missed show what it cannot do. Torturette does not watch where your program writes. A write just past the end of a block goes unseen, and Valgrind sees that one at once. Use both.

Large programs also take time. By the project's own account, 6,400 requests need about three minutes.

```sh
make ci
```

That command runs all the tests above, in case you do not want to take our word for it.
