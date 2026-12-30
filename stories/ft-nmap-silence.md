---
title: "Silence is an answer"
description: "Knock on a door. Nobody opens, nobody shouts, nothing. A port scanner learns something from that too, and so will you in the next five minutes."
project: ft_nmap
label: ft_nmap
date: 2026-12-30
cover: nmap-doors-cover.webp
alt: "The report of ft_nmap for six doors of a test machine. Two are open, two are closed and two are filtered."
tone: lime
link: https://github.com/Univers42/ft_nmap
linkText: Get the source
authors: univers42
tags: [networks]
---
A computer on a network is a house with 65,535 doors, called ports. Behind door 80 there may be a web server, behind door 22 a way in for the administrator. Behind most of them there is nobody.

You cannot see the doors. You can only knock and listen. Somebody says "come in". Somebody shouts "nobody here". Or nothing happens at all, and that is the interesting case.

ft_nmap knocks and listens. It is our own small version of nmap, the classic tool for the job, written in C, and it draws its conclusions by the same rules.

```situation
You have | A small server at home, and a firewall you set up last night.
You do | Run `sudo ./ft_nmap --ip` with its address, from another computer of yours.
You get | A list that says which of the first 1,024 doors a stranger would find open.
```

One rule comes before all the others. Knock only on doors that are yours, or where the owner has said yes. In many countries, doing it to strangers can be a crime. Everything below happened between containers of our own, on a network that nobody else could reach.

## Guess the door

Here is a door you know nothing about. Five kinds of knock are available, and each one is a real packet that ft_nmap sent to our test house. The answers are recorded: they are what came back.

```demo
port-knock | What is behind this door? | Knock in different ways, read what comes back, then say what kind of door it is.
```

If you played for a minute, you found the trick. `SYN` is the honest knock: "may I come in?" The other four are strange. `FIN` says goodbye before saying hello. `NULL` is an empty envelope. `XMAS` has every light on, hence the name. `ACK` answers a question that nobody asked.

The strange ones work because of an old rule. A closed door must reply "nobody here" to nonsense. An open one must ignore it. So for `FIN`, `NULL` and `XMAS`, silence means open, or else a firewall that swallowed the question. The program cannot tell the two apart, and says so: `Open|Filtered`.

> A closed door is polite. An open door ignores nonsense.

`ACK` finds out something else. Open or closed, a door without a guard answers it in the same way. If nothing comes back, there is a guard.

## Build a house and knock

You need Linux, a C compiler, `make` and the library `libpcap-dev`. The program writes its packets by hand, and Linux allows that only to an administrator, so it needs `sudo`.

```sh
git clone https://github.com/Univers42/ft_nmap && cd ft_nmap
make
sudo ./ft_nmap --ip 127.0.0.1 --ports 1-1024 --scan SYN --speedup 50
```

`127.0.0.1` is your own computer, always. `--ports` takes a range or a list, up to 1,024 of them. `--scan` picks the knocks, and without it you get all six, UDP included. `--speedup` sets how many threads do the knocking. If the program stays on `Scanning..`, run `ping -c 1 127.0.0.1` in another terminal and the report appears. The reason is at the end of this page.

This is our test house. Behind 22 and 80 a program answers. Nobody lives behind 53 and 8080. A firewall guards 443 in silence, and 25 with a refusal.

```terminal
nmap-doors
```

The last command asks the original nmap the first question again. All six verdicts are the same.

## Whose answer is this?

To go fast, the program asks many questions at once. The answers come back in any order, through one opening, and an answer does not repeat the question. "Nobody here", says door 8080. In reply to what?

The solution is lovely. Every packet carries a return address, with a door number on our side. ft_nmap has no real door there, so it can write any number it likes, and it writes the question: 44000 means SYN, 44002 means ACK, 44003 means FIN. The answer comes back to that number, and the program reads it off the envelope.

You can watch it happen:

```terminal
nmap-wire
```

`[S]` is the knock, `[S.]` is "come in" and anything with an `R` is "go away". Look at the two lines that end in `[F]` with nothing after them. That is door 80, being open, saying nothing.

There is a small comedy in the first lines as well. The house says "come in", and our own Linux, which never asked for anything, hangs up at once. The visitor has learned what it wanted and never enters.

This trick works even for a refusal by a firewall. Such a message quotes the beginning of the packet it refuses, and the number is in there.

## Where it still stumbles

The program sometimes waits too long at the end. Its listening part goes to sleep until one more packet arrives from the other side, and if the house is quiet, that can take minutes. We saw it hang for more than two. In our recordings the test house sends a tiny packet twice a second to keep it awake. The code does ask for a time limit, but on Linux that clock only starts when a packet arrives. One more line, which wakes the listener when the time is up, solved it when we tried.

It also asks only twice. A computer that receives many UDP questions at once answers a few and drops the rest, so in the UDP column some closed doors come back as `Open|Filtered`. The real nmap slows down and asks again. When the UDP verdict matters, ask about a few doors at a time.

Finally, a word about what a scan is worth. An open door is not a weakness, and a closed one is not a proof of anything. But if you find an open door in your own house and cannot say who opened it, you know what to do tonight.
