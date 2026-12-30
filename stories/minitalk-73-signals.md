---
title: "73 signals to say Hello"
description: "Two programs may only tap each other on the shoulder, in two different ways. That is enough to send any text, emoji included."
project: minitalk
label: minitalk
date: 2026-12-30
cover: minitalk-hello-bits.webp
alt: "A wall of nine rows of eight tiles. Dark tiles carry a zero, pale tiles a one. The first three rows are all zeros."
clip: minitalk-two-windows.mp4
tone: lime
link: https://github.com/Univers42/minitalk
linkText: Get the source
authors: univers42
tags: [systems]
---
You are on one side of a wall and a friend is on the other. You cannot speak. You can only knock, and you have two knocks: one with the knuckles, one with the palm. How do you tell your friend a story?

minitalk is that wall. Two separate programs run on the same computer. They share no file, no memory and no network. Unix, the family of systems that Linux belongs to, lets a program send another one a signal: a tap that has a kind, but no room for a message. The exercise, from the 42 school, allows two of them, `SIGUSR1` and `SIGUSR2`.

```demo
minitalk | Send a message, one tap at a time | Type something short, press Send, and drag the slider to go back over it.
```

Both programs in the demo are the project's C code, compiled for the browser. Only the wall between them is ours, because a web page has no signals.

```situation
You have | Two terminal windows on one Linux computer.
You do | Start `./server` in one, and in the other type `./client`, the server's number and a message.
You get | Your message in the first window, carried by two kinds of tap.
```

## Two windows

You need Linux with Git, `make` and a C compiler.

```sh
git clone https://github.com/Univers42/minitalk.git
cd minitalk
make FLAG_DEBUG=0
./server
```

Keep the `FLAG_DEBUG=0`. Without it, the programs write a line about each bit, which is interesting once.

The server prints its PID, the number that the system gave to this running program. Open a second window in the same folder and use that number as the address:

```sh
./client 393959 "Hello"
```

```video
minitalk-two-windows.mp4 | Two terminal windows side by side. The server on the left shows its number. On the right somebody types three messages, and each one appears on the left.
0:00 | The server starts
0:01 | Hello
0:04 | A longer one
0:07 | An accent and an emoji
```

## Counting the taps

A letter is a number to a computer, and a number can be written with zeros and ones. H is 72, or `01001000`. The client sends `SIGUSR1` for a zero and `SIGUSR2` for a one, starting from the left.

The server cannot guess where the text ends, so the client first says how long it will be, in 32 taps. Before that comes one more tap, to ask whether anybody is there. Then eight taps for each letter. For Hello: 1 + 32 + 40 = 73.

We did not want to take our own word for it. `strace` is a Linux tool that writes down what a program asks of the system. Here it lists the first tap, the eight for H, and then counts them all.

```terminal
minitalk-session
```

The picture at the top of this page is the same message without the first tap: four rows for the length, then H, e, l, l, o.

An accent costs more. The é of café takes two bytes and an emoji takes four, so "café 🙂" is 10 bytes long and needs 113 taps. The client says "10 characters" there. It means bytes.

## Why it does not lose count

Signals have a bad habit. If two of the same kind arrive while the program is busy, the system may deliver only one. One lost tap, and every later letter is wrong.

So the client never sends twice in a row without an answer. After each tap, the server taps back, and only then does the next one leave. It sounds slow. With the logs off, 2,000 characters took about a fifth of a second here, and that is 16,033 taps with an answer for each.

The answers also give the server a way to keep order. When we start two clients at once, the second usually waits until the first has finished, and both messages arrive whole. Not always: in 6 of 30 tries, both got stuck and neither message arrived. The first knock of one client can hide a tap of the other. It is safer to start them one after the other.

## One tap too many

While we tested, a script that started the server kept dying without a word. The reason is in the server. After a message it forgets who it was talking to, then sends one last tap to number 0. To Unix, 0 means "everybody in my group", and that group included our script.

In a window of its own, as above, you will never notice. From a script, start it with `setsid ./server`, which gives it a group of its own. The repair in the code is small, and it is still to be made.
