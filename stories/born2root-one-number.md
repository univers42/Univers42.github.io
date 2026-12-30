---
title: "One number, nine partitions"
description: "born2root builds a whole Linux machine while you do something else. You choose the size of its disk, and it does the sums before it downloads anything."
project: born2root
label: born2root
date: 2026-12-30
cover: born2root-one-number.webp
alt: "15 GB in very large letters. Under it, four bars show how the disk is shared: 4.8 GB, 4.3 GB, 1.6 GB and 569 MB."
tone: violet
link: https://github.com/Univers42/born2root
linkText: Get the source
authors: univers42
tags: [tools]
---
Installing Linux by hand is a long conversation. Which language? Which disk? Cut how? Encrypted? With which password? Each question waits for you, and a wrong answer in the middle shows up at the end.

At 42, the school, every student has that conversation once, in a virtual machine: a computer that exists only as a program inside another one. born2root has it for you.

```situation
You have | A Linux computer with room for one more computer inside it.
You do | Edit one file, type `make all`, choose the programs on its first screen, and go and have lunch.
You get | A Debian machine with an encrypted disk, made to be entered with `ssh b2b`.
```

## Cut a disk without a calculator

The bonus part of the school's exercise asks for a disk cut into many parts, so that a diary that grows too long fills its own part and not the whole machine. For one size of disk, you can do the sums by hand. The project did, at first: eight numbers, right for one disk.

For any other size those numbers are wrong, and Debian tells you so 20 minutes into the installation. Multiplying them does not help either: a disk 33 times larger does not need 33 times more room for temporary files.

So now you give one number. Every part gets the least it can live on. What is left is shared out, up to a limit for each. The part that really grows, where databases and containers live, takes the rest.

```demo
one-number | Cut the disk | Move the slider. These are the tables that the project's own script printed for each size, on a machine with 2 GB of memory. The orange marks show the 15 GB table, simply multiplied.
```

> Below 8 GB it does not try. It names the size that would work.

## Mistakes are cheap at the start

An unattended installation has one weakness: nobody is there when it goes wrong. So born2root does a lot before it. It reads your settings, does the sums, and refuses the mistakes it can already see.

We made three mistakes on purpose.

```terminal
born2root-refusals
```

A letter in the wrong place, a disk too small, a list of programs too long. Each took about a second, instead of half an evening.

## Answers for questions nobody will ask

Next comes the disc. born2root downloads the official Debian installer, and hides a sheet of answers inside it. When the installer wants to ask something, it finds the answer already there.

```terminal
born2root-iso
```

The sheet holds 71 answers. The words `LUKS` and `crypto` are about encryption: without the passphrase, the disk is noise, except for the small part that starts the machine.

We put that disc in a virtual machine and took our hands off the keyboard. It found the network, set the clock, encrypted the disk, cut it into the promised parts and installed the base of Debian. It asked nothing.

![The text screen of the Debian installer. Line after line reaches 100%: network, clock, partitions, base system. The last line, Select and install software, is at 12%.](born2root-installer.webp "Half an hour in, with no key pressed. A few minutes later our virtual machine crashed.")

And there it stopped. While it was adding programs, the kernel of the virtual machine crashed. Our test computer has a different kind of processor, so every instruction had to be translated on the way, and the translator had warned us that this can cause strange errors. We think that is the reason, but we have not proved it.

## Build yours

You need Linux, with VirtualBox or QEMU to run the machine, and an evening the first time you read the settings.

1. Get the project, and let it install what your computer lacks. It needs the administrator password, and asks before it installs programs:

```sh
git clone https://github.com/Univers42/born2root.git
cd born2root
make deps
```

2. Open `born2root.toml`. Change three things before anything else: the name under `[users]`, every password, because the ones in the file are public, and `ram_mb`. That last one is set to 20 GB of memory, for the computer of the person who wrote it. `2048` is enough to begin with.

3. Ask what you would get. None of these commands installs anything:

```sh
make config
make partitions SIZE_B2B=30
make features SIZE_B2B=30
```

The first checks the file. The second prints the table for a disk of 30 GB. The third lists the programs, and says whether they fit.

4. When you like the answers:

```sh
make all SIZE_B2B=30
```

It first shows the list of optional programs, with all of them off. Press `d` to tick the usual set for your disk, then Enter. If VirtualBox and QEMU both work on your computer, it also asks which one to use. After that it builds the disc, creates the machine, installs it, starts it and unlocks the disk. Then you walk in:

```sh
ssh b2b
```

## What we did not see

We ran the checks, the tables and the making of the disc, and started the virtual machine ourselves. We did not run `make deps`. We did not get to the end of an installation either, so we have not seen `make all` finish, nor walked in with `ssh b2b`. Those three steps are described here from the project's code and its manual, which counts about 20 minutes for the whole thing on a computer that can run virtual machines at full speed.

The project was written on one person's computer, and it shows: the settings file explains itself with the numbers of that machine. Read it before you trust it.

If you are a student at 42, there is one more warning, and it comes from the project itself. Do not copy it to pass the exercise. The exercise is that long conversation, and you learn by having it once.
