---
title: "Some rules should not be advice"
description: "You can ask a coding assistant to be careful. harness42 puts a small program between it and the command, and that program does not forget."
project: harness42
label: harness42
date: 2026-12-30
cover: harness42-refused.webp
alt: "A command that would overwrite the main branch of a project, git push --force origin main, and below it a large orange panel that says Refused."
tone: ink
link: https://github.com/Univers42/harness42
linkText: Read the rules
authors: univers42
tags: [tools]
---
A coding assistant reads your project, writes code, and runs commands on your computer. You can write instructions for it: be careful, never delete this, ask me first. It reads them. Whether it follows them every time is another matter.

Some commands cannot be taken back. For those, a sentence in a file is a weak lock.

```situation
You have | An assistant such as Claude Code that is allowed to run commands on your machine.
You do | Install one plugin, then seed your project with its rules.
You get | A check in front of every command, and another one after many edits.
```

## A gate in front of the command

harness42 is a plugin for Claude Code, the assistant made by Anthropic. The interesting part is a hook: a small program that Claude Code starts by itself just before each command. The hook reads the command and gives one of three answers.

It refuses what has no undo, such as erasing everything on the computer. It asks a person about what is hard to undo, such as publishing or deleting data. It says nothing about the rest.

```demo
command-gate | Try to get a command past it | Pick a command or type your own. Nothing runs. These are the project's real rules, read from its source and checked by your browser.
```

We gave 50 commands to this page and to the real hook. The answers were the same, word for word.

There is a switch for people who do not want to be asked. It silences the questions. It does not silence the refusals.

```terminal
harness42-hook
```

The end of that recording shows the second half. When the assistant edits a shell, Python, Go, Rust or JSON file, the hook runs a checker for it and hands the complaints back. Here a shell script would break on a file name with a space in it, and the assistant is told.

## Set it up

You need Claude Code, Python 3, git, `jq`, and the checkers you care about, such as `shellcheck` for shell scripts. A checker that is missing is skipped. Your project must be a git repository.

1. Add the plugin:

```sh
claude plugin marketplace add Univers42/harness42
claude plugin install devil@univers42
```

The plugin is called `devil`. After these two lines, `claude plugin list` shows it as enabled, and the gate is in place from your next session.

2. Get a copy of the tools for your own terminal, then go to your project and look before you write:

```sh
git clone https://github.com/Univers42/harness42.git ~/harness42
cd my-project
~/harness42/bin/devil setup --check
```

It lists every file it would add and writes none of them.

3. If you agree with the list, apply it:

```sh
~/harness42/bin/devil setup --apply
```

On our example project this added 13 short rule files, a settings file and a block in `CLAUDE.md`, the file where Claude Code looks for instructions. It also adds a short note about where tickets are kept and three lines in `.gitignore`. Settings you already had win over the new ones.

From there, you work as before. The assistant also gains commands. `/devil:prompt` turns a vague wish into a specification with a test for "done". `/devil:deal` sends a risky plan to a reviewer whose only job is to rule for or against it. When something is unknown, that reviewer has orders to say no.

## Facts first, then code

Assistants like to read files one by one, and then to guess at the rest. harness42 has a set of small scripts that measure instead. The first one runs when a session starts, and gives the assistant a one-page briefing.

```terminal
harness42-briefing
```

It found the file nobody tests, and the six lines we had pasted twice. It also missed something: our example does have a file that describes how to build it, and the briefing says there is none.

## What the seatbelt does not hold

The authors call the gate a seatbelt against common accidents, and say in the code that it is not a security barrier. We looked for the holes, and they are easy to find.

- `rm -rf $HOME` is refused. Put quotes around `$HOME`, and the gate lets it through. The settings file from step 3 still makes Claude Code ask about every `rm`.
- A forced push to `main` is refused when the option comes first. When it comes last, you are only asked.
- `apt-get update` is a harmless command, and the gate asks about it, because it takes the word "update" for a change to a database.

> A gate that reads text can be fooled by text.

So keep your backups, and give an assistant as few rights as you can. The gate is there for the ordinary bad day, when nobody is trying to cheat and the command is simply wrong.

There are also versions for OpenCode, Codex, Gemini and Copilot, built from the same files. We did not try those. We installed the plugin and tested the hook and the scripts directly, but we did not measure how much better an assistant works with it.

You can ask the kit to check itself. For us, it ended with 0 failed and 0 warned:

```sh
bash ~/harness42/tools/selfcheck.sh
```
