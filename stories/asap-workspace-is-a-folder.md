---
title: "Your workspace is a folder"
description: "ASAP looks like a big online workspace. Open its folder and you find plain text files that every other program on your computer can read."
project: asap
label: ASAP
date: 2026-12-30
cover: asap-film-cover.webp
alt: "Two cartoon gloves hold up a window of ASAP. It shows a page called Garden plan, with a drawn garden at sunset as its cover and a list of pages on the left."
clip: asap-loop.mp4
tone: lime
link: https://github.com/Univers42/asap/releases
linkText: Get the app
authors: univers42
tags: [apps]
---
Think of the place where you keep your notes. Now imagine that the company behind it closes on Friday. What do you have on Saturday?

With most online workspaces the answer is an export: a zip file, half your links broken, and no program that opens it the way it was.

ASAP Local starts from the other end. Every page is a text file, in a folder that you choose. The app is a good way to look at that folder. It is not the only way.

```video
asap-film.mp4 | A film of 45 seconds, without sound. Notes about one plan are lost in email, chat and photos, until two cartoon hands clap them together and drop them in a folder. The folder opens into ASAP. Boxes are ticked, a note is added with the slash menu, a search finds a recipe, and a card is dragged to done. The same jobs appear in a calendar and in a table. A garden is drawn on a whiteboard, and 26 pages turn into a circle of links. Then a text file and its page stand side by side: a change in the file shows on the page, and a tick on the page shows in the file. The page tries on six colour themes, and the last card says: ASAP, your workspace is a folder, get the app.
0:00 | Where is the plan?
0:04 | Write it down
0:11 | Find any page
0:14 | One list, three views
0:20 | Draw it out
0:25 | Every link on a map
0:29 | The page is a text file
0:37 | Six sets of colours
```

What you see inside the windows is the real app, version 0.6.117, on a Mac. The garden and its people are invented. The hands, the captions, the moving camera and the card that follows the hand are ours. So is the panel with the text file, which shows the text of the file from that moment. We cut the waiting.

```situation
You have | The plan of a shared garden, a watering list, and 13 more pages that point at each other.
You do | Write in ASAP, and put the folder wherever you already keep things safe.
You get | A real workspace today, and readable text files on the day you stop using it.
```

## Two programs, one page

On the left, ASAP. On the right, an ordinary terminal in the same folder. We add a line to the file and the page shows it. We tick a box on the page and the file has it. Nobody pressed "save" or "refresh".

```video
asap-two-ways.mp4 | ASAP and a terminal next to each other. A line added in the terminal appears on the page, and a box ticked on the page changes the file.
0:00 | The terminal adds Sunday
0:09 | The app ticks Monday
0:12 | The file knows it
0:15 | The terminal adds soup
```

The garden is our example, written for this story. This clip and the pictures below show the same version of the app, 0.6.117, this time on Linux.

> The app is a good way to look at that folder. It is not the only way.

## From nothing to the first page

You need Linux on a normal PC, Windows 10 or 11, or a Mac with Apple silicon.

1. Install the newest release. On macOS and Linux the README gives one line:

```sh
curl -fsSL https://raw.githubusercontent.com/Univers42/asap/main/install.sh | sh
```

On Windows, in PowerShell:

```sh
irm https://raw.githubusercontent.com/Univers42/asap/main/install.ps1 | iex
```

If you prefer to look before you run, take the package from the [release page](https://github.com/Univers42/asap/releases). That is what we did, and its checksum matched the published list.

2. Open the app. In your list of programs it is called osionos. There is no account to create. Your folder is `ASAP/My workspace`, inside Documents, or inside your home folder on a Mac.

3. Press the pencil at the top left for a new page. Type `/` to choose a kind of block, such as a heading, a to-do or a table. Type `[[` and the first letters of a page to link to it.

4. Now look at the folder from outside. The files end in `.omd`, but they are plain text.

```terminal
asap-folder
```

The part between the dashes is a small header: a title, an icon, an identifier. Everything below it is Markdown, the simple notation that many editors know. A yellow note is a line that starts with `> [!💡]`, and a link is the identifier of the other page.

Those last three commands are the reason we like this design. ASAP did not have to build a history of your changes for them to work. Git has done that well for twenty years, and it is happy with text files.

## Find the page about citrus

Press `Ctrl` and `K`, and type a word. The search looks inside the pages too, so "citrus" finds the note about compost and what the worms think of lemons.

![The search window of ASAP. The word citrus finds the page Compost and shows the sentence around it.](asap-search.webp "The result shows the sentence, so you know why the page is there.")

## See what belongs together

Because links are part of the text, the app can draw them. It calls this view Second Brain. Our 15 pages have 35 links, and at the edges you find the pages that almost nobody mentions.

![The links between 15 pages drawn as a network, first flat and then in three dimensions, turned with the mouse.](asap-graph.mp4 "Choose another shape, turn it, or type a few letters to find a page in it.")

The dots are not decoration. In our garden, the seed swap touches five other pages, and the tool shed only two.

## Code next to the plan

Folders with code open in the same window. "Open folder" shows the files of a project under your pages, and a click opens one in an editor with colours and line numbers. A split puts it beside the page that explains it.

![A page with a garden plan on the left, and a small Python program about the moon on the right, in the same window.](asap-code.webp "The plan on the left is a page of the workspace. The program on the right is a file from another folder.")

## The other ASAP

There is a second edition, for teams, and it is a much bigger machine. It adds accounts, chat, several people writing in the same page, mail and a calendar. It runs on [grobase](/stories/grobase-seven-megabytes/), our own backend.

Its README asks for Docker, 8 GB of memory and 30 GB of disk, and one long `make all`. We did not run that edition for this story, so everything you see here is the small one. The two share the same editor.

## What to know before you move in

- **Boards are not files yet.** We made a board, gave it a card and looked in the folder. The board has a file, but its cards stayed in the app's private storage. The project's own design says each row should become a file. Until it does, keep important things in pages. Drawings do better: each whiteboard is a file, in a hidden folder called `.whiteboards`.
- **The header grows.** After you edit a page in the app, the header also lists an identifier for every block. When a page holds something that Markdown cannot say, such as a colour, the header keeps a full copy in the app's own format too, with a check that tells it when somebody changed the text outside. It is harmless, and it is not pretty in a diff.
- **Links by hand are hard.** A link holds an identifier like `b6d6775f` and more. The app writes it for you. In another editor you have to copy it.
- **The builds are not signed.** Your system may warn you. The release page explains how to check where a file comes from.
- **Not in the small edition:** sharing with other people, and a version for Macs with Intel chips.

Start with a folder you can afford to play with. Write three pages, link them, close the app, and open the files in the plainest editor you have. That is the whole promise, and you can check it in five minutes.
