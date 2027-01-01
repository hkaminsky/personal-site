# Case study guide

How to turn notes, materials, and images into a project page on harrisonkaminsky.com. It's written for AI agents, and works for people too.

Read this before writing or editing anything in `src/content/projects/`. For how the site itself is built, see [`agent_context.md`](agent_context.md).

## The short version

1. Read all the materials, and at least two of the pages listed under [Examples](#examples).
2. Draft the page using only facts you can point to. Collect the gaps as questions.
3. Show Harry the full text and a preview before opening a pull request.
4. Make the changes, build, and check the page.
5. Merge only when Harry says so. Merging to `main` publishes the site.

## What to work from

A page needs the following. Look for it in the materials first, then ask about whatever is missing in one short list.

- What the client or product does, and roughly when the project happened
- What the client wanted, and why then
- The main decisions, and the reasons behind them
- What was designed, built, or launched
- Harry's title on the project, and the company they did it with
- Results, awards, or press, each with a source
- Images or video, and a public link if there is one

Harry leads the projects they write about, so there's no need to ask whether they did. Their title does vary: product manager at Work & Co, producer at R/GA. If the materials describe the role differently, follow the materials, as the Merch Aid page does.

Don't hold up a draft for a missing detail. Write around it and list the question alongside the draft.

## Facts

**Never make anything up.** That covers results, numbers, dates, quotes, awards, names, and reasons for a decision.

- You can infer a connection the materials support, such as which goal a feature served. Tell Harry which connections you inferred so they can confirm them.
- You can describe what a screenshot clearly shows. List those details for Harry to check as well.
- If there are no results, don't claim or hint at any. Cruise Critic has none, and the page works without them.
- If something didn't launch, say so plainly and briefly. See the end of the AccuWeather page.
- Use award names and levels exactly as given, and check them against `src/content/awards/`. If two sources disagree, ask.

This repo is public, including branches, pull requests, and pages marked `draft: true`. The password on project pages is only a light deterrent. If anything in the materials might not be meant for the public, ask before you push it.

## Structure

Most pages are 400 to 475 words with three to eight images. There's no fixed template, but this order is a good start for a new page:

1. **Lead image or video.** It goes above the text.
2. **Background.** Say what the product is and what the project was, so someone who has never heard of it can follow. Don't open with a side event or a detail that needs explaining.
3. **Role.** One or two sentences within the opening paragraphs, such as "I led the project as the product manager."
4. **Goals and approach.** What the client wanted, and the main idea or constraint that shaped the work.
5. **Three to six sections.** Build each one around a decision or a problem, and put the reason before the feature.
6. **Ending.** Stop when the story is done. A late addition, a handoff, or what happened next can go here. Don't add a summary or a list of lessons.

Keep the order easy to follow. Each section should make sense from what came before it, without jumping back and forth in time. Give the most space to what mattered most, and keep side stories to a couple of sentences near the end. The MEATER section on the Traeger page is a good example.

On a new page, leave out "My role" and "What I'm proud of" sections. Work the useful parts into the text instead.

## Voice

Write like an experienced product leader explaining the work to a peer: calm, specific, and plain. The decisions should show the experience, so the text doesn't have to claim it.

- Use "I" for what Harry led or owned, and "we" for what the team made.
- Use short, complete sentences and everyday words. Explain or avoid jargon and acronyms, such as AOV or PDP.
- Say what a feature does for someone, then stop.
- Write headings that say what the section is about, in sentence case. "Protecting ad revenue" is better than "The challenge".
- Use paragraphs for the story. Keep bullets and bold text rare.
- Use American spelling and the serial comma. Avoid em dashes on new pages.

**Avoid wording that sells**

| Instead of | Write |
| :--- | :--- |
| "A game-changing, best-in-class experience" | What it does, and who it helps |
| "I was the glue between teams" | "I led the project across creative, technology, and delivery" |
| "We did the hard work of adapting the assets" | "We adapted the assets" |
| "I helped with" or "I got to work on", when Harry led it | "I led" or "I owned" |
| A list of routine tasks, such as running meetings | The decision or outcome those tasks led to |

**Avoid wording that sounds like AI wrote it**

- Dramatic labels, such as "the bittersweet ending" or "the turning point"
- "It wasn't just a store, it was a destination," and other "not X, but Y" lines
- Short, punchy fragments for effect, or groups of three everywhere
- Closing lines that restate the point or reach for a bigger meaning
- Words like "seamless", "elevate", "unlock", "robust", "delve", and "testament"

Read the draft aloud. If a sentence could describe any project, cut it or make it specific.

## Editing an existing page

If Harry wrote the page, start from their text and change as little as possible. Keep the order, headings, and sentences, and fix only what was asked about. Don't add facts, awards, or a new structure along the way.

Samsung and Merch Aid are mostly Harry's original writing. They use bullets, em dashes, and "My role" sections, and that's intentional. Don't bring them in line with this guide unless asked.

For any edit, compare the new version with the old one, line by line. List what you changed or cut, and bring back anything that was worth keeping.

## Adding the page

**Files**

- Text: `src/content/projects/[Name]/[Name].md`, with hyphens instead of spaces. The address comes from the folder and file name, so `Cruise-Critic/Cruise-Critic.md` becomes `/projects/cruise-critic/cruise-critic/`.
- Images: `public/project-images/[name]-images/`

**Starting point**

```markdown
---
title: "Project name"
description: "One line on what the project was"
date: "2024-05-01"
demoURL: "https://www.example.com"
---

![What the lead image shows](/project-images/name-images/home.webp)

Background.

Role, goals, and approach.

## A decision or problem

Why it mattered, then what we did.

![What this image shows](/project-images/name-images/feature.webp)
```

- `description` appears on the project card, so keep it under about 70 characters.
- `date` sets the order, newest first. The home page shows the newest three projects, so tell Harry if the new page will push one off. Ask if you don't know the date.
- `demoURL` adds a "View" link. Leave the line out if there's no public page.
- The page title comes from `title`, so start headings in the text at `##`.

**Images**

- Save them as WebP, at most 1920px wide and ideally under 200 KB. Don't enlarge small ones.
- Use lowercase file names with hyphens that say what's in the image.
- Put each image right after the text it supports. Use only the ones that help, and tell Harry which you left out.
- Write alt text that describes what's in the image: "Cruise search results with quick filters, pricing, and reviews".
- Check screenshots for real names, emails, or other personal details.

For a YouTube video, copy the embed block from `Gatorade.md`, then change the video ID and `title`.

**Related places**

- Add awards as their own files in `src/content/awards/`, copying the format of an existing one.
- The project list description in `src/consts.ts` names a few clients. Suggest a change if the new project belongs there, but don't make it without asking.

## Checking it

1. Run `pnpm build` and `pnpm lint`. The build fails if an image is missing.
2. Run `pnpm preview`, and look at the page on desktop and phone widths, in light and dark mode. Project pages ask for a password, which is set in `src/consts.ts`. Leave it as it is.
3. Check the card on `/projects/` and the home page.
4. Check every fact in the text against the materials one more time.

`draft: true` hides a page everywhere, including in local previews, so leave it off while you check.

## Sharing and publishing

Send Harry:

- The full text, with desktop and phone previews
- Anything you inferred or read from a screenshot
- What you left out of the materials, and why
- Your questions, in one short list

Once Harry approves the text, open a pull request and ask before merging. After it merges, wait for the publish to finish, then check that the live page shows the new text and all its images. Merge one pull request at a time, because overlapping publishes can fail. If one does, re-run the failed job.

## Examples

| Page | Good example of |
| :--- | :--- |
| [Gatorade](src/content/projects/Gatorade/Gatorade.md) | The overall model: a clear question up front, a short role, and sections built around decisions |
| [Traeger](src/content/projects/Traeger/Traeger.md) | Opening with background, tying features to goals, and keeping a side story short |
| [Cruise Critic](src/content/projects/Cruise-Critic/Cruise-Critic.md) | Research and strategy work with no published results |
| [AccuWeather](src/content/projects/AccuWeather/AccuWeather.md) | Explaining a complex product, and being plain about work that didn't launch |
| [Samsung](src/content/projects/Samsung/Samsung.md) and [Merch Aid](src/content/projects/Merch-Aid/Merch-Aid.md) | Harry's own storytelling, for campaign work |

When Harry gives feedback that should apply to future pages, suggest an update to this guide.
