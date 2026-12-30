---
title: "The server room with a cat in it"
description: "Inception is a website spread over ten sealed boxes. Its lab draws the traffic between them as a tiny room, and its characters react to what really happens."
project: Inception
label: Inception
date: 2026-12-30
cover: inception-room.webp
alt: "A pixel drawing of a machine room: six server cabinets, small coloured characters in front of them, and one of them crossing its arms under a sign that reads 429."
clip: inception-room-live.mp4
tone: violet
link: https://github.com/Univers42/Inception
linkText: Get the source
authors: univers42
tags: [infra]
---
Open a website and a dozen programs may work for you: one answers the door, one builds the page, one keeps the data. When it goes well you see none of them. When it goes badly, you see none of them either.

Inception puts them in a room and lets you watch.

```situation
You have | A website made of several programs, and no idea which one is busy.
You do | Start the stack with Docker and open its lab page.
You get | A small room where the dots, the lights and the errands come from real requests.
```

## Who lives there

Each cabinet is one service, running alone in a container: a sealed box with only the files it needs. Nginx answers the door. WordPress builds pages. MariaDB stores them on disk, and Redis remembers recent answers so MariaDB can rest. Two more run the lab itself: its site, and the API, the program other pages ask for data.

Each has a character. When an answer is missing from Redis, the pink one runs to Redis, finds nothing, walks on to MariaDB, and comes back with a crate. When a query is slow, the sea lion on top of MariaDB ducks under a puff of smoke.

```demo
machine-room | Run the room yourself | Press a button to send work into the room, or a cabinet to send a parcel. The drawing and its rules are the project's own code. The requests are made up by this page, because no server is behind it.
```

Leave it alone for 20 seconds. Someone goes for coffee, the imp on Redis falls asleep, or the cat crosses. The cat is not a service.

Here is the same room connected to the real thing. We started the stack on a laptop and sent it a few thousand requests.

```video
inception-room-live.mp4 | The machine room while real requests go through it. Dots run along the cable under the floor, and the characters react.
0:00 | The pink one comes back from an errand
0:02 | A crowd of requests arrives
0:07 | Somebody signs the guestbook, and a note goes on the board
0:17 | Too many requests: the API refuses, arms crossed
```

The number in the bubble, 429, is the code a web server sends to say "too many requests, slow down".

## Start it

You need Linux on an Intel or AMD processor, a recent Docker (with Compose 2.24.4 or newer), `make`, `curl` and `openssl`.

The project was written for one person's machine, and that person's login and folders are its defaults. These commands use yours instead. The project also runs on our own shell, `hellish`, and refuses to start without it. The second command downloads it and checks it, and the third one tells `make` to use it. The `cp` line takes an example file from the repository that moves everything to free ports.

```sh
git clone https://github.com/Univers42/Inception.git && cd Inception
make hellish-fetch SCRIPT_SH=/bin/bash
export SCRIPT_SH=$PWD/srcs/shell/hellish
make setup LOGIN=visitor DATA_DIR=$HOME/inception-data
cp srcs/docker-compose.local.yml.example srcs/docker-compose.local.yml
export INCEPTION_DATA_DIR=$HOME/inception-data
docker compose -f srcs/docker-compose.yml -f srcs/docker-compose.local.yml up -d --build
```

The setup step invents random passwords, creates a certificate and prepares the folders. The last command builds every image from the same small Linux, Alpine, and starts them. We used our own port numbers and left out two optional services, a file server and a database viewer. The other eight all reported that they were healthy.

The address below exists only on your computer. If the setup step could not add it to the file `/etc/hosts`, it printed the line that you must add. Then open `https://visitor.42.fr:9443/lab/`. Your browser will warn you, because the certificate was signed by your own computer and nobody else knows it.

## Send a parcel

The lab has more than the room. On its departures board, a parcel leaves one container for another, boards, flies, and lands three minutes later. Each is a real row in the database, moved along by a task that runs every minute.

![A departures board like the ones in airports, listing parcels that travel between the containers with their origin, destination and state.](inception-flights.webp "The departures board. You may send ten parcels a minute, then the API refuses.")

A new parcel shows up in the room too, as a box on the cable.

There is a third way in, for people who prefer to walk. A page called "Go deeper" turns the stack into a place. You scroll down from a city street at the front door to the sea where the data is kept.

```video
inception-descent.mp4 | A walk through three levels: a city at night, a green corridor, and a quiet shore. We cut the way between the levels, and blurred one line that shows a folder name.
0:00 | The street, where every request arrives
0:08 | The corridor, where pages are built
0:11 | The shore, where the data sleeps
```

## Lose everything on purpose

Any box here can be thrown away and built again, except for what is inside the database and the files that people upload. One container has a single job: copy the database every six hours, check that the copy opens, and keep the seven newest. The uploaded files are not in that copy.

We tested it the hard way. We deleted every page of the site and asked for them back.

```terminal
inception-restore
```

> A backup that nobody has restored is only a hope.

## One door

Only Nginx can be reached for the main site. WordPress and MariaDB have no door to the outside, and the passwords are files that the containers read, so they do not appear in the settings.

It is a school subject, and it stays one: a stack for one machine, with no second copy to take over if that machine stops. We did not run its own test suite either, because it needs full control of Docker and we were on a shared computer. If you want it to tell you what is broken, the command is below. Type it in the same terminal, so that it finds the shell again:

```sh
make test
```
