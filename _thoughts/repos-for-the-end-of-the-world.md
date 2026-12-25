---
title: Repos for the end of the world
description: Two bits of code I’d want on a hard drive if the internet went away.
date: 2026-12-25
featured: true
hidden: true
note: Pictures from the Heretic and REA repos, cropped to fit.
---
If the internet went away tomorrow, most of the tools I like would go with it. A repo is different. It’s a folder with all of a project’s code inside, so once there’s a copy on your own disk, nobody can take it down. I’ve started a folder of the ones I’d want to keep, and it has two in it so far. The numbers are only labels, not a ranking. The plan does assume I’ll still have electricity.

![Heretic starting up in a terminal: its name in big blue block letters, then the graphics card it found and the AI model it is loading](/assets/thoughts/heretic.png)

## 1. Heretic

[Heretic](https://github.com/p-e-w/heretic) changes how an AI model behaves without training it again. You point it at a model that runs on your own computer, and by default it takes out the refusals, the part where the model says it can’t help you. It does that by trying lots of small changes inside the model. After each one it checks how often the model still refuses, and how far its answers have drifted from the original, and it looks for the best balance of the two. With other settings it can make a model flatter you less, or get to the point sooner. Some refusals are there for good reasons, so I don’t think of it as a toy. What gets me is that one person with a gaming PC can reshape something that took a whole company to build. It also has the right story for this list. On 28 November 2026 its maker, Philipp Emanuel Weidmann, posted [a goodbye](https://github.com/p-e-w/heretic/issues/601) and archived the repo. You can still read it and copy it, but the original has stopped moving. I saved mine on 19 December.

![An AI agent is asked what a small Mac program does. REA opens it in a disassembler and answers: nothing, on purpose](/assets/thoughts/rea.jpg)

## 2. REA

[REA](https://github.com/morluto/rea) stands for Reverse Engineer Anything. Reverse engineering means taking a finished thing apart to work out how it was made. You give your AI coding agent an app, a game or a website and ask a question about it. REA lets the agent look inside, and the answer comes back with the evidence, down to the exact instructions it found. In the picture it opens a tiny Mac program called *true* and finds out that it does nothing, on purpose. One of the project’s own examples takes the dinosaur game, finds the rule that makes it speed up, and rebuilds it with a speed slider. It’s meant for software you own or have permission to look at. If the people who made something are gone, and the manual went with them, this is how you’d find out how it works.
