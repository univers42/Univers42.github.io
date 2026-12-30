---
title: "Every formula gets a million steps"
description: "People type formulas into tables, and some of them would run for ever. This engine counts every step, and gives up politely."
project: formula-engine
label: Formula engine
date: 2026-12-30
cover: art:number
number: "1,000,000"
tone: lime
link: https://github.com/Univers42/formula-engine
linkText: Get the source
authors: univers42
tags: [apps]
---
A formula in a table looks harmless. `Seats * Ticket - Fee` is three words and two signs. But a box that accepts a formula accepts a small program, written by somebody who does not think of it as a program, and run again for every row.

Most of those programs are fine. Then one day somebody puts a loop inside a loop inside a loop, and the page stops answering.

The formula engine we wrote for [our database views](/stories/one-list-ten-views/) has a simple defence. Each evaluation starts with a budget of one million steps. Every small operation spends one. When the budget is gone, the engine stops and says so.

> A box that accepts a formula accepts a small program.

```situation
You have | A table that other people fill in, and one empty column that should calculate itself.
You do | Give the engine their formula and one row at a time.
You get | An answer or an error, even when the formula would have run for ever.
```

## Try to break it

This is the real engine, the same file that is in the repository, running in your browser. Nothing you type leaves this page.

```demo
formula-engine | Type a formula and see five answers | Column names work as words. Start with one of the examples, change it, then press "A runaway".
```

The mistake example shows the engine's own words. It expected an `RParen`, a closing parenthesis, and found `Eof`, the end of the text. It also reports the position, so that an editor can underline it.

The runaway holds six loops inside each other. In full it would be a million turns with several steps each. The engine stops at step 1,000,000, a fraction of a second later, and the next formula works as if nothing had happened.

## Use it in your own project

The compiled engine is already in the repository, so you do not need Rust to use it. You need Node 18 or a browser.

1. Get the source.

```sh
git clone https://github.com/Univers42/formula-engine
cd formula-engine
```

2. Load the engine once, then ask. Save this as `try.mjs`:

```js
import { readFileSync } from 'node:fs';
import { initSync, eval_formula } from './pkg/formula_engine.js';

initSync({ module: readFileSync('pkg/formula_engine_bg.wasm') });
const row = { Seats: { type: 'number', value: 40 }, Ticket: { type: 'number', value: 8 } };
console.log(eval_formula('Seats * Ticket', JSON.stringify(row)));
```

3. Run `node try.mjs`. The answer is a small piece of JSON with `ok`, the value, and an error when there is one.

In the recording, a slightly longer version of that file takes the formula from the command line.

```terminal
formula-first-answers
```

### Many rows

The same formula does not have to be read again for every row. So `compile` reads it once and gives you a number, and `evaluate` takes that number and a row. For a whole column, `batch_evaluate` takes all the rows in one call. On our laptop, 10,000 rows of a rounded multiplication took 24 milliseconds.

### Which columns does it read?

`validate` checks a formula without running it, and returns the columns it uses. That is the line "This formula reads" in the demo. A table needs it to know which answers to calculate again when one cell changes.

## Text in, steps out

The engine is written in Rust and compiled to WebAssembly, a compact format that browsers run directly. A formula goes through four stages:

1. The text is cut into words, numbers and signs. Each piece remembers where it came from.
2. The pieces become a tree, which settles that `2 + 3 * 4` multiplies first.
3. The tree becomes a flat list of small instructions: take this number, take that column, multiply.
4. A tiny machine walks along the list with a stack of values.

The budget lives in the last stage. Before each instruction, the machine looks at what is left. If nothing is left, it returns the error `budget_exceeded`. If something is left, it takes one away and continues. A function that you pass to `map` runs on the same machine and spends from the same budget, so hiding the work inside a loop does not help.

A million sounds like a lot because it is meant to be. One of the project's tests checks that an ordinary formula, and even three loops inside each other, use less than a hundredth of it.

## What the budget does not count

- It counts steps, not memory. `padStart("a", 999999999, "b")` is a single step that asks for a gigantic text. In the demo, that one keeps the engine busy for about five seconds, and then the page has to start it again.
- A few hundred parentheses inside each other can still crash the engine, because it reads the whole formula before it takes the first step.
- With `batch_evaluate`, a row that runs out of budget comes back empty, without a message. Ask for that row alone to learn why.
- The README's list of functions is ahead of the code. We tried `len`, `clamp`, `switch` and `dateDiff`, and the engine does not know them. It does know `length` and `dateBetween`, and about 100 functions in all.

Each of those is a good first contribution. The engine has 11 tests, most of them about the budget, and `cargo test` runs them all.
