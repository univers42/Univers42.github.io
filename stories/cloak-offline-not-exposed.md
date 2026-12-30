---
title: "Offline, not exposed"
description: "Most privacy tools ask your programs to behave. This one asks the kernel. When something breaks, the internet stops, and your address stays where it is."
project: invisibility-cloak
label: Invisibility cloak
date: 2026-12-30
cover: cloak-offline-cover.webp
alt: "A terminal. A test site first greets the visitor by address. With the cloak on and no relay, the connection fails. With a relay, the site sees another address."
clip: cloak-offline.mp4
tone: lilac
link: https://github.com/Univers42/invisibility-cloak
linkText: Read the manual
authors: univers42
tags: [security]
---
Every website you open learns a number: the address of your connection. It tells roughly where you are, and it ties together visits that have nothing to do with each other.

Tor is the well-known answer. It passes your traffic through three volunteer computers, and the site sees the address of the last one. The usual way to use it is to ask each program, one by one, to please go through Tor. Most do. Then there is the one that forgets: a video call inside the browser, a name lookup, an update that runs at night. It goes out directly, and it does not tell you.

invisibility-cloak does not ask. It changes the rules in the kernel, the part of Linux that every packet has to pass. Whatever Tor can carry is sent to Tor. The rest is dropped.

```situation
You have | A Linux laptop and research to do that nobody should tie to your address.
You do | Switch the whole machine over with `hide global on`.
You get | Everything through Tor, or no connection at all, and no third possibility.
```

## What happens when it breaks

A privacy tool shows its character on the day it fails. If Tor stops at three in the afternoon, does your computer quietly go back to the direct road?

We tried it on a small island: two containers on a network with no way out. One plays the laptop. The other plays a website that greets each visitor with the address it sees. On the laptop we loaded the project's own rules for the whole machine, taken from its source.

Tor itself was not part of the test. A small relay of ours stood in its place, so that we could stop it whenever we liked. It hides nothing and encrypts nothing. It only shows where the kernel sends the traffic.

```terminal
cloak-fail-closed
```

First the site sees the laptop, 203.0.113.7. The rules go in, no relay is running, and nothing gets out. The administrator is refused as well, and so is UDP, the kind of traffic that calls and games use. With the relay, the site sees another visitor, 203.0.113.99. We stop the relay, and the laptop goes silent again.

> It does not fall back. It falls silent.

## The idea in one table

Linux lets you describe, in a small language called nftables, what should happen to a packet. The project writes a single table and loads it in one go, so there is no moment with half a protection. In words, it says:

- Traffic from Tor's own user may leave. Without this line, Tor would be sent to Tor.
- Name lookups go to a small helper that asks Tor, whichever server they were meant for.
- Every other connection to the internet is turned around and delivered to Tor.
- Your own network stays reachable: the printer still prints.
- Whatever is left does not leave.

Two details show how the authors think. Tor has control ports without a password, so only Tor's own user may touch them. Otherwise any program could ask Tor for a direct road. And home routers will tell your public address to anybody who asks in the right protocol, so that question is blocked too.

## Three sizes

**One program.** Five Tor connections run side by side, each on a port of its own, and you point an application at one of them. This needs no administrator and also works on Android.

**A jail.** `hide run firefox` starts one program in a room with a single door, and the door leads to Tor. Inside, the program cannot even see your real address. Other programs stay as they were, except your browsers: the installer sets them to use Tor too.

**The whole machine.** `hide global on`, as in our test.

## Installing it

You need a Linux with systemd, administrator rights and some patience, because the traffic now takes a detour through three computers. Start with the check. It changes nothing:

```sh
git clone https://github.com/Univers42/invisibility-cloak && cd invisibility-cloak
sudo ./setup.sh check
```

It gives a straight answer. In our container it stopped at once, because there was no systemd. The rules themselves passed the project's own `hide check-rules` on Debian 13. On Debian 12, one of them was refused by the older nftables 1.0.6, although the README names 0.9.3 as enough.

These are the commands you will use afterwards. They come from the project's manual. We did not install the whole tool for this article, because that needs a real machine and the real Tor network.

```console
$ sudo ./setup.sh install
$ hide-test
$ hide run firefox
$ hide global on
$ hide-rescue
```

`hide-test` never looks up your real address. It only asks whether the visitor that arrives comes from Tor. The authors report 40 passed checks on their own desktop. And learn the last command before the others: `hide-rescue` brings the normal internet back, and it needs no network to do it.

## What the cloak does not cover

It hides where you are. It does not hide who you are. Sign in to an account, and the site knows you, whatever the address says. The same goes for cookies, for the traits that make your browser recognisable, and for the way you write.

Some things will stop working. Calls and games need UDP, which Tor does not carry. Some banks, shops and streaming services turn Tor visitors away. There is a fast lane for sites and programs you choose, and the manual says clearly what it costs: those see your real address. A virtual machine with a "bridged" network card is not covered at all: it goes past these rules.

A program with administrator rights can take the cloak off, and so can you. Tor is legal in most countries, and restricted in a few. Check yours first.

The most useful thing we could add is our small island. The project's own test needs the living Tor network. Two containers, a relay and a site that says who is calling would let anybody check every change to the rules in a few seconds, without a single packet leaving the room.
