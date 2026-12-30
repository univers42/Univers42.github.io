# Univers42: the website

The site behind https://univers42.github.io/. It is one page, `index.html`, with its styles and scripts inside. Nothing to install or build.

## See it on your computer

```bash
python3 -m http.server 8742
```

Then open http://localhost:8742/.

## What is where

| Path | What it is |
| --- | --- |
| `index.html` | The whole page: the film, the wall of projects and the crew |
| `assets/projects.json` | The projects on the wall, read from GitHub |
| `assets/people.json` | The people in the crew, read from GitHub (usernames only) |
| `tools/sync-wall.mjs` | Writes `assets/projects.json` again |
| `tools/sync-people.mjs` | Writes `assets/people.json` again |
| `tools/people-settings.json` | Corrections to the crew that GitHub cannot know |
| `.github/workflows/pages.yml` | Publishes the site on every push to `main`, and once a day |

## Change a project on the wall

Edit the description and topics of its repository on GitHub. The wall picks them up at the next daily run.

## Change or remove a person

Edit `tools/people-settings.json`. Add a username to `hide` to take that person off the page. The change shows after the next run.

## Refresh the lists by hand

```bash
export GITHUB_TOKEN=$(gh auth token)
node tools/sync-wall.mjs
node tools/sync-people.mjs
```

The earlier Astro site is in this repository's history, at commit `d7848a6`.
