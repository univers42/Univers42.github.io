---
title: "One list, seen from ten windows"
description: "The same 18 concerts as a table, a board, a calendar, a map or a dashboard. Move a card in one view and all the others already know."
project: notion-database-sys
label: Database views
date: 2026-12-30
cover: views-board.webp
alt: "A board with four columns, Idea, Asked, Confirmed and Sold out, each holding small cards with the name of a concert."
clip: views-one-list.mp4
tone: violet
link: https://github.com/Univers42/notion-database-sys
linkText: Get the source
authors: univers42
tags: [apps]
---
Three people organise concerts. One needs to know which dates are free. One needs to know who has not answered yet. One needs to know where to send the van.

The usual result is three files: a calendar, a to-do list and a map with pins. On Monday they agree. By Thursday they do not.

They were never three things. A date, a status and an address belong to the same concert. So keep one list, and change the window you look through.

```situation
You have | One list of concerts, and a calendar, a board and a map that all disagree.
You do | Put the list in one database and add a view for each question.
You get | Ten ways to look at the same rows, with nothing to copy from one to another.
```

## The same rows, ten times

We filled a database with 18 invented concerts and recorded what happens when you change the view. Watch the board: a concert moves from "Idea" to "Asked" by hand.

```video
views-one-list.mp4 | One database of concerts shown in turn as a table, a board, a timeline, a calendar, a map, a chart, a gallery and a dashboard.
0:00 | Table
0:01 | Board, one card changes column
0:05 | Timeline
0:08 | Calendar
0:11 | Map
0:14 | Chart
0:16 | Gallery
0:18 | Dashboard
```

The two views that are missing from the clip are the list, which is a table without the grid, and the feed, which reads from top to bottom like a news page.

## Start it on your computer

You need Git, Node 22 and pnpm, which `corepack` installs for you. The README's main path is `make`, a full set of Docker containers with PostgreSQL, MongoDB and more. To see the views, a smaller path is enough. These are the commands we ran on a clean machine.

1. Get the source, and the formula engine that lives inside it as a submodule.

```sh
git clone https://github.com/Univers42/notion-database-sys
cd notion-database-sys
git -c url.https://github.com/.insteadOf=git@github.com: submodule update --init src/lib/engine
```

The long option in the last line replaces an SSH address with an HTTPS one, so it works without a GitHub key.

2. Install and build. The build takes several minutes.

```sh
corepack enable
pnpm install
pnpm build
```

3. Start it, and open `http://localhost:3000`.

```sh
pnpm dev:src
```

You arrive in example databases for tasks, contacts, products and projects. In this mode everything is saved in JSON files inside `src/store/dbms/json`, and there is no database server to install.

To add a window, press `+` at the end of the row of views and choose a kind. Then say which column it should use: the board needs a status, the calendar a date, the map a place.

## Four windows worth opening

### The calendar

A concert can last longer than a day. Give the calendar a start column and an end column, and the event becomes a bar that continues on the next line when the week ends.

![January 2027 as a month calendar. Concerts are coloured bars, and some of them run over two or more days.](views-calendar.webp "The colours follow the style of each concert. The calendar did not need its own data for that, only the name of a column.")

### The map

Any column with a place can become pins. The list on the right and the pins on the left are the same rows.

![A map of Spain and France with ten coloured pins, next to a list of 18 locations.](views-map.webp "Eighteen concerts in ten places. Map data © OpenStreetMap contributors.")

### A column that calculates itself

Seats times ticket price, minus the fee: that column is a formula. Open one cell, change the text, press Done, and every row has a new answer.

![A formula column is edited in a small window. After Done, all the rows of the table show a new result.](views-formula.mp4 "The column Verdict asks the same question in words. We make its rule stricter, and the answers become Safe or Thin.")

People will type anything into that box, so the program behind it needs its own protection. We gave it [a budget of a million steps](/stories/formula-engine-million-steps/), and that story has a version you can try in the page.

### The dashboard

Numbers and charts, each one a small box that reads a column. Nobody has to export the list to know how many seats there are this winter.

![A dashboard with four numbers, 18 concerts, 1,271 seats, 6.89 average ticket and 7,230 in fees, above a ring chart and a bar chart.](views-dashboard.webp "Six boxes out of a possible twelve, all filled by the same 18 rows.")

## Why nothing needs to be copied

A view does not contain rows. It is a short description, and this is most of the one for our map:

```js
{
  name: 'Map',
  type: 'map',
  settings: { mapBy: 'c-place' },
  filters: [],
  sorts: [],
  visibleProperties: ['c-name', 'c-place', 'c-style', 'c-status'],
}
```

When you drag a card to another column of the board, the program changes one value in one row, the status. There is no second list to update, because the calendar and the map read that same row the next time they draw. Deleting a view deletes a description. Your concerts stay.

The whole thing is also one React component, `ObjectDatabase`, so another application can place it inside its own page. It asks an "adapter" for the rows. The repository has an adapter that keeps them in memory and one that talks to a server, and `examples/parent-app` shows two of these components on one page.

## What we would tell a friend first

- We ran the version for one person, with JSON files. The README also describes CSV, PostgreSQL and MongoDB storage and live work between several people. We did not test those for this story.
- In the plain application the map arrives in pieces, because a style sheet is missing. The README of the component names the line to add, `import 'leaflet/dist/leaflet.css'`, and we loaded that file before taking the pictures.
- While a formula is half typed, its preview says `#ENGINE_UNAVAILABLE`, which sounds worse than it is. Finish the formula and the message goes.
- The component is not on npm yet. To use it in your own project, build it from the repository. That build does not contain the formula engine, so there a formula column shows `#ENGINE_UNAVAILABLE` even when the formula is right.

If you have used Notion, all of this will feel familiar. That is the model, and the README says so. The difference is that you can open this one up and add an eleventh window.
