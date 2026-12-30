---
title: "The break you cannot ignore"
description: "A timer that covers the whole screen when it is time to rest. Your programs keep working behind the curtain, and we counted to be sure."
project: pomodoro_system
label: Pomodoro
date: 2026-12-30
cover: pomodoro-overlay.webp
alt: "A dark screen with one large glowing circle. It says 04:52, Break time, and step away, stretch, breathe, hydrate."
clip: pomodoro-break.mp4
tone: coral
link: https://github.com/Univers42/pomodoro_system
linkText: Get the source
authors: univers42
tags: [apps]
---
Most timer apps make the same mistake. After 25 minutes they ask you, politely, to take a break. You are in the middle of something. You click it away.

A small box in a corner cannot win against a problem that is almost solved. So this one does not use a small box. When the time is up, the whole screen goes away.

The usual objection comes at once: something is running. A build, a download, a long test. If the computer sleeps, all of that stops, and you come back to a rested head and a dead job.

Pomodoro was written around that objection. It locks the person, and leaves the machine at work.

```situation
You have | A build that needs 20 more minutes, and a neck that needed a break an hour ago.
You do | Leave the timer running in the background and work as usual.
You get | A dark screen for five minutes, and a build that never noticed.
```

## Thirteen ticks behind the curtain

The project comes with a test for its own promise. `make test` starts a break right now, instead of in 25 minutes, and lets a small counter run at the same time. We asked for a break of 12 seconds, and put a second counter in the window on the right.

![A terminal starts a test. The screen is covered by a countdown from 12 seconds that turns from blue to orange to red. When it lifts, both counters have gone on counting.](pomodoro-break.mp4 "The right window counts one job per second. It says 2 before the break, and it has not missed one after it.")

The report at the end says 13 ticks for 12 seconds: one at each end, and all of those between. Nothing waited for us.

## Your first break

You need Linux with a desktop, `g++`, `make` and the Qt 5 or Qt 6 development files. The PAM files, `libpam0g-dev` on Ubuntu, are optional. They allow you to leave early with your password.

1. Get the source and the sounds, and build. It took us five seconds. The extra words in the first line let you fetch the sounds without a GitHub key.

```sh
git -c url.https://github.com/.insteadOf=git@github.com: clone --recurse-submodules https://github.com/Univers42/pomodoro_system
cd pomodoro_system
make
```

2. Try it before you trust it.

```sh
make test SECS=12
```

3. Start the real thing.

```sh
./pomodoro --config config/settings.cfg
```

From here on you forget about it. It counts 25 minutes, covers the screen for 5, and starts again. The README has one more step, `make install-service`, which starts the timer each time you log in.

## Leaving early costs a password

Sometimes you really must go back. The phone rings, and the answer is on the screen. Type your password and press Enter, and the curtain opens.

![The break screen at 05:00. Its last line says: Type your password and Enter to end the break early.](pomodoro-password.webp "The last line is the way out. It is the password of your own account, checked by the system. A wrong one leaves the curtain where it is.")

That is a clever amount of friction. It is easy enough for an emergency, and just annoying enough for a habit.

## Your own rhythm

The settings are one text file with a name and a value on each line. These are the ones you will want first:

```ini
work_duration=25
break_duration=5
long_break_duration=25
sessions_before_long_break=4
break_mode=hybrid
```

The durations are in minutes. After four rounds you get the long break. For this story we set both to one minute and left it alone, and it went round by itself: work, curtain, work again.

`break_mode` decides what the curtain is. `lock` uses the lock screen of your desktop. `overlay` uses the glowing clock that you see here. `hybrid`, the default, prefers the lock screen, and changes to the clock when it learns that your desktop cannot unlock itself at the end.

It can also call you back. An optional helper sends an e-mail at both ends of the break, and a message to your phone when it is over. It wants Docker and an account of your own for that. We left it off.

## Two small programs

The timer itself is plain C++ from 1998, about a thousand lines, with no window at all. When a break starts, it asks the system for a promise: do not sleep while this lasts. Then it starts the second program, the clock, and waits.

Keeping them apart has a pleasant effect. The clock can be as pretty as it likes, and the timer has nothing to draw, so it costs next to nothing while you work.

## Where our test ends

- We ran it on Linux without a full desktop. There the timer chose the glowing clock, which is what the default is for. We have not seen the real lock screen in action, nor the sleep protection, which needs `systemd`.
- With no sound pack and no sound card, our breaks were silent.
- The clock's writing is a little crowded: "minutes : seconds" sits behind the digits. If you like Qt, that is a friendly first contribution.
- It is for Linux only.

Start with `make test SECS=12`. Twelve seconds are enough to find out how you feel about a computer that says no.
