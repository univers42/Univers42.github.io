---
title: Pictures
description: Where they go, how large, and how the colours appear under the pointer.
---

For videos, terminals and demos, see [things that move](./media.md). Pictures live in `static/assets/stories/`, in the WebP format.

| File | What it is |
| --- | --- |
| `name.webp` | The picture people see first. Up to 2880 pixels wide. This is the only one you need |
| `name-real.webp` | The same picture in its real colours. They appear under the pointer |
| `name-s.webp` | A small version for phones, 1100 pixels wide |

In the story, use the first name only: `![what it shows](name.webp "caption")`.

## Make the three files

One command makes all three from any photo. You need the site [on your computer](./how-it-works.md).

```sh
npm run picture -- photo.jpg my-picture
```

It also removes the place and the date that phones hide in photos. For other colours, name them from the darkest to the lightest:

```sh
npm run picture -- photo.jpg my-picture ink,lime
```

A screenshot is easier to read in its own colours:

```sh
npm run picture -- screenshot.png my-picture plain
```

The colours are `ink`, `violet`, `lilac`, `coral`, `lime` and `paper`.

## Before you add a photo

- Ask everybody in it.
- Blur names on screens and badges.
- Describe what happens in it, not who is in it.
