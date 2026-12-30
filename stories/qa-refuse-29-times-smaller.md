---
title: "Refuse is 29 times smaller"
description: "Two inspectors look at the same web page. One cares about your privacy, the other about your eyes. Both are told not to say “done” without a number."
project: agent_qa_gdpr
label: QA inspectors
date: 2026-12-30
cover: qa-refuse-cover.webp
alt: "A cookie banner in close-up. A huge button says Accept all. Next to it, in small pale letters, there is a link that says refuse."
tone: lime
link: https://github.com/Univers42/agent_qa_gdpr
linkText: Get the privacy inspector
authors: univers42
tags: [ai]
---
You have seen this banner. One large blue button to accept, and beside it, if you look for it, one pale little word: "refuse".

Everybody can see that it is unfair. But "unfair" is an opinion, and opinions lose meetings. So we measured it. The button for yes is 29 times larger than the link for no. The word "refuse" has a contrast of 1.92 to 1 against its background, and a comfortable minimum for reading is 4.5.

The page is a test page of ours, called Bad shop, and it is bad on purpose. Two of our projects inspect pages like this one. The first knows the rules about personal data and cookies. The second knows the rules that make a page usable for people who see badly, or who use a keyboard and no mouse. They are kits for an AI agent: a method, a set of measuring tools, and a leash.

```situation
You have | A website that goes online on Monday, and nobody who has read the rules.
You do | Run the tools on your pages, or let an AI agent work with the kit.
You get | A list of facts: which cookie, which element, which value, and what is still for a person to decide.
```

## Two inspectors, one shop

The privacy inspector opens the page with a browser that has never been anywhere. It notes what the page stores before you have said anything, and whom it contacts. Then it starts again and refuses. Then again, and accepts. Finally it looks for a way to change its mind.

The other inspector takes two photographs of the page, one as it is and one with all the letters made invisible. The points that differ are the letters. What lies under them is their real background, even when that is a photo or a gradient. From there, contrast is arithmetic.

```terminal
qa-two-inspectors
```

Read the first list slowly. The shop stores a visitor number before any choice, for 400 days. It asks another host for a script, and that script draws a hidden picture to recognise your computer. After "accept" there is no way back. Both inspectors, each with its own method, arrive at the same tiny word: 1.92.

Then we repaired the page by hand and sent them in again. Same tools, other numbers.

```compare
qa-shop-bad.webp | The shop before: a ticked marketing box, a question about health, a large Accept all button and a small pale link that says refuse. | Before
qa-shop-fair.webp | The shop after: an unticked box, links to the privacy notice, a Cookie choices button, and two buttons of the same size, Accept all and Refuse all. | After
```

## The leash

An AI agent is quick, polite and very willing to tell you that the work is finished. That is the problem these kits were made for.

They are written for Claude Code, which can run small programs of yours at certain moments. One of them runs when the agent wants to end its turn. It reads the record of the session. If a page was changed and a measurement is missing, the agent is sent back to work, once. If it stops a second time, it may go. We fed it a record by hand:

```terminal
qa-not-done
```

> The first "done" without a measurement is sent back.

Another small program looks at every file the agent has just edited, and mentions what it finds: a tracker, an address in a log, an image without a description. It does not block. It leaves a remark in the margin.

## Use them on your own page

You do not need an AI for the measuring. You need Node.js 24 and a copy of Chrome or Chromium. Start your site on your own computer, then:

```sh
git clone https://github.com/Univers42/agent_qa_gdpr && cd agent_qa_gdpr
npm ci --ignore-scripts
export CHROME_PATH=/usr/bin/chromium
node tools/consent.mjs --base http://127.0.0.1:4400/ --pages index,contact --out out
node tools/forms.mjs --base http://127.0.0.1:4400/ --pages index,contact --out out
```

`--pages index,contact` means `index.html` and `contact.html`. Every tool prints a short table and writes the full evidence to a file in `out`. `forms.mjs` finds the ticked box and the health question of Bad shop in about three seconds.

The kit for accessibility works in the same way:

```sh
git clone https://github.com/Univers42/agent_qa_accessibility && cd agent_qa_accessibility
npm ci --ignore-scripts
node tools/contrast.mjs --base http://127.0.0.1:4400/ --pages index --out out
node tools/keyboard.mjs --base http://127.0.0.1:4400/ --pages index --out out
node tools/audit.mjs --base http://127.0.0.1:4400/ --pages index --out out
```

`keyboard.mjs` walks through the page with the Tab key alone and reports traps and invisible focus. `audit.mjs` asks three well-known rule checkers and puts their answers side by side. It also checks the HTML itself, and for that it needs Java. Without Java, the `nu-errors` column says 0 because nothing was checked. To let an agent do the walking, open the folder in Claude Code and tell it which site to look at. Its method is written down in `AGENTS.md`, and you can read it too.

Inspect your own sites, or those you were asked to inspect.

## Who inspects the inspectors?

A tool that finds nothing may be pleased or blind. So the privacy kit carries pages with planted faults, Bad shop among them, and a clean page beside them. Its test opens them all in a real browser. It must catch every fault, and it must stay quiet about the clean page. All six tests passed here.

The accessibility kit has no such planted page yet. That is the first thing we would add.

## What a machine cannot sign

Neither kit will tell you that a site is legal. The rules for the agent forbid it to write "compliant" while a single point is open. A machine can see that a description of a picture exists. It cannot know if the description is true. It can count the days of a cookie, and not ask why you want it.

And the leash is short, but it is only a leash. It looks for the names of the measuring tools in the record, and it asks once. Whether anybody understood the numbers is still up to us.
