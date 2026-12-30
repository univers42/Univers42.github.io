---
title: "One waiter for 500 tables"
description: "A chat server from the age of dial-up, rebuilt by hand. It never does two things at once, and that is why nobody has to wait."
project: ft_irc
label: ft_irc
date: 2026-12-30
cover: irc-kitchen-cover.webp
alt: "Two chat windows side by side above the log of the server. Alice and Bob argue about soup and pizza, and every line they send appears below."
clip: irc-kitchen.mp4
tone: violet
link: https://github.com/Univers42/ft_irc
linkText: Get the source
authors: univers42
tags: [networks]
---
Picture a restaurant with 500 tables and one waiter. The obvious plan is to hire 499 more. The second plan is to have him run from table to table all evening, asking "anything yet?" at each one.

The third plan is a bell on every table. The waiter sits down. When a bell rings he gets up, serves that table once, and sits down again. If three bells ring, he walks to three tables.

ft_irc is that waiter. It is a server for IRC, the chat system that people used long before chat had apps, and it is written in C++98 with no network library except a small one of our own. One process, one thread, one place in the code where it waits.

```situation
You have | A room of people who want to chat on the local network, without accounts or the internet.
You do | Start `./ircserv 6667 mypass` on one computer and give the others its address.
You get | Channels, topics, moderators and private messages, in an ordinary chat program such as HexChat.
```

## Watch one conversation

Two people, two machines, one server. The lower half of the screen is the server saying out loud what goes over the wire: `<<` came in, `>>` went out.

```video
irc-kitchen.mp4 | Alice and Bob chat in two windows. Below, the server prints each line. Alice sets a topic, Bob changes it, Alice locks it, and Bob's next try is refused.
0:01 | One line in, one line out
0:09 | The topic is soup
0:13 | The topic is pizza
0:15 | Alice locks the topic
0:17 | Bob is refused
```

Follow the argument about lunch. The first person in a channel becomes its operator, the one with the `@`. At first anybody can change the topic, so soup becomes pizza. Then Alice types `/mode +t`, and from then on only operators may touch it. Bob tries again and gets answer 482: "You're not channel operator."

The code behind that number is as old as the protocol. All the answers have one, and that is why programs written by strangers, decades apart, can talk to each other.

## Start your own

You need Linux with a C++ compiler and `make`. On a Mac, do the same inside a Linux container.

```sh
git clone https://github.com/Univers42/ft_irc && cd ft_irc
git submodule update --init vendor/libcpp vendor/googletest
make all
./build/bin/ircserv 6667 mypass
```

You do not need a chat program to try it. IRC is plain text, so you can speak it by hand. Open another terminal, run `nc -C 127.0.0.1 6667` and type:

```console
PASS mypass
NICK alice
USER alice 0 * :Alice
JOIN #kitchen
PRIVMSG #kitchen :anyone up for lunch?
```

For daily use, take HexChat. Add a network with the address `127.0.0.1/6667`, put `mypass` in the field **Password**, choose a nickname of nine letters or fewer, and connect.

![Two HexChat windows in the channel #garden. Ana and Leo talk about ripe tomatoes, the topic says harvest on Sunday, and Leo has just been told that he is not channel operator.](irc-hexchat.webp "The same server with HexChat, the program it was built for.")

To see the server think aloud, as in the clip, start it with `FT_IRC_LOG=trace` in front.

## You will not be alone

Join an empty channel and somebody says hello. The normal build has eight small characters living in it, among them JokerBot, GrumpyBot and HypeBot. They are not clever: they pick a word from what you said and answer with a ready sentence. A ninth one, `ircbot`, waits for private messages. Send it `!joke`.

If you would rather have silence, `make mandatory` builds the same server with nobody in it.

## Why the bell matters

The bell is a service of Linux called `epoll`. The program hands over a list of connections and goes to sleep. The system wakes it with the short list of those that need something. While nobody speaks, the server uses almost no processor time: it only wakes once a second to look at the clock.

Three rules make it work, and all three are easy to get wrong.

**One turn each.** When a bell rings, the server reads once and moves on. If that guest has more to say, the bell rings again. Nobody can keep the waiter at one table.

**Never wait at a table.** A message for a slow guest goes into that guest's own tray. It is delivered when there is room. If the tray fills up, at 64 KiB, the guest is disconnected, and all the others see is one line saying that they left.

**Half an order is not an order.** A command can arrive in pieces. We sent `JOIN #rag` as `JO`, `IN #r` and `ag`, with a second between them, and the server patiently put it together. Then we brought 500 guests:

```terminal
irc-one-loop
```

One sentence reached the other 499 in less than a tenth of a second, on a computer that was busy with other work. `Threads: 1`, says Linux. The process used about 9 MB of memory.

> The waiter is fast because he spends the evening sitting down.

The project's 678 checks pass, and a script reads the source to make sure that there is still only one place where the server waits.

## One guest at the door

WeeChat and HexChat both work. irssi, another classic client, does not get in: it sends its greeting in a slightly different form, with a word where our server insists on a number, and the server turns it away. The server follows the letter of the rule, and most real servers are more relaxed.

There is no encryption either, so keep it on a network you trust. Teaching the door to be more polite is a small change in one file, `src/CommandRegistration.cpp`, and a good first one for somebody new.
