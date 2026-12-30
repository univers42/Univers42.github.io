---
title: "5,428 ways to be wrong"
description: "Polish is a shell written from scratch. To find out whether it behaves, it answers the same 5,428 questions as bash, and the answers must match to the last byte."
project: polish
label: Polish
date: 2026-12-30
cover: art:number
number: "5,428"
tone: violet
link: https://univers42.github.io/polish/
linkText: Read the documentation
authors: univers42
tags: [systems]
---
A shell is the program that reads your commands. It looks simple until you write one. What does an empty pair of quotes mean? In what order do two redirections happen? Every answer was settled long ago, and people depend on all of them.

Polish started as the shell project of the 42 curriculum, and it grew well past the subject.

```situation
You have | A bash script that works, and a wish to try another shell.
You do | Run `polish script.sh`.
You get | The output bash gives, in the 5,428 cases we compare.
```

## Compare, do not guess

The team does not decide what is correct. It asks bash.

There are 5,428 small scripts. Each one runs in Polish and in one fixed version of bash, and the two outputs are compared byte for byte. One space too many is a failure.

> One space too many is a failure.

```numbers
5,428 | scripts compared with bash
13 | real plugins loaded in the tests
29 | prompt themes in the box
```

Here is one question, asked to both.

```terminal
polish-tests
```

The suite does not catch everything. The last question in this recording still gets a different answer: bash gives two words, and Polish glues them into one. Finding a case like that is the most useful thing a visitor can do for the project.

## What it looks like

Six commands in Polish, recorded in a clean Linux container. Press **Next command** to go at your own speed.

```terminal
polish-tour
```

Arrays, replacements and patterns are not part of the basic standard. Polish has them because people use them.

It also dresses up. The prompt, the line where you type, comes in many shapes, and you change it by name while you work.

```video
polish-themes.mp4 | Somebody types the names of four prompt themes, and the prompt changes shape and colour each time.
0:00 | Powerline
0:03 | Boxed
```

## An honest word about AI

The team used an AI assistant, and says so in the README. The tests came first. A change is accepted only when the comparison with bash, the memory checks and a person all agree. Learning to work that way was one of the goals of the project.

## Try it

Polish installs with one command on Linux and does not need administrator rights. Read a script before you pipe it to a shell.

```sh
curl -fsSL https://raw.githubusercontent.com/Univers42/polish/main/install.sh | sh
```
