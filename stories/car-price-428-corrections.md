---
title: "428 small corrections"
description: "Nobody tells this program how to price a used car. It draws a line, measures how wrong it is, and moves the line a little. Then it does that again."
project: ft_linear_regression
label: Linear regression
date: 2026-12-30
cover: car-price-cover.webp
alt: "A graph drawn by the program: 24 cars as dots, and a straight line that falls from 8,000 to 3,400 as the kilometres go up."
clip: car-price.mp4
tone: lime
link: https://github.com/Univers42/ft_linear_regression
linkText: Get the source
authors: univers42
tags: [ai]
---
Here are 24 used cars. For each one we know two things: how far it has been driven, and what it cost. A 25th car arrives with 50,000 km on it. What is it worth?

You could put a ruler on the graph and trace a line through the dots. This program has no ruler and no eyes. It begins with a line that is wrong, and it corrects it.

```demo
car-price | Watch it learn | Make a few corrections one at a time, then let it learn. The red lines are its mistakes.
```

These are the 24 cars in the project's data file. The program itself is written in Python. For this page we rewrote its few lines of arithmetic in JavaScript, and compared both after 1, 10, 100 and 428 corrections: every digit is the same.

## Learning, without the mystery

Look at the red lines. Each one is the distance between a real price and what the line would have guessed. The program adds them up and asks two questions. Should the line go higher or lower? Should it tilt more or less? Then it moves a little in the better direction.

That is one correction, and it is all the program knows how to do. People call it gradient descent, which means walking downhill. The hill is the size of the mistake.

After the first correction the line points *up*, as if cars gained value on the road. By the seventh it has turned. After 428 one more would change nothing worth measuring, so the program stops.

> After the first correction, it believes that cars gain value on the road.

```situation
You have | A list of things that were sold, with one number that explains the price.
You do | Put it in `data.csv` and run `python3 train.py`.
You get | A formula with two numbers, and a figure that says how far to trust it.
```

## From nothing to a price

You need Python 3.10 or later. There is nothing to install.

```sh
git clone https://github.com/Univers42/ft_linear_regression && cd ft_linear_regression
python3 train.py
python3 predict.py 50000
```

Ask for a price before the training and the answer is 0. That is correct. It has not seen a car yet.

```terminal
car-price
```

The result is easy to read aloud. A car that has never been driven would cost about 8,500, and every 1,000 km takes away about 21. So the 25th car is worth around 7,400.

`precision.py` then says how good the line is. It explains 73% of the differences in price, and a typical guess is wrong by about 670. That is honest, and not very good. Age, brand and dents also matter, and the program has never heard of them.

`plot.py` draws the graph. In the terminal it uses letters and dots. It also writes a picture, line by line, without a drawing library. (If you have one called matplotlib, it uses that instead, unless you add `--svg`.)

![The graph written by the program: 24 blue dots and an orange line going down, with kilometres at the bottom and prices on the left.](car-price-plot.webp "The picture that `plot.py` writes by itself.")

## Two ways to get lost

Go back to the demo and set the size of a correction to 2. Each step now jumps over the answer and lands further away on the other side. After ten steps the line has left the picture. The real program notices, saves nothing and asks for smaller steps.

The other trap is hidden in the data. Kilometres are counted in tens of thousands, so a tiny change of tilt has a huge effect, and no step size suits both questions at once. The program first squeezes the kilometres and the prices into numbers between 0 and 1. It learns there and converts the answer back at the end. Without that, it would need billions of corrections.

## The long way, and a short cut

The exercise comes from the 42 school, and its rule is that no library may do the work. Every step of the reasoning is there to be read, in one file of about 200 lines.

There is one short cut, and it is a good one. For each correction the plain version looks at every car again. But the sums it needs always come from the same five averages, so `train.py --fast` calculates those once and never opens the list again. With 100,000 invented cars, 1,000 corrections took the plain version 30 seconds on our busy test computer. The fast one needed 0.05.

What it cannot do is bend. Give it a car with 400,000 km and the straight line offers to pay you to take it away.
