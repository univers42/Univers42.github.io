---
title: "Nobody pressed refresh"
description: "Somebody types one line into a database, and a card appears in every open browser. The page never asked. It was told."
project: realtime-agnostic
label: Realtime
date: 2026-12-30
cover: realtime-cover.webp
alt: "Two browsers side by side with the same smiling face made of yellow squares. In the right one, a small red pointer called alice is still drawing."
clip: realtime-two.mp4
tone: coral
link: https://github.com/Univers42/realtime-agnostic
linkText: Get the source
authors: univers42
tags: [networks]
---
The face on the left was drawn by Alice. The face on the right is what Bob saw, in another browser, while she was drawing it.

Most pages cannot do this. A web page asks a question, gets an answer and falls silent. If the answer changes a second later, the page does not know. The usual cure is to ask again every few seconds, and nearly every time the reply is "nothing new".

This project turns the arrow around. The page says once what it cares about. From then on, it is told.

```situation
You have | A board that five people keep open, and changes that only show after a refresh.
You do | Put this server between your database and the pages, and subscribe to `pg/cards/**`.
You get | Every change to a card on every screen, whoever made it and however they made it.
```

## One line of SQL, two screens

Both windows below are open on SyncSpace, the example application in the repository. Nobody touches them at first. At the bottom, we type into the database itself, as a colleague with a terminal would.

```video
realtime-two.mp4 | Two browsers side by side. A line of SQL adds a card to both. Another line moves it. Then a chat message and a drawing travel from Alice to Bob.
0:00 | A card is written in SQL
0:03 | The same card is moved
0:06 | A chat message
0:07 | Alice draws, Bob watches
```

The card appears although no page was involved in creating it. That is the difference between an application that announces its own changes and one that listens to the database. A script at night, a repair by hand, another program: they all count.

## Three ways in, one way out

Inside there is a sorting office. Letters come in from several places, each with an address such as `pg/cards/inserted`. Readers leave a note with the addresses they want, and a `**` stands for "everything below here".

The office does not know what a card is, or a database. That is the "agnostic" in the name. It receives messages from three kinds of sender:

- **PostgreSQL.** A small trigger inside the database calls out after every change, and the server listens.
- **MongoDB.** It keeps a running list of its own changes, and the server follows it.
- **Anybody else**, with an ordinary web request or over an open connection. Alice's pixels travel like this and never touch a database.

Here are two readers. The first wants everything about our database, the second only deletions. `listen.py` is a script of ten lines that we wrote for this recording.

```terminal
realtime-taps
```

The second reader stays silent until the last line. It did not receive the other messages and throw them away. They were never sent to it.

In the example application, the button with the magnifying glass opens a window on the sorting office. Each message has a label that says where it came from.

![The example application with its debug panel open. The list shows an insertion from MongoDB, one from PostgreSQL and several subscriptions.](realtime-debug.webp "MONGO, PG, BUS: three origins, one stream.")

## Try it with no database at all

This is the shortest way to a first result. You need Rust, 1.89 or later, and some patience for the first build.

```sh
git clone https://github.com/Univers42/realtime-agnostic && cd realtime-agnostic
cargo build --release --bin realtime-server
REALTIME_PORT=4000 REALTIME_STATIC_DIR=sandbox/static ./target/release/realtime-server
```

Open `http://localhost:4000` in two windows and choose a different name in each. Now draw on the pixel wall or the whiteboard, and look at the other window.

![Bob's screen. A green rectangle, a yellow arrow, a blue ellipse and a pink wave, with a small red pointer called alice at the end of the wave.](realtime-board.webp "Bob's screen. Alice is drawing the wave.")

You can also speak to it from a terminal. This posts a letter to `shop/orders`, and everybody who subscribed to `shop/**` receives it:

```sh
curl localhost:4000/v1/publish -H 'content-type: application/json' \
  -d '{"topic":"shop/orders","event_type":"created","payload":{"title":"two coffees"}}'
```

> The page says once what it cares about. From then on, it is told.

## Then add the databases

`sandbox/docker-compose.yml` describes the whole example, with PostgreSQL and MongoDB. For the clip we started the same parts by hand. As published today, there is a stone in the road: `postgres-init.sql` and `postgres-seed.sql` in `sandbox/db` begin with a decorative header of 11 lines that start with `#`. SQL does not know that sign, so PostgreSQL stops at line one. Delete those lines in both files before the first start, and choose a `POSTGRES_PASSWORD` in `sandbox/.env`.

How fast is it? The sample chat in the screenshots talks about 50 milliseconds, and that is only sample text. Our own measurement is modest: with 300 readers connected, on a computer busy with other work, one message had reached all of them after 262 milliseconds.

## Before you use it for real

- It lets everybody in. The default setting accepts any visitor, and the server prints a warning about it at every start. Signed tokens (JWT) are supported, so switch them on. They guard the open connections only. The web address `/v1/publish` still takes a message from anybody, so keep it behind your own server.
- Everything lives in the memory of one process, so two servers do not share their messages. The code also has a bridge that carries chat messages through an IRC server, [such as ours](/stories/ft-irc-one-waiter/). We have not tested it for this article.
- A PostgreSQL notification must stay under 8,000 bytes, and the example's trigger puts the whole row inside. For long texts, send the number of the row and let the page fetch the rest.
- In the example, Bob does not see that Alice was there before him. He only learns about people who arrive later.

The last one is a good first job for somebody new. The server can already say who is here: a page announces itself with a `TRACK` message, and anybody can ask at `/v1/presence`. The example page does not use it yet.
