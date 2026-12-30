---
title: "The hand that draws may not hold the red pen"
description: "Ask an AI to build a website and it will tell you the result looks great. DEOS makes it take a picture, then lets somebody else give the marks."
project: deos
label: DEOS
date: 2026-12-30
cover: deos-glasses.webp
alt: Three glasses of wine on a bar at night, each darker than the last, with candles between them.
clip: deos-verre.mp4
tone: coral
link: https://github.com/Univers42/deos
linkText: DEOS on GitHub
authors: univers42
tags: [web]
---

Ask a coding assistant for a website and, ten minutes later, it says that the page is finished, modern and elegant. Often it has not looked. It has written the code, read the code again, and liked it.

DEOS, short for Design Engineering OS, starts from that small dishonesty. It is a workspace that you give to a coding agent, and it has two rules that matter more than the rest. Nobody may say "done" about a page that has not been photographed since its last change. And whoever built the page does not give it a mark.

```situation
You have | A small business to put online, and an assistant that calls everything it makes beautiful.
You do | Start the site with `deos new`, answer its questions, and let the assistant build it.
You get | Pictures of the page at five sizes, a list of what is wrong, and a mark with its reasons.
```

This is one of the pages that came out of it. Verre is a wine bar in Marseille that does not exist, made to show the method. Every picture on the site is a computer render or a calculation.

```video
deos-verre.mp4 | The Verre home page scrolls down to a bar at night. Six glasses pass by candlelight, from nearly clear to almost black.
0:00 | The first screen
0:04 | The palest wine
0:09 | A rosé, copper by candlelight
0:12 | The darkest of the six
```

Under each glass, a line says how much of the candle comes through: 93% for the first wine, 8% for the last. The site's own tests check that these figures match the data the wine was drawn from.

## Doors that close again

Work on a site goes through five doors: discovery, direction, system, build, ship. Behind the first there is an interview. DEOS keeps 256 questions about your business, your readers and your taste, and asks the ones that fit the depth you chose. Then come the references, then three different directions for the same page, of which one survives.

```gallery
deos-coffee-a.webp | A pale page with a glass and steel coffee maker, a measured height beside it, and a heavy black headline. | Riser, an imaginary coffee maker. Direction A measures everything. It won.
deos-coffee-b.webp | The same coffee maker on a beige page with a warm serif headline and a choice of woods. | Direction B sells it as furniture.
deos-coffee-c.webp | The same coffee maker on a black page under huge capitals that say Watch it rise. | Direction C is a dark kitchen. Its rising coffee was kept, its darkness was not.
```

When a document is approved, DEOS stores a fingerprint of it, a long number computed from every character of the file. Change a word and the fingerprint no longer matches, so the approval is gone. We tried it on the coffee maker.

```terminal
deos-gates
```

An agent cannot quietly rewrite the plan to match what it built. It has to come back and ask.

## Try it yourself

You need Node.js 22.18 or later, git, and room for a browser. We ran every command below in a Linux container.

```sh
git clone https://github.com/Univers42/deos && cd deos
npm ci
npx playwright install chromium
bin/deos doctor
bin/deos new my-site
bin/deos gate my-site discovery
```

`doctor` lists what is missing on your machine, and what each thing would be used for. `new` makes a folder with 13 empty documents and the interview. `gate` tells you which questions still stand between you and the next step. From there, Claude Code can run the steps by name (`/discovery`, `/creative-direction`, `/build-website`). Another agent can follow `AGENTS.md` and call the same commands.

To see the checks without building anything, serve one of the example sites and verify it:

```sh
bin/deos serve verre --dir .
# in a second terminal
bin/deos verify verre --pages /
```

A real browser opens the page at five sizes, follows its links, walks through it with the keyboard, tries the mobile menu, checks that a form with required fields refuses to go out empty, and checks that motion stops for people who asked for less of it. It leaves this sheet behind:

![Small pictures of the Verre home page in five columns, from a wide desktop screen to a small phone.](deos-five-widths.webp "The contact sheet of our own run. Desktop and laptop, then a tablet, then two phones.")

## A blank is not a pass

Our run found nothing broken, and one picture that is too small for a tablet. Then we asked for the mark.

```terminal
deos-verify
```

31.5 out of 100. The page did well on everything that was measured, but no critic had looked at it, and the speed and build checks had not been run. So two thirds of the marks were missing. DEOS wrote SKIP on each of those lines and gave no points for them.

> A check that did not run is a hole in the result, and the hole stays visible.

The critic is a second agent, with its own memory and no permission to edit the site. It gets the pictures and the art direction, and it has rules of its own. It must point at a picture for every mark. It must find at least three faults. If it gives 8 or more, it has to say what keeps the page from a 10. If it gives 4 or less, it has to name the fault.

The marks below are real. They were given to Atelier North, an imaginary architecture studio, and the page runs the same scoring code as DEOS. Try to talk it into a better result.

```demo
deos | Give the marks yourself | Move the marks and tick the boxes. Some choices make the total fall, and some make DEOS refuse the review.
```

Art direction, originality and typography must each reach 6, and composition 5. A page that is fast, accessible and dull fails, whatever its total.

That critic did not flatter Atelier North. It wrote that a sequence meant to show the light from morning to dusk "loses its morning", because the first 60% of the frames hardly change. It also said that the fir trees look like cones. It added a list of 11 things to leave alone, which may be the most useful part: an agent asked to improve a page tends to improve the good bits too.

## What it will not make up

![The Visit page of Verre. The address and the phone number are yellow notes that say placeholder, owner: client.](deos-placeholder.webp "The address is unknown, so the page says so, in yellow.")

Agents fill silence. Asked for a contact page, they will invent a street. DEOS tells them to leave a visible note instead, saying who has to fill it in. Its brief for Verre also forbids invented reviews, prizes and customer counts.

## What to know before you trust it

The critic is a language model too. It judges from pictures, with examples to calibrate it, and it can be wrong; above 85 points the scorecard itself asks for a human eye.

On the example sites, most approvals were signed by the agent, with a note that a person had delegated them. The fingerprint proves that a text did not change after it was approved. It cannot prove that somebody read it.

The rule about photographs is a hook in Claude Code: it stops the agent once and tells it to look. Other agents only have the written rule.

None of the four sites in the repository is finished by the project's own standard. The last door, ship, is closed on all of them, and Atelier North's 78.8 still carries the word "Incomplete", because one check worth six points was never run.
