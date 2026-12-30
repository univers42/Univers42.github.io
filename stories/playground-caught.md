---
title: "Two points for getting caught"
description: "Playground is a repository made for beginners to break. Its checks catch your mistakes, and the scoreboard pays you for being caught."
project: playground
label: Playground
date: 2026-12-30
cover: playground-napoleon.webp
alt: "A dark web page about Napoleon in Spanish, with a painting of him on a rearing horse beside the title."
tone: coral
link: https://github.com/Univers42/playground
linkText: Play in the repository
authors: univers42
tags: [gaming]
---
The first change you send to somebody else's project is frightening. You might use the wrong branch, or write the message in the wrong form, and a machine will put a red cross next to your name for everybody to see.

Playground turns the red cross into points. Get caught by a check and you score two. Repair it until everything is green and you score five more. If you find something wrong that the checks did *not* see, that is worth 15, the best prize on the board.

It was made for a seminar on GitHub at the Universidad Rey Juan Carlos, and its instructions are in Spanish. The page that everybody edits is a short life of Napoleon.

```situation
You have | A GitHub account and no idea what happens after "fork".
You do | Correct one sentence about Napoleon and open a pull request.
You get | An answer from the checks, a way to repair each mistake, and points for both.
```

## Your first two points

A pull request is a proposal: here is my change, please take it. To make one you need Git, Node.js 22 and Python 3 on your computer.

1. Press **Fork** on the project's page. That gives you a copy of your own, and one point.
2. Fetch the copy and look at the page. Put your user name in the first line.

```sh
git clone https://github.com/YOUR-NAME/playground && cd playground
make
```

3. Open `http://localhost:8000`. The text comes from one file, `napoleon.omd`. Change something in it.
4. Before you send anything, ask the checks what they think.

```sh
python3 scripts/conventions.py --local
```

Here is that command on a careless first try, then on the repaired one.

```terminal
playground-caught
```

Notice that each complaint comes with its cure. The first run says what is wrong with the branch and the message, and then gives the command that repairs them. That is the lesson, and it arrives while you still remember what you did. After your first `make`, Git goes further and refuses a badly written message at once. When you open the pull request, send it to `develop` and write `Closes #` and the number of an issue in the description, or you will be caught again.

![A chapter of the Napoleon page, with a green box about the Civil Code, a panel of old French law and six small cards.](playground-page.webp "What you are editing. The page is built from one text file by our own Markdown engine.")

## A game that is hard to cheat

Give people points and somebody will write 200 comments. So most actions stop paying after a while: five issues, ten comments, five reviews of other people's work. Merged work, accepted answers and holes in the checks have no limit.

```numbers
2 | points when a check catches you
5 | points for turning red into green
10 | points for a change that is accepted
15 | points for a hole in the checks
```

The scoreboard itself is an issue in the repository, rewritten by a robot a few minutes after each action. The robot keeps no notes. At every run it asks GitHub for everything that ever happened in the repository and counts again from zero. There is no file of scores to edit, so there is nothing to forge.

Teachers and robots do not play. If you comment three times in the same conversation, it counts once. Reviewing your own work counts for nothing. The script tests these rules on a small made-up repository:

```sh
python3 scripts/game.py --self-test
```

We ran it, and it passed its four checks.

## What the checks look at

One checks form: the name of the branch, where it goes, and the shape of each message. Another reads the README like a strict teacher. According to the project, it looks at spelling, grammar, language and rude words. The rules it follows are always taken from the original repository and never from your copy, so you cannot switch the teacher off in the same change that annoys it.

## Before you borrow it for your own class

Ask first: the licence keeps all rights reserved and gives no permission to copy or change the project. The messages are in English although the lessons are in Spanish. The full set of checks, `make check`, also needs Java, Python 3.12 and pipx. We ran the convention check, the build and the self-test, but not the README teacher.

The first time you send a change, an organiser must press a button before the checks may run. And an accepted change reaches the published page only with the next release. We took these pictures from an earlier version, because by the time we looked, somebody had given Napoleon a new first name.
