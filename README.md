# Univers42: the website

The site behind https://univers42.github.io/. It has two halves:

- **The front page**, a film, the issue of the week and a wall of projects: one file written by hand, `front/index.html`.
- **The editorial**, made with [Docusaurus](https://docusaurus.io): a weekly magazine, guides, one page per project and one per person. Stories and READMEs are drawn by our own [markdown-engine](https://github.com/Univers42/markdown-engine).

## Write something

You do not need to install anything. Open [Write a story](https://univers42.github.io/write/), see the page while you type, and send it to GitHub. The [guides](https://univers42.github.io/guides/) explain the rest; they are the files in `guides/`.

## See it on your computer

You need Node.js 22 or newer.

```bash
npm ci
npm start          # http://localhost:3000, changes while you write
npm run story -- polish my-title   # starts a new story about a project
npm test           # the Markdown engine stays safe, the lists agree
npm run build      # the whole site, in build/. Stops at a broken link or a mistake in a story
```

## What is where

| Path | What it is |
| --- | --- |
| `stories/*.md` | Stories, drawn by markdown-engine. `.mdx` files are drawn by Docusaurus and can hold React components |
| `stories/topics.yml` | The sections a story can be in |
| `guides/` | The guides, and their order in `sidebar.mjs` |
| `front/index.html` | The front page. The build puts the latest stories between its two markers |
| `static/assets/` | Pictures and styles, copied as they are |
| `static/assets/projects.json`, `people.json` | The projects, the people (usernames only) and the number of small tasks, read from GitHub |
| `data/magazine.yml` | The issues of the magazine, week by week, and the events. See [Run the magazine](guides/magazine.md) |
| `data/releases.json` | The published versions, read from GitHub, for the logbook |
| `people/*.md` | What people say about themselves, one file per username. See [Your own page](guides/your-page.md) |
| `data/readmes.json` | The READMEs, read from GitHub |
| `data/pages-settings.json` | Projects whose README must stay off the site, and sentences we write for a few projects |
| `data/skills.json` | Which project is of which kind, for the wheel and the filters. The kinds are in `src/editorial/skills.mjs` |
| `static/assets/logos/` | One drawing per project, named after its repository: `polish.svg`. Without one, a project shows two letters |
| `static/assets/clips/`, `terminals/`, `demos/` | What moves in the stories. See the guide [Things that move](guides/media.md) |
| `src/editorial/` | How stories, cards and project pages look |
| `src/theme/` | The Docusaurus pages we replaced |
| `plugins/` | The project pages, and the stories of the front page |
| `tools/sync-*.mjs` | Read GitHub again: `npm run sync` |
| `tools/make-clip.mjs`, `record-terminal.mjs` | Make a clip (`npm run clip`) and record a terminal (`npm run terminal`) |
| `tools/make-picture.mjs` | Makes the three files of a story picture: `npm run picture -- photo.jpg my-picture` |
| `.github/workflows/pages.yml` | Checks every pull request. Publishes on every push to `main`, and once an hour |

The front page shows the issue of the week, from `data/magazine.yml`.

## Change a project

Edit the description and topics of its repository on GitHub. The wall and the page of the project pick them up within the hour, and its README within a day. A few projects have a better sentence in `data/pages-settings.json`, under `sentences`.

The wheel on the front page turns to thirteen kinds of projects. `data/skills.json` says which project is of which kind: one or more words per project, the main one first. A project that is not in that file is sorted by its topic, such as `u42-web`, or else by its language.

## Change or remove a person

Nobody has to add a newcomer. Whoever opens an issue or gets a pull request merged appears on the front page right away, because the page asks GitHub, and gets a page of their own within about an hour. GitHub sometimes starts an hourly run late.

The group picture on the front page arranges itself. Whoever started on a project most recently stands in front, and more people make longer rows, never a longer page. Those who no longer fit are on the page `/people/`, which has the search and the filters. A visitor can type a GitHub username to try the empty place: the photo comes from GitHub, the name is remembered in that browser only, and nothing is sent to us.

The number under "Take a small task" counts the open issues with the label `good first issue` that nobody has taken. Give that label to more issues to offer more tasks.

Edit `tools/people-settings.json`. Add a username to `hide` to take that person off the page. The change shows after the next run.

## Change the photos of an event

They are in the `live` section of `front/index.html`, and the files are in `static/assets/live/`.

- On the page: three portraits (`print-1` to `print-3`, transparent background) printed in dots, and three photos in two inks (`room`, `slide` and `board`, in `static/assets/stories/`). Large photos are never printed in dots: they must stay sharp.
- In the album: the same three photos in their own colours, then the items of the `#album` list, the clip included.
- Names on screens and badges are blurred. We credit people by username only.

Every picture has a description for people who cannot see it, and a short text shown under the large version. Ask the people in a photo before you publish it.

## Keep it calm

Each section shows one idea. Details go one click deeper: in a fold-out (`details`), in a sheet (`dialog`), or behind the switch above the project cards. Add new information there first.

## Keep it accessible

The page is built to meet WCAG 2.2, level AA. When you add something, check that it works with the keyboard alone, that text has a contrast of at least 4.5 to 1, that every picture has an `alt`, and that nothing moves while motion is paused.

## Refresh the lists by hand

```bash
GITHUB_TOKEN=$(gh auth token) npm run sync
```

The earlier Astro site is in this repository's history, at commit `d7848a6`.
