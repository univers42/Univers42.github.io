---
title: Run the magazine
description: Issues, important stories, dates and the logbook.
---

The first page of the magazine changes by itself. The site is built again every hour, and it looks at the date.

## A new issue every Monday

Open `data/magazine.yml`. Each issue has a title, a reason, one important story and three more:

```sh
- title: Can you keep a *secret?*
  why: Thursday 28 January is Data Protection Day. Four projects that protect something.
  important: vault42-honest-thief
  with: [42ctl-keys-stay-home, cloak-offline-not-exposed, harness42-refused]
```

The first one in the list is the first week, the second one is the next week, and so on. Stories are named by their file, without `.md`. A name that does not exist stops the build and says where.

When the list ends, issues put themselves together: new stories first, then the ones that waited longest.

Choose the week with care. A story about security belongs next to Data Protection Day, and a story about a talk belongs next to the talk.

## Important news

News cannot wait for a Monday. Add two lines at the top of the story:

```sh
important: Version 1.0 is out today
until: 2027-01-20
```

The story opens the magazine from its date to that day, and its reason is printed next to the title. Then the planned story comes back. Without `until`, it stays two weeks.

Use it rarely. If everything is important, nothing is.

## Dates

- `date` is the day a story is published. Do not change it afterwards.
- When a project publishes a new version after its story, the story says so by itself.
- The start of a project and its latest version come from GitHub.

## The logbook

New projects and new people come from GitHub every hour, releases once a day. Only what happens in real life is written by hand, at the end of `data/magazine.yml`:

```sh
events:
  - date: 2026-12-10
    title: A talk about GitHub at URJC
    text: A full computer room drew on one shared board.
    link: /stories/urjc-one-board/
```

## See the magazine of another day

```sh
EDITION=2027-01-25 npm start
```
