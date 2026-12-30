---
title: The key stays at home
summary: 42ctl moves a project's secrets between people and machines. It locks them on your computer, so the server only ever stores something it cannot read.
project: 42ctl
label: 42ctl
date: 2026-12-30
cover: art:key
tone: lilac
link: https://github.com/Univers42/42ctl/blob/main/docs/manual/README.md
linkText: Read the manual
---
Every project has a file that nobody should share: passwords, tokens, addresses. And every team shares it anyway, in a chat message, because a new person needs it to start working.

42ctl is our answer. It is one command for the tools we call the 42 stack.

## Locked before it leaves

When you push a project's secrets, 42ctl locks them on your own computer first. The server stores the locked version. When a teammate pulls, their computer unlocks it.

> The server stores something it cannot read.

```console
$ 42ctl keys init
$ 42ctl push --project my-app
$ 42ctl pull --project my-app --apply
```

The first command creates your key. Once you have signed in, the second locks and sends. The third brings everything back, exactly as it was, byte for byte.

## Then the tool itself must be safe

A program that opens your secrets is a good thing to attack. So the installer checks every download before it puts anything in place, and so does the updater. A file that was changed on the way is refused.

It is a single file, it runs on any Linux, and it does not need administrator rights.

## Help you can trust

Manuals go out of date. In 42ctl, every example in the built-in help is read by a test. If a command is renamed and the help is not, the test fails.

```sh
curl -fsSL https://raw.githubusercontent.com/Univers42/42ctl/main/install.sh | sh
42ctl help kickoff
```

Read a script before you pipe it to a shell.
