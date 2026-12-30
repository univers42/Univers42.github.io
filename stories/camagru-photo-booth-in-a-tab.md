---
title: "A photo booth in a browser tab"
description: "Pick a frame, strike a pose, share the result. Canagrou is a small photo network in plain PHP, and it draws its own moving pictures."
project: Canagrou
label: Canagrou
date: 2026-12-30
cover: camagru-feed-cover.webp
alt: "A post in a photo feed. A cartoon cactus with raised arms smiles inside a frame of coloured squares, with one like and one comment under it."
clip: camagru-booth.mp4
tone: coral
link: https://github.com/Univers42/Canagrou
linkText: Get the source
authors: univers42
tags: [apps]
---
A real photo booth has a rule that phones have forgotten. First you choose the frame, then you pose. The frame is on the glass while you make your face, so you can lean into it.

Canagrou puts that booth in a web page. You pick one of seven overlays, it appears on top of your webcam, and only then does the button wake up. Until you choose, it says "Select an overlay first", and it means it.

```situation
You have | A party in another city, and friends who want proof that you dressed up.
You do | Choose a frame, wave, and press the GIF button.
You get | A short moving picture in a feed where your friends can answer.
```

## Our model is a cactus

We did not want to put anybody's face in this story. So we drew a cactus, taught it to wave, and gave it to the browser in place of a webcam. Everything around the cactus is the real program.

![A cartoon cactus waves in a webcam window. Frames appear over it one after the other, a photo is taken, then a moving picture is recorded, and both land in a column on the right.](camagru-booth.mp4 "Three frames tried, one photo, one moving picture. The cactus is our drawing, playing the part of the webcam.")

The photo is one click. The moving picture takes five shots, 400 milliseconds apart, so you have about two seconds to do something worth watching. No camera on your computer? The second tab takes a picture from your disk, in JPEG, PNG or WebP, up to 5 MB.

## Somebody has to look at it

A booth keeps your strip in a slot on its side. This one hangs it on a wall. Every picture goes to a shared gallery, and people with an account can like it and write under it.

We made two accounts, nora and tariq. Here is tariq, being kind.

![In a feed of cactus photos, a click turns the heart red, a comment box opens, and somebody writes: Best hair in the building.](camagru-feed.mp4 "The like and the comment go through without loading the page again.")

And here is what nora finds in her mail a moment later.

![An e-mail with a violet header. It says: Hi nora, tariq commented on your photo, and quotes the comment above a button called View in Gallery.](camagru-mail.webp "One switch in the settings turns these letters off.")

## Set up your own booth

You need Docker and `make`. The Makefile starts four things together: the web server, PHP, the database, and a mailbox that catches every letter the site sends. On Linux, run `chmod 777 public/uploads` before `make run`, because the web server must be allowed to write your pictures there.

```sh
git clone https://github.com/Univers42/Canagrou
cd Canagrou
make run
```

1. Open `http://localhost:8080` and create an account.
2. Open the mailbox at `http://localhost:8026`. Your confirmation letter is there, because no letter leaves your computer. Click the link in it.
3. Log in, open the "Create" page and allow the webcam.
4. Choose a frame. Smile.

A note on our own test: we ran the same parts by hand inside a single container, so we can speak for the site and not for those exact four boxes. And this booth stands on your own computer. For friends in another city, you must put it on a server with a secure address (https), or their browsers will refuse the webcam.

## Where the frame gets glued on

What you see on the glass is only a preview. When you press the button, the browser sends the bare photo and the name of the frame, and the server puts the two together.

It does so without a framework. The application is about 4,000 lines of PHP, including its own router and its own guard against forged forms. Five wrong passwords in a minute, and the login makes you wait.

The part we like best is smaller. The drawing tools that PHP uses here can save a still GIF, but they have no function to make it move. So there is a class of 154 lines, `GifEncoder.php`, that takes the still pictures apart and writes them back as one file, with a delay between them and a note that says "repeat for ever". Our waving cactus came out at 669 KB.

## Two loose screws

- After each photo, the page complains in a small window: "Cannot set properties of null". The picture is safe. The script wants to update the number next to "My captures" and looks for an element called `capture-count`, which the page does not have. Until somebody adds that name, the counter only moves when you load the page again.
- The page loads its styling from the internet, so the booth looks undressed without a connection.

There is also a folder with a phone version, written in Flutter. We have not opened that one yet.

The first screw is one attribute in one file. If you have been looking for a first contribution, it is waiting next to the cactus.
