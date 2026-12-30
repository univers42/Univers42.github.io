---
title: "The key stays at home"
description: "42ctl moves a project's secrets between people and machines. It locks them on your computer, so the server only ever stores something it cannot read."
project: 42ctl
label: 42ctl
date: 2026-12-30
cover: art:key
tone: lilac
link: https://github.com/Univers42/42ctl/blob/main/docs/manual/README.md
linkText: Read the manual
authors: univers42
tags: [security]
---
Every project has a file that nobody should share: passwords, tokens, addresses. And every team shares it anyway, in a chat message, because a new person needs it to start working.

42ctl is our answer. It is one command for the tools we call the 42 stack.

```situation
You have | A new teammate, and a file of passwords they need today.
You do | Invite them, run `42ctl env push` on your computer, and they run `42ctl env pull` on theirs.
You get | The same file on both, and nothing readable in between.
```

## Locked before it leaves

When you push a project's secrets, 42ctl locks them on your own computer first. The server stores the locked version. When a teammate pulls, their computer unlocks it.

> The server stores something it cannot read.

```sh
42ctl keys init
42ctl env push --org acme --project my-app --env prod
42ctl env pull --org acme --project my-app --env prod --apply
```

The first command creates your key. The second locks and sends, once you have signed in, created the project and invited your teammate. `42ctl help kickoff` lists those steps. The third runs on their computer and brings every file back, byte for byte. Without the word `env`, push and pull are for you alone, from one of your own machines to another.

Here is the first step on a computer that we cut off from the network. The key is made there and stays there. When we try to push, nothing can leave.

```terminal
42ctl-tour
```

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
