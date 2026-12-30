---
title: "The page that wants to be refused"
description: "Laboratory tests a server from a real browser. One of its two pages plays the stranger, and there a green light means the door stayed shut."
project: laboratory
label: Laboratory
date: 2026-12-30
cover: laboratory-doors.webp
alt: "Five doors of a server in a list. Four say: nothing, refused, the door held. The one in the middle says: let in."
clip: laboratory-stranger.mp4
tone: lime
link: https://github.com/Univers42/laboratory
linkText: Get the source
authors: univers42
tags: [infra]
---
You are signed in to your bank in one tab. In the next tab you open a page with a silly quiz. That page can try to talk to your bank too. Your browser will not let it read the answer, unless the bank keeps a list of sites that may, and the quiz is on it.

If that list is too generous, nothing looks broken. The bank works, the quiz works, and a door is open.

Laboratory is a test bench for servers, and it has a page that plays the quiz.

```situation
You have | A server that should answer your own site and nobody else's.
You do | Open the stranger's page and press "Run all".
You get | A list of your doors, with a red line for each one that let the stranger in.
```

## Green means no

The stranger's page is the same program as the normal test page, served from a second address that the server was never told about. It knocks on 12 doors: the one for signing in, the one for files, the one that hands out keys, and so on.

Everywhere else, a test is green when something works. Here it is green when it fails.

> A red light means somebody was polite to a stranger.

For this recording we wrote a small server of our own and made two mistakes in it on purpose. The page found both. Then we repaired them and ran it again.

```video
laboratory-stranger.mp4 | A test page knocks on 12 doors one after the other. The fourth answers and turns red, then two more tests turn red. On the second run every line and every dot is green.
0:00 | Two mistakes in the server
0:08 | The same server, repaired
```

## The door that no list was guarding

The second mistake in our recording is copied from real life. This bench was built to test our own platform, [grobase](https://github.com/Univers42/grobase), and the project's notes tell what it found in September.

All the ordinary doors refused the stranger, as they should. The live connection did not. That is the one that stays open so that messages arrive without reloading the page, and browsers do not apply the list to it. The server has to look at the visitor's address by itself. Ours did not look, so it let everybody in. Now it can: it checks as soon as you give it a list of addresses.

The notes also say why nobody had seen it. The first version of the page used the normal tests, so a server that was well closed gave twelve red lights. Among twelve reds that meant "all is well", one real problem was easy to miss. Turning the colours round is what made it visible.

## Knock on your own doors

You need git, Docker and Node.js. The full bench wants the private keys of our platform, which you do not have. The stranger's page runs without them.

1. Get the project and build the page:

```sh
git clone https://github.com/Univers42/laboratory.git
cd laboratory
docker build -t laboratory app
```

2. Save this as `try.env`. The third line is the server to test.

```ini
LAB_URL=http://localhost:5180
LAB_HOSTILE_URL=http://localhost:5181
LAB_API_URL=http://localhost:5174
GROBASE_ANON_KEY=pretend
GROBASE_TENANT_KEY=
GROBASE_REALTIME_TOKEN=
WAF_HOST=
```

3. Save this as `doors.js`. It is a server with one careless door: the star means "any site may read this".

```js
require('http').createServer((ask, answer) => {
  if (ask.url.startsWith('/graphql')) {
    answer.setHeader('Access-Control-Allow-Origin', '*');
    answer.setHeader('Access-Control-Allow-Headers', '*');
  }
  answer.end('hello');
}).listen(5174);
```

4. Start both, each in its own terminal:

```sh
node doors.js
```

```sh
docker run --rm -p 5181:80 --env-file try.env laboratory
```

5. Open `http://localhost:5181` and press **Run all**. Eleven doors hold and `graphql` says LET IN. Take the two `setHeader` lines out, start `doors.js` again and press the button again. The whole page turns green.

```compare
laboratory-one-open.webp | A table of 12 doors. The graphql line is red and says: let in, this door is open to any website. | One careless door
laboratory-all-shut.webp | The same table with 12 green lines, under the sentence: all 12 doors refused this origin, that is a pass. | Repaired
```

The 12 addresses are those of our platform. For a server of yours, change the `DOORS` list at the top of `app/src/probes/stranger.tsx`, then build the page again.

## Refused is not the same as unsent

The last test on the page may surprise you. The browser stops the stranger from *reading* the answer. It does not stop every question from being *sent*.

The page sends a small note to the server, without a key, and is told nothing about what happened. In the diary of our little server, the note had arrived. So a server that counts on the browser to keep strangers from writing is making a mistake. It has to refuse them itself.

## On the other page, four people who do not exist

The normal page checks that the platform works, with 16 tests. Some of them need several people at once, so the bench has a cast: Ada, Linus, Grace and Margaret. Each has an account of their own. Ada writes a private note and the test checks that Linus cannot see it. Then both walk into the same room and their pointers have to show up on each other's screen.

![A dark drawing area with two dots named Linus and Ada. Under it, counters: 128 broadcasts, 5 presence frames.](laboratory-together.webp "Linus and Ada in one room. The picture is the project's own, taken against the real platform.")

We could not run this half: it needs our private network. What you read about it here comes from the code and from the project's pictures.

## A light that can be fooled

While we tested, we switched our little server off and pressed the button again. Twelve green lights. A server that is not there also gives the stranger nothing, and the page does not tell the two apart.

So make sure your server answers before you trust the green, and close a door only after you have seen it red once.
