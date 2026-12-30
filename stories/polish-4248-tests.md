---
title: 4,248 ways to be wrong
summary: Polish is a shell written from scratch. To find out whether it behaves, it answers the same 4,248 questions as bash, and the answers must match to the last byte.
project: polish
label: Polish
date: 2026-12-30
cover: art:number
number: 4,248
tone: violet
link: https://univers42.github.io/polish/
linkText: Read the documentation
---
A shell is the program that reads your commands. It looks simple until you write one. What does an empty pair of quotes mean? In what order do two redirections happen? Every answer was settled long ago, and people depend on all of them.

Polish started as the shell project of the 42 curriculum, and it grew well past the subject.

## Compare, do not guess

The team does not decide what is correct. It asks bash.

There are 4,248 small scripts. Each one runs in Polish and in one fixed version of bash, and the two outputs are compared byte for byte. One space too many is a failure.

> One space too many is a failure.

```numbers
4,248 | scripts compared with bash
13 | real plugins loaded in the tests
29 | prompt themes in the box
```

## What it looks like

This is Polish 3.5.0 running a short script, copied as it came out.

```console
$ words=(one shell many tests)
$ for w in "${words[@]}"; do printf '%s ' "${w^^}"; done; echo
ONE SHELL MANY TESTS
$ v=hello.sh; echo "${v/.sh/.c}" "${#words[@]}"
hello.c 4
$ [[ "42ctl" =~ ^([0-9]+) ]] && echo "${BASH_REMATCH[1]}"
42
```

Arrays, replacements and patterns are not part of the basic standard. Polish has them because people use them.

## An honest word about AI

The team used an AI assistant, and says so in the README. The tests came first. A change is accepted only when the comparison with bash, the memory checks and a person all agree. Learning to work that way was one of the goals of the project.

## Try it

Polish installs with one command on Linux and does not need administrator rights. Read a script before you pipe it to a shell.

```sh
curl -fsSL https://raw.githubusercontent.com/Univers42/polish/main/install.sh | sh
```
