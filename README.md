# Univers42: the website

The site behind https://univers42.github.io/. The front page is one file, `index.html`, with its styles and scripts inside. The stories are Markdown files that one small script turns into pages. Nothing to install.

## See it on your computer

```bash
python3 -m http.server 8742
```

Then open http://localhost:8742/.

## What is where

| Path | What it is |
| --- | --- |
| `index.html` | The whole page: the film, the wall of projects and the crew |
| `stories/*.md` | The stories. Write here |
| `stories/<name>/index.html` | The pages made from them. Never edit these |
| `tools/build-stories.mjs` | Turns the stories into pages and puts them on the front page |
| `assets/stories/` | Pictures of the stories, the apps and the talk |
| `assets/projects.json` | The projects on the wall, read from GitHub |
| `assets/people.json` | The people in the crew, read from GitHub (usernames only) |
| `assets/live/` | Portraits, other photos and the silent clip of the talk of 10 December 2026 |
| `tools/sync-wall.mjs` | Writes `assets/projects.json` again |
| `tools/sync-people.mjs` | Writes `assets/people.json` again |
| `tools/people-settings.json` | Corrections to the crew that GitHub cannot know |
| `.github/workflows/pages.yml` | Publishes the site on every push to `main`, and once a day |

## Write a story

1. Copy one of the files in `stories/` and give it a short name, for example `stories/ft-malloc.md`. The name becomes the address.
2. Fill in the block at the top: `title`, `summary`, `label`, `date`, `cover`, `alt` and `tone` (`lime`, `violet`, `lilac`, `coral` or `ink`). `project` links it to the wall, `link` and `linkText` make the button at the end.
3. Write in Markdown: `##` for a heading, `>` for a large quote, `![what it shows](picture.webp "caption")` for a picture, and a ```` ```numbers ```` block for figures (`176 | projects`).
4. Run `node tools/build-stories.mjs`, or just push: GitHub does it too.

The front page shows the four stories named at the top of `tools/build-stories.mjs`. The page `stories/` shows them all.

**Pictures** go in `assets/stories/`, as large as you have them (2880 pixels wide is ideal). `name.webp` is the version in two inks, `name-real.webp` the real colours that appear under the pointer, and `name-s.webp` a small one for phones (1100 pixels). Only the first is required.

Say only what the project's README or a real run can prove.

## Change a project on the wall

Edit the description and topics of its repository on GitHub. The wall picks them up at the next daily run. The four apps use the sentence of their card on the front page.

## Change or remove a person

Edit `tools/people-settings.json`. Add a username to `hide` to take that person off the page. The change shows after the next run.

## Change the photos of an event

They are in the `live` section of `index.html`, and the files are in `assets/live/`.

- On the page: three portraits (`print-1` to `print-3`, transparent background) printed in dots, and three photos in two inks (`room`, `slide` and `board`, in `assets/stories/`). Large photos are never printed in dots: they must stay sharp.
- In the album: the same three photos in their own colours, then the items of the `#album` list, the clip included.
- Names on screens and badges are blurred. We credit people by username only.

Every picture has a description for people who cannot see it, and a short text shown under the large version. Ask the people in a photo before you publish it.

## Keep it calm

Each section shows one idea. Details go one click deeper: in a fold-out (`details`), in a sheet (`dialog`), or behind the switch above the project cards. Add new information there first.

## Keep it accessible

The page is built to meet WCAG 2.2, level AA. When you add something, check that it works with the keyboard alone, that text has a contrast of at least 4.5 to 1, that every picture has an `alt`, and that nothing moves while motion is paused.

## Refresh the lists by hand

```bash
export GITHUB_TOKEN=$(gh auth token)
node tools/sync-wall.mjs
node tools/sync-people.mjs
```

The earlier Astro site is in this repository's history, at commit `d7848a6`.
