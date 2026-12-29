---
title: Repos for the end of the world
description: Two bits of code I’d want on a hard drive if the internet went away.
date: 2026-12-25
note: Pictures credited to REA and Heretic. Cropped to fit.
signed: false
featured: false
hidden: false
---
If the internet went away tomorrow, most of the tools I like would go with it. A backed-up repo is different. It’s a folder with all a project’s code, so once you have a copy on your own disk, nobody can take it down. My collection is at two repos for now, but it'll keep growing as I identify repos I think might be useful to back up. 

The numbers are only labels, not my personal rankings. Also, the scenario does assume I’ll still have electricity and a local model downloaded, which is representative of my current circumstances.

![Heretic starting up in a terminal: its name in big blue block letters, then the graphics card it found and the AI model it is loading](/assets/thoughts/heretic.png)

## **1. Heretic**

[Heretic](https://github.com/p-e-w/heretic) changes how an AI model behaves without training it again. You point it at a model that runs on your own computer, and by default it takes out the refusals, the part where the model says it can’t help you; this can be especially useful when trying to access certain restricted parts of the model that otherwise you would be locked out of. In a world where everything is forced to be regulated, from the knowledge that you are able to access (those who know!) to local AI models, it is refreshing to have a tool which allows you to fight back, even if it may be your own personal rebellion.

**Heretic works as such**: 

1. **Start with a finished model.** Heretic works on an open model, one you can download and run yourself, that has already been taught to refuse certain requests.
2. **Find the refusal pattern.** It shows the model ordinary questions and ones it would normally refuse, then compares what happens inside. The difference points to a "refusal signal", the pattern that appears when the model is about to say no.
3. **Turn that signal down.** Heretic makes small changes inside the model, so the signal gets weaker. It isn't teaching the model anything new, only weakening a habit.
4. **Check the result.** It measures two things: how often the model still refuses, and how far its ordinary answers have drifted from the original.
5. **Repeat and pick the best balance.** It does this many times with slightly different settings, looking for few refusals with little drift. The final model answers increasingly restricted requests that it would have turned down before.
6. **Use it carefully (or not!).** With other settings, the same idea can make a model flatter you less, or get to the point sooner. But some refusals are there for good reasons, so I don't think of it as a toy.
7. Oh, and one more thing: it just takes a few terminal commands to install and run the repo; Heretic does ALL of this for you. The commands:

   python3 -m venv \~/heretic-env

    source \~/heretic-env/bin/activate

    pip install -U heretic-llm

    heretic (model name)

And what intrigues me is that it takes an entire company to build one of these models, and then one person with a gaming PC can sit down and reshape it according to their fancy. 

Unfortunately, though, on 28 November 2026, its maker, Philipp Emanuel Weidmann, posted [a goodbye](https://github.com/p-e-w/heretic/issues/601) and archived the repo. You can still read it and copy the repo, but the original has stopped moving, so get to it!

![An AI agent is asked what a small Mac program does. REA opens it in a disassembler and answers: nothing, on purpose](/assets/thoughts/rea.jpg)

## **2. REA**

[REA](https://github.com/morluto/rea) stands for Reverse Engineer Anything. Reverse engineering, it's pretty self-explanatory compared to Heretic.

**How it works:**

1. Give your AI coding agent an app, game or website.
2. Ask it a question about how something works.
3. REA lets the agent look inside the software and investigate its underlying instructions.
4. The agent returns an answer backed by evidence, down to the exact instructions it found.
5. Use that knowledge to understand, modify or rebuild the software.

Heads up, it's a pretty heavy repo, around 2 gigabytes with the entire commit history for me, so be mindful when downloading it, and it bloats up your AI's context window pretty rapidly, around 400K gone, so KV cache headroom for local models is lower, but I feel, for the Pros that it offers, it's definitely one worth keeping on your disk. 

Everything good has a bad: REA is prone to traps, false assumptions and unexpected complexities. But if the people who built something are gone, and the documentation went with them, this might be your best shot at figuring out how it works. Definitely worth having around in case it's the end of the world.

Gotta love the open-source community! ❤️