---
title: "Seven names, four people"
description: "Ask git who worked on a project and it counts names. This tool lets you say which names are the same person, and the answer can change."
project: commit-history-visualizer
label: Commit history
date: 2026-12-30
cover: commit-history-cover.webp
alt: "A ring chart of 211 commits shared between seven names. Three of them look like the same person: mira, mira-laptop and Mira P."
tone: ink
link: https://github.com/Univers42/commit-history-visualizer
linkText: Get the source
authors: univers42
tags: [tools]
---
Git remembers every saved change of a project, called a commit, and the name of whoever made it. The name is whatever that computer was told on the day it was set up.

So the same person is `mira` at school, `mira-laptop` at home, and `Mira P` on the machine she borrowed once. Git sees three people. If you ask it who did what, it answers with confidence, and it is wrong.

```situation
You have | A handful of repositories, and names that appear twice in the history.
You do | Write down which names belong to the same person, and run two scripts.
You get | One web page with a chart for the whole team, and two for every repository.
```

## The order can change

We invented three small projects and 211 commits to show it. Nobody in these pictures is real.

```compare
commit-history-seven.webp | The report before the names are joined. Seven contributors, and otto comes first with 59 commits | As git sees it
commit-history-four.webp | The same report after joining the names. Four contributors, and mira comes first with 78 commits | With the names joined
```

Before, Otto is first and Mira is third. Once her three names are joined, Mira is first. Nothing in the projects changed.

> The history was right. The names were not.

## Make the page

You need Linux, git and Python 3.10 or newer. On a Mac, type `bash` before the name of each script below. Get the tool:

```sh
git clone https://github.com/Univers42/commit-history-visualizer.git
cd commit-history-visualizer
cp config.toml.example config.toml
```

Then open `config.toml` and fill in four things: a title, the address where your repositories live, their names, and the people. This is one person:

```toml
[[groups]]
name = "mira"
members = ["mira-laptop", "Mira P"]
highlight = true
```

A name you forget is no problem. It simply stays on its own, like Sam in our example.

Now fetch the repositories, then build the report:

```sh
./clone_repositories.sh
./create_commit_history.sh
```

Each repository gets a line that says how many commits were stored. If one of them cannot be read, the script says which, and goes on with the others.

```terminal
commit-history-names
```

Open `report.html` in a browser. It loads nothing from the internet. To publish it, copy that file together with `report.css`.

## Two rings for each repository

Below the summary, every repository has its own card. The left ring shows who recorded the commits. Git also keeps an author, who can be somebody else: a change merged with the button on GitHub can be counted under the name GitHub. The right ring shows the languages, measured by the size of the files that are there now.

![Two cards from the report in its light version. Each has a ring for the people and a ring for the languages, with the numbers next to them.](commit-history-light.webp "The light version. A button in the corner switches between the two.")

The second script first writes a small database, a single file. The page is drawn from it, so you can also ask it questions of your own with any SQLite program.

## What a commit does not say

One person saves every ten minutes, another once a day. A ring of commits shows who saved often. It does not show who solved the hard part, answered the questions or drew the plan. Read it as an attendance sheet, never as a mark.

There is a trap in the colours too. They are handed out by size in each ring, so Mira is teal in one chart and pink in the next. Read the names.

The tool was made for the repositories of ft_transcendence, a group project at the 42 school, and the configuration in the repository still describes those. Replace it with yours before the first run.
