---
title: Write a story
description: From an idea to a published page.
---

## With the Write page

1. Open [Write a story](/write/).
2. Fill in the title and the sentence under it. Choose the project and a topic.
3. Write. The page on the right is the page people will read.
4. Press **Send it to GitHub**. GitHub shows your file; confirm there. If you are not a member of Univers42, GitHub makes a copy for you and proposes the change.
5. Somebody from the team reads it and accepts it. The site publishes itself a few minutes later.

## With a file

A story is one file in the `stories` folder. The name of the file becomes its address: `stories/my-shell.md` is published at `/stories/my-shell/`.

The file starts with a short block of settings:

```yaml
---
title: "5,428 ways to be wrong"
description: "Polish is a shell we wrote from scratch."
date: 2026-12-30
project: polish
tags: [systems]
authors: your-github-username
---
```

| Setting | Needed | What it does |
| --- | --- | --- |
| `title` | yes | The large title |
| `description` | yes | The sentence under it, also shown in search engines |
| `date` | yes | Newest stories come first |
| `project` | no | The exact name of the repository. Links the story and the project page to each other |
| `tags` | no | One topic from `stories/topics.yml`. The story is listed there |
| `authors` | no | GitHub usernames, or `univers42` |
| `tone` | no | `lime`, `violet`, `lilac`, `coral` or `ink` |
| `cover` | no | A picture, `art:number` or `art:key`. Without one, the logo of the project is the cover, or its name |
| `alt` | with a picture | What the cover shows, for people who cannot see it |
| `clip` | no | A [clip](./media.md) that plays on the cover when somebody points at it |
| `number` | with `art:number` | The number to show |
| `label` | no | A short name for the card. The project's name is used otherwise |
| `link`, `linkText` | no | The green button at the end |
| `featured` | no | `1` is the large story of the front page, then `2`, `3` and `4` |
| `draft: true` | no | Keeps it off the site until you remove it |

Working on your computer? This makes the file for you, with the right settings for the project:

```sh
npm run story -- polish my-title-in-short
```

If something is wrong, the site is not published, and the message says which file and what to change.

## What makes a good story

- Start with the problem, not with the technology.
- Show one situation: who needs this, what they do, what they get.
- Run it yourself, and show what came out: a recording, a clip or a screenshot.
- Write only what the code, the README or a real run can prove.
- Use GitHub usernames, never real names. Ask people before you show them in a photo.
