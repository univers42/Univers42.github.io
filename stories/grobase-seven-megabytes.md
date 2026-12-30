---
title: "A backend smaller than a holiday photo"
description: "Accounts, private rows and live updates in one file of 7 MB. We built the smallest edition of grobase, moved it, and timed its return."
project: grobase
label: grobase
date: 2026-12-30
cover: art:number
number: "7 MB"
clip: grobase-admin.mp4
tone: coral
link: https://github.com/Univers42/grobase
linkText: Get the source
authors: univers42
tags: [infra]
---
You have an idea for a small app. A list that three friends share, say. The screens take an evening. Then come the questions that every app asks: who are you, what is yours, and who else needs to hear that you changed it?

The code that answers them is called a backend, and it often weighs more than the app. A database here, an account service there, a third thing for live updates, and a rented computer to keep them all awake.

grobase is our own backend, and it comes in many sizes. The largest is a platform for many customers. The smallest is one file of 7 megabytes, called `binocle-one`, and that is the one we took apart for this story.

```situation
You have | A small app with no server, and friends who should not read each other's notes.
You do | Start one file on any Linux machine, and send it questions over HTTP.
You get | Accounts, private rows, live updates and an administration page, all from that file.
```

## Two people, one table

This is the whole thing at work. An administrator makes a table. Nora and Tariq sign up. Nora adds a plant, and then both of them ask exactly the same question.

```terminal
grobase-two-people
```

Tariq gets an empty list. Nobody wrote a rule for that. When Nora added her plant, the backend put her identity in the column `owner_id`, and from then on it adds "and only mine" to every question she or anybody else asks.

> Nora and Tariq ask the same question, and only one of them gets a plant.

That is the part worth having in one place. An app with ten screens has ten chances to forget the filter. Here the app cannot forget it, because the app never had it.

```numbers
7 MB | the complete program, built by us
6 MB | of memory while it waits for work
6 ms | from starting it to its first answer
```

## Start it yourself

You need Docker and `git`. On a normal Linux PC there is a short way, if you also have `make`: `make one-up` builds the edition as an image and runs it on port 8091.

Our laptop has another kind of processor, so we built the program directly, in a Rust container. It took just under five minutes.

```sh
git clone https://github.com/Univers42/grobase
cd grobase
docker run -it --rm -p 8090:8090 -v "$PWD/src/data-plane-router":/src:ro rust:1.96-alpine sh
```

Then, inside the container:

```sh
apk add musl-dev gcc make
cp -r /src /build && cd /build
cargo build --profile nano -p data-plane-server --bin data-plane-router --no-default-features --features one
DATA_PLANE_ROUTER_PORT=8090 ./target/nano/data-plane-router
```

The first start prints an administrator key, once. Copy it. Then open `http://localhost:8090/_/`, paste the key, and you are in. This container is only for trying: when you leave it, its data goes with it.

## The page for the person in charge

The administration page lives in the same file. In this clip we make a table called `harvest`, then listen while Nora and Tariq write to it from their own accounts.

```video
grobase-admin.mp4 | The administration page. A table is created by hand, new rows are announced as they arrive, and the last page lists the rows of both people.
0:00 | Making a table
0:11 | Listening to changes
0:15 | Reading every row
```

The middle part is the interesting one. Those lines are not refreshed by the page. The backend announces each change, and an app can listen in the same way. A signed-in person hears only about their own rows: the list on your phone changes when you edit it on your laptop.

The last page shows the rows of both people at once. Only the administrator can do that, and only through a separate door. Even the administrator's key sees nothing through the normal one unless the row is its own.

## Moving house

Everything this edition knows is in one folder. It is called `nano_data`, unless you name another in `NANO_DATA_DIR`. To move it, stop the program, copy the folder and start again somewhere else.

```terminal
grobase-move
```

The account still exists, the password still works, and the broad beans are where they were. The same three steps make a backup.

## One building, many floors

Inside, the small edition is the large one with most of the rooms closed. Both use the same program for data, written in Rust. For the small edition, the build leaves out seven of the eight database drivers and keeps SQLite, a database that lives in ordinary files. The parts that check accounts move into the same program, so nothing has to travel over a network.

The large editions go the other way. According to the project's documentation, they start around 460 MB of memory, with PostgreSQL and a gateway in front, and grow to about 3.5 GB with more kinds of database, file storage and monitoring. The documentation also describes a hosted version with invoices, and team accounts for companies. We did not run those, so take that paragraph as the map and the rest of this story as the visit.

[ASAP](/stories/asap-workspace-is-a-folder/), our workspace, is the largest thing standing on it. Its edition for teams uses grobase for accounts, pages and live editing.

## What we ran into

- **The port.** The quickstart promises port 8090. The bare program answers on 4011 unless you set the port, as in the command above.
- **The numbers drift.** The README says 6.4 MB and 2.2 MB of memory. We measured 7.3 and about 6, on another kind of processor and with newer code. Still small, but not the same.
- **No ready download.** This repository publishes no finished programs yet. You build it, or you use Docker.
- **It keeps one house, not a town.** One file, one machine, one folder. When that is too small, the larger editions speak the same language for data.

The core is free software under the AGPL licence: run a changed version for other people and you share your changes. So the next time an idea for a small app arrives in the evening, the backend can be there before the coffee. Then the hard part is the app again.
