---
title: "Next door, and out of reach"
description: "Two computers, addresses four numbers apart, and they cannot talk. Packet Gateway sends a packet between them and shows which rule stopped it."
project: audit_network
label: Packet Gateway
date: 2026-12-30
cover: packet-gateway-cover.webp
alt: "The Packet Gateway console. A packet has stopped at the last of six gates, between host A and host B, above the words 403 different subnet."
clip: packet-gateway.mp4
tone: ink
link: https://github.com/Univers42/audit_network
linkText: Get the source
authors: univers42
tags: [networks]
---
One computer has the address 10.0.0.1. The other one has 10.0.0.5. Same cable, same table. You send a message from the first to the second, and nothing comes back.

No light turns red. No window opens. A network that refuses to work rarely says why, and that silence is what makes networks hard to learn.

Packet Gateway breaks the silence. You type two addresses, press a button, and a packet leaves. It goes through six gates. Each one lights up, and the one that stops it gives its reason in a sentence.

```situation
You have | An exercise with two machines, two masks and no idea why they ignore each other.
You do | Type both addresses in Packet Gateway and press **Send packet**.
You get | The one rule that stopped them, and the arithmetic behind it.
```

## Try to deliver a packet

The checks below are the project's own code, running in this page. Only the interface is made for the article. Start with the two neighbours, then move the mask one step to the left.

```demo
packet-gateway | Can these two computers talk? | Press an example, change an address, or slide the mask, and watch where the packet stops.
```

## The street and the house number

An address like 10.0.0.5 looks like four numbers. For a computer it is one, 32 bits long. The first part names a street and the rest is a house number. The mask says where the street name ends.

With a mask of /30, the street name takes 30 bits. That leaves two bits for the houses, so a street has four numbers, and the first and the last are reserved. In that world 10.0.0.1 and 10.0.0.5 are on different streets. Slide the mask to /29 and the streets double in length. Now they are neighbours, although neither address changed.

> Neither address changed. Only the length of the street did.

The computer finds the street with a single operation. It lays the mask over the address and keeps the bits where the mask has a one. Click a gate in Packet Gateway and you see that operation written out, bit by bit, for your own two machines.

![The console with the arithmetic open. The address and mask of both hosts are written in binary, and the two results differ: 10.0.0.0 against 10.0.0.4.](packet-gateway-math.webp "Gate 5, opened. The two last lines are the whole problem.")

## Six gates, in order

1. **Is the source an address?** Four numbers, none above 255.
2. **Is its mask a mask?** It must be ones, then zeros. 255.0.255.0 has a hole in it and means nothing.
3. **Can a machine have that address?** The first address of a street is the name of the street. The last one means everybody.
4. **The same three questions for the destination.**
5. **Are they on the same street, seen from both sides?** With two different masks, A can believe that B is a neighbour while B believes the opposite. The message arrives and the answer gets lost.
6. **If not, is there a router, and can each side reach its own?** A router outside your street is no help. You would need a router to get to it.

The packet stops at the first gate that says no. When it gets through, it also makes the trip back, because a conversation needs both directions.

```video
packet-gateway.mp4 | The real console. A packet is stopped at the sixth gate, then the mask is changed and the packet passes, then another one crosses a router.
0:00 | Two neighbours, blocked
0:04 | One bit less in the mask
0:12 | Through a router
```

The verdicts borrow the style of web errors: `403 DIFFERENT SUBNET`, `422 INVALID SOURCE MASK`, `502 BAD GATEWAY`. Real networks do not send these. They are there because a name is easier to remember than a paragraph.

## Run it yourself

You need Docker and nothing else.

```sh
git clone https://github.com/Univers42/audit_network && cd audit_network
docker build -t packet-gateway .
docker run --rm -p 8090:80 packet-gateway
```

Open `http://localhost:8090`. Eight buttons load ready-made cases, six classic mistakes and two that work, and it is worth guessing the gate before you press. **Show the math** keeps the bits on screen while you type.

The build runs the project's 41 tests first. If the arithmetic is wrong, there is no console. And once the page is open it sends nothing anywhere: the packet is an animation, and the answer is calculated in your browser.

## What it leaves out

This is a trainer for NetPractice, a network exercise of the 42 school, and it keeps the simple rules of that exercise. There is one router at most. A /31, which real networks do use between two routers, counts as having no room for anybody.

It also has a blind spot. Give both computers the same address and it answers `200 REACHED`. On a real network that is one of the classic ways to lose an afternoon, and it would make a good seventh gate.
