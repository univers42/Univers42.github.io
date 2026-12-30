---
title: "Go ahead, steal the server"
description: "vault42 keeps secrets for people who do not trust it. We broke into our own copy, read its database, and found nothing worth stealing."
project: vault42
label: vault42
date: 2026-12-30
cover: vault-server-cover.webp
alt: "The 430 bytes of one locked secret, in five colours. Only a band in the middle is readable, and it holds a meaningless identifier."
tone: violet
link: https://github.com/Univers42/vault42
linkText: Get the source
authors: univers42
tags: [security]
---
The picture above is a secret. All of it: 430 bytes, as the project's own library packs them. The sentence hidden inside is "The blue door opens at nine". The green part is that sentence, locked. The pale band is the only thing the server can read, and it says nothing about doors.

We already told [how 42ctl keeps your key at home](/stories/42ctl-keys-stay-home/). This is the other side of the wire. vault42 is the server that stores what 42ctl and its own small client send, and it is written as if somebody had already broken into it.

```situation
You have | A database password that a colleague needs, and a rented server you do not fully trust.
You do | `vault42 set prod/db`, then `vault42 share prod/db --to` a colleague's address.
You get | Two people who can read it, and a server that cannot even tell what it is called.
```

## Be the server

The box below is the project's real lock, the Rust library `vault42-core`, compiled for the browser. Nothing leaves this page. Write a sentence on the left and lock it. Then change sides, and try to cheat.

```demo
sealed-box | Can you fool the reader? | Lock a secret, change any byte or serve an old version, then ask for it back.
```

We flipped a bit in each byte of a box, one byte at a time. No change ever produced a different sentence. When a box is made for two readers, there are 104 bytes that you can spoil without the first reader noticing: they are the second reader's copy of the key. So a dishonest server can keep somebody out. It cannot put words in your mouth.

## How the box is made

Your computer invents a new key for every secret and every version of it. It locks the secret with that key. Then it locks the key itself, once per reader, so that each person can open one copy with the private key on their own machine. Last, it signs the whole list: the locked text, who may read it, and the version number.

Reading goes the other way, and the order matters. The signature is checked first. If it does not match, the program stops there and never tries to unlock anything.

The names are locked too. `prod/db` would already tell a thief where to look, so the server only sees an identifier. The list that turns identifiers back into names is one more locked box.

## Break into your own

You need Rust 1.91 or later, and patience: the first build took 17 minutes on our crowded computer.

```sh
git clone https://github.com/Univers42/vault42 && cd vault42
cargo build --release -p vault42-server -p vault42-cli
export PATH="$PWD/target/release:$PATH"
VAULT42_ALLOW_UNGATED=1 VAULT42_DB=./vault42.db vault42-server
```

Without `VAULT42_ALLOW_UNGATED=1` it refuses to start. That setting means "accept any key", which is right for a test on your own computer. A real installation has a second service that decides who may come in.

In another terminal, make an identity and store something:

```sh
export PATH="$PWD/target/release:$PATH"
vault42 init
echo 'the blue door opens at nine' | vault42 set prod/door
vault42 get prod/door
```

`init` asks for a passphrase and prints an address that starts with `v42:`. The address is public. Give it to anybody who wants to share with you.

Here are two people and a thief. The last two commands read the server's own files, and the search for `blue`, `door`, `prod` and `nine` finds 0 lines.

```terminal
vault-thief
```

## The trick that a signature cannot stop

There is a better attack than breaking the lock. Change nothing, and answer with yesterday.

Suppose you replace a leaked password. The server kept a copy of its old database and quietly puts it back. You ask for the password and receive the old one. The box is genuine, the signature is yours, and the value is wrong.

So the client has a memory. It writes down the highest version it has seen of every secret, next to your keys. We played the dishonest server and restored an old copy:

```terminal
vault-yesterday
```

> A genuine signature on an old answer is still a lie.

A restored backup looks exactly like this attack, and no program can tell them apart. vault42 says so in the message, and leaves the decision to you.

## What the thief still learns

The project keeps a [list of its own weak points](https://github.com/Univers42/vault42/blob/main/THREAT-MODEL.md), and it is unusually frank. These are the ones to know before you use it:

- The server sees how many secrets you have, how large they are, when they change and who shares with whom.
- The first time you read something on a new computer, there is no memory yet. An old answer would pass.
- You cannot take a share back. The other person has their own copy on the server, and there is no command to remove it. Change the password itself.
- Lose the passphrase and the secrets are gone. Nobody can help you, which is the point.
- The server writes a chained log of every change, so that a missing line could be noticed. Reading a secret is not logged. No client checks that chain yet.

The last one is work waiting for somebody. The log is already there, in order, each line carrying the fingerprint of the line before. What is missing is a reader who does not take it on trust.
