---
title: Project pages
description: How a README becomes a page, without anybody writing it twice.
---

Every public repository of Univers42 has a page here, such as [polish](/projects/polish/). Nobody makes them by hand. The site reads GitHub again by itself and builds them: the projects every hour, the READMEs once a day.

| On the page | Where it comes from |
| --- | --- |
| The sentence at the top | The description of the repository |
| The category and the colour | `data/skills.json`. A project that is not there yet is sorted by its topic, such as `u42-web`, or else by its language |
| The logo | `static/assets/logos/`, a file with the name of the repository in small letters. Without one, two letters stand in |
| When you would use it | The `situation` of its story |
| Who worked on it | Its commits, reviews and issues |
| Its stories | Every story that has `project:` set to its name |
| The text | Its README |

## A new project

Create the repository, write a description and a README, and add one topic such as `u42-web`. Its page appears within about an hour, and its README within a day. Then add a line to `data/skills.json` to give it more than one category.

## What happens to the README

Our [Markdown engine](/projects/markdown-engine/) draws it. It understands what GitHub understands: tables, notes, lists to tick, a safe part of HTML.

- Links to other files of the repository go to GitHub.
- Badges are left out, and so are pictures that are not stored on GitHub.
- Parts about the team, the authors or the credits are left out. The page already says who worked on the project, by username, and real names stay off this site.
- Scripts never run.

## Take a README off the site

Add the name of the repository to `hideReadme` in `data/pages-settings.json`. The page stays, with a link to GitHub.

## Add a logo

Save a square SVG as `static/assets/logos/my-project.svg`. It appears on the project page, in the lists, on the cards of its stories and on the wall. A project with an official logo keeps its own. The others are one simple object with two eyes, drawn with a thick line in the colours of this site.
