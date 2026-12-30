---
title: "The chart does the adding up"
description: "In most chart kits you prepare the numbers and the chart draws them. Give libcss a plain list of sales and a question, and it does the sums itself."
project: libcss
label: libcss
date: 2026-12-30
cover: libcss-charts.webp
alt: "Six charts of the same week of sales: bars, stacked bars, lines, areas, a ring, and bars lying on their side."
clip: libcss-one-word.mp4
tone: lime
link: https://github.com/Univers42/libcss
linkText: Get libcss
authors: univers42
tags: [web]
---

Imagine a bakery that sells between 6 and 11 cakes a day. On Saturday a wedding takes most of a batch of 96. How many cakes does the bakery sell on an ordinary day?

The average says 22.8, which has never happened. The median, the value in the middle of the sorted list, says 8.5. Both answers come from the same six numbers, and the choice between them matters more than the colour of the bars.

Usually that choice is made far from the chart. Somebody writes code that sorts, groups and divides, and hands the chart a finished table. In libcss, our design system, the chart takes the raw list. You tell it what you want to know, and it does the arithmetic.

```demo
libcss | Ask the bakery a question | Change a word in the sentence, or a number in the list. The small text beside the chart is the question it was given.
```

```situation
You have | A React page and a list of orders, one line per sale.
You do | Give the list to `Chart` with `aggregate: 'median'` and the name of a column.
You get | A chart of ordinary days, without a line of arithmetic in your own code.
```

## One word at a time

The description of a chart is short enough to read aloud: this kind, for each of these, this calculation, in these colours. There are ten kinds, from bars to rings and scattered points, ten sets of colours, and six calculations. A second column splits each bar, and a filter leaves lines out before anything is counted.

```video
libcss-one-word.mp4 | A dark panel lists four words that describe a chart. Each time a word changes, the chart on the right is redrawn.
0:00 | The average
0:01 | The median, and the cakes shrink
0:03 | A total for each day
0:05 | Other colours
0:08 | The same week as areas
0:10 | And lying down
```

Inside, a chart goes through three steps. Plain functions filter, sort, group and calculate. A second set turns the results into positions, with help from D3, a well-known library for this kind of geometry. Only then does React draw the shapes. Because the first step knows nothing about drawing, you can call it alone. The sentence above the chart in our demo is written that way.

## The rest of the kit

Charts are one corner of libcss. It is first of all a stylesheet: buttons, fields, tabs, switches, alerts, about 40 small pieces and the larger ones built from them.

![A light page with five kinds of buttons, two alerts, tabs, a switch, a form field, a progress bar, a list of questions and numbered steps.](libcss-day.webp "Some of the pieces, drawn by the real components with the stylesheet as it is published.")

If you only want the look, take the stylesheet from npm:

```sh
npm install @universe42/libcss
```

```html
<link rel="stylesheet" href="node_modules/@universe42/libcss/dist/css/libcss.min.css">
<button class="prisma-btn prisma-btn--primary">Order</button>
```

The React components are not in that package. Take them from the source, next to your own code, together with the libraries that they expect:

```sh
git clone --depth 1 https://github.com/Univers42/libcss libcss
npm install react@18 react-dom@18 react-router-dom@6
npm install d3-axis d3-color d3-interpolate d3-scale d3-selection d3-shape
```

Then a chart is this:

```tsx
import { Chart } from './libcss/src/components/layout/view/chart';
import '@universe42/libcss/dist/css/libcss.css';

<Chart
  config={{
    type: 'bar',
    data: sales,
    xAxis: { field: 'item' },
    yAxis: { field: 'sold', aggregate: 'median' },
    style: { palette: 'ocean' },
  }}
/>;
```

We built a small page from exactly these lines with esbuild. It showed the button and the chart at the first attempt.

## Two words for white

Night mode should be the easy part. The stylesheet gives its colours names, such as `--prisma-text-primary`, and `data-theme="dark"` on the page gives those names other values. Every piece that uses the names follows.

Many do. The others were written with a second set of names, like `--text-primary`, that the published stylesheet never defines. In daylight nobody notices, because each has a daytime colour to fall back on. At night they keep their day clothes, and some of the text disappears.

```compare
libcss-night-as-shipped.webp | The dark page as published. The switch, the steps and the page numbers are white or nearly invisible. | As published
libcss-night-fixed.webp | The same page with six more lines of style. The labels can be read and the panels are dark. | With six lines
```

Until the two vocabularies become one, these lines translate the second into the first. Put them after the stylesheet:

```css
[data-theme="dark"] {
  --surface-color: var(--prisma-bg-secondary);
  --surface-muted: var(--prisma-bg-tertiary);
  --text-primary: var(--prisma-text-primary);
  --text-secondary: var(--prisma-text-secondary);
  --text-tertiary: var(--prisma-text-secondary);
  --border-color: var(--prisma-border);
}
```

## Still rough

The words along the axes are very pale in every colour set; we darkened them for the demo and the clip. The key under a chart hangs a little outside its box, so leave room for it. To work on libcss itself, use `npm install --legacy-peer-deps`: the stricter `npm ci` stops on two tools that disagree about versions. And the playground that the README promises has not been published in this repository.
