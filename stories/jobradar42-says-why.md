---
title: "The job alert that explains itself"
description: "jobRadar42 watches the job pages of companies you choose, reads each new ad, and writes to you only when it can say why it fits."
project: jobRadar42
label: jobRadar42
date: 2026-12-30
cover: job-radar-score.webp
alt: "A lime page with the score 83 out of 100, the words: It sends you a message, and three of the reasons: the title, the place and the skills."
tone: lime
link: https://github.com/Univers42/jobRadar42
linkText: Get the source
authors: univers42
tags: [tools]
---
Job alerts fail in two ways. Some send everything, and after a week you stop opening them. Others send a few and hide the rest, and you never learn what they left out.

jobRadar42 reads the job pages of the companies you picked. It gives every new ad a score out of 100 and writes down the reason for every point it gave or refused.

```situation
You have | A list of companies you would like to work for, and no time to open their pages every morning.
You do | Describe what you can do and what you accept, and leave the radar running.
You get | A Telegram message when a new ad fits, with the score and the reasons.
```

## Read an ad the way it does

Here is the part of the project that reads and scores. It is written in Go, and we compiled that same code so it runs in your browser. Change the ad, or change yourself.

```demo
job-radar | Will it write to you? | Pick an ad or rewrite it, then change your skills, your city or your years of experience. The scoring is the project's own code. The ads are invented, and nothing you type leaves this page.
```

Skills count most, then the level, the place, the years of experience and the languages. From 60 points up, it writes to you.

Four things can reject an ad whatever its score: the job title, the level, the place and the languages. Missing years of experience only cost points. They never reject an ad by themselves.

When an ad does not mention something, the radar does not guess. It marks it as unknown and gives half the points.

> Silence in an ad is not a no.

## Try it without telling anyone

The project comes with a pretend job site and a pretend Telegram, so you can watch a full round with no account and no real company. You need git and Go 1.27.

```sh
git clone https://github.com/Univers42/jobRadar42.git
cd jobRadar42
go build -o jobradar ./cmd/jobradar
```

1. Save this as `me.json`. It describes you, the page to watch, and how often the program wakes up.

```json
{
  "storage": {"driver": "sqlite", "path": "radar.db"},
  "tick": {"interval": "2s", "deadline": "12s", "lease_ttl": "1m"},
  "governor": {"limits": [{"resource": "scheduler_invocations", "period": "month", "class": "billing", "limit": 14000000}]},
  "http": {"listen": "127.0.0.1:8090"},
  "providers": {"greenhouse": "http://127.0.0.1:8091", "allow_private_networks": true},
  "telegram": {"api_base_url": "http://127.0.0.1:8091", "token_env": "JOBRADAR_TELEGRAM_TOKEN", "allowed_user_ids": [1001], "chat_id": 1001},
  "discovery": {
    "user_ids": ["me"],
    "seeds": [{"provider": "greenhouse", "token": "orbit", "company_name": "Orbit Workshop", "priority": "high"}]
  },
  "candidate": {
    "user_id": "me", "telegram_user_id": "1001", "chat_id": "1001", "enabled": true,
    "titles": ["Backend Engineer"], "skills": ["Go", "SQL"], "experience_years": 1,
    "accepted_seniority_levels": ["junior"], "locations": ["Lyon"], "remote_policies": ["remote", "hybrid"]
  }
}
```

2. In one terminal, start the pretend servers:

```sh
JOBRADAR_STORAGE_DRIVER=memory JOBRADAR_HTTP_LISTEN=127.0.0.1:8091 ./jobradar mock
```

3. In a second one, start the radar:

```sh
JOBRADAR_TELEGRAM_TOKEN=pretend ./jobradar -config me.json serve
```

4. Give it a few seconds. The first visit is silent on purpose: whatever is already on the page is not news. Then publish an ad from a third terminal:

```sh
curl -X PUT http://127.0.0.1:8091/_mock/jobs/greenhouse/orbit/3 -d '{"title": "Junior Backend Engineer", "location": {"name": "Lyon, France"}, "content": "Hybrid. Required: Go, SQL."}'
```

5. The radar visits a page like this one about every five minutes, so make a coffee. Then look at what it sent:

```sh
curl http://127.0.0.1:8091/_mock/sent
```

In our run the message arrived five minutes after the ad, with 88 points out of 100.

Then we added Docker to our skills and published three ads at once. The junior one for Lyon now asks for Docker and would like Kubernetes. Two small shortcuts of ours make the conversation easier to read.

```terminal
job-radar-message
```

The senior job and the one in Berlin did not make a sound. The one in Lyon arrived with its reasons.

## Under a message, there are buttons

You can open the ad, save it, ignore it, or mark it as applied. You can also press "More like this" or "Less like this". The bot records the answer, but the scoring does not read it. No button applies for you or writes to a recruiter: the project's own rules forbid it.

The bot answers questions as well. `/top` lists the best matches, `/sources` says when each page was last visited, and `/pause` stops everything until `/resume`.

For real use, you replace the two pretend addresses with the real ones, which are in `configs/jobradar.example.json`, and give it the token of a Telegram bot of your own. It can read the public job lists of three services that many companies use: Greenhouse, Lever and Ashby.

## It would rather stop than cost you money

The plan is to run it for free on a cloud service, and free offers end the moment you go over them. So the radar keeps a count of everything it uses. As it gets near a limit it slows down, and then it pauses before the limit is reached.

That cloud version is written and has only been checked offline. Nothing has been deployed. What we ran is the version for your own computer.

Two rough edges, from our tests. A mistake in `me.json` gets you two words, "invalid configuration", and no hint about the line. And the reader understands "at least 3 years of experience" but missed "at least 1 year of experience", which it treated as unknown.
