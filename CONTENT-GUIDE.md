# Writing for What is the Best

Every essay, story and video is one text file in `src/content/stories/`.
Add a file, push it to GitHub, and it appears on the site.

## Add a new piece

1. Create a file in `src/content/stories/`. The file name becomes the web address,
   so use lowercase words joined by dashes:
   `twelve-neighbors-one-long-table.md` → `/read/twelve-neighbors-one-long-table/`
2. Copy the template below to the top of the file and fill it in.
3. Write the piece underneath the closing `---`.
4. Leave `draft: true` while you're working on it. Change it to `false` to publish.

```markdown
---
title: Twelve neighbors, one long table
dek: One sentence that makes someone want to read it.
keyword: how to host a neighborhood dinner
seoTitle: How to host a neighborhood dinner (for 12 people)
description: What happened when we invited the whole street to one long table — and a simple plan for hosting a neighborhood dinner of your own.
date: 2026-12-08
author: Your Name
topic: gather          # connect, relate, gather or build-up
format: story          # essay, story, activity or video
tryIt: Invite one neighbor over this week, even just for coffee.
featured: false        # true pins it to the top of the homepage
draft: true            # false = live on the site
# cover: /images/long-table.jpg
# coverAlt: Twelve people around a long table on a lawn at dusk
# video: https://www.youtube.com/embed/VIDEO_ID   (videos only)
---

Your first paragraph goes here. It gets the big coral first letter.

Another paragraph. Leave a blank line between paragraphs.

> A line in a quote block becomes the big pull quote.

## A section heading

More writing.
```

## The parts of a piece

| Field | What it's for |
| --- | --- |
| `title` | The headline. Keep it short and specific. |
| `dek` | The one-line summary under the title and on cards. |
| `keyword` | The one phrase people might search to find this piece. See `brain/07-seo.md`. |
| `seoTitle` | The title Google shows. Under 60 characters, includes the keyword. Leave out if `title` already works for search. |
| `description` | The summary Google shows under the link. 120–155 characters. |
| `date` | Publish date, as `YYYY-MM-DD`. Newest shows first. |
| `topic` | Which of the four themes it belongs to (see below). |
| `format` | `essay` (a reflection), `story` (something that happened), `activity` (something to do: prompts, a challenge, a plan), or `video`. |
| `tryIt` | The "Try it this week" prompt at the end. One small, doable action. |
| `cover` | Optional photo. Put the image in `public/images/` and write `/images/file-name.jpg`. Without one, the site draws a simple illustration for the topic. |
| `cover` (drawn) | Line-art covers in the site's style live in `public/images/covers/`. They're drawn by `design/covers/covers.py` — ask Claude to "draw a cover" for a new post. |
| `video` | For videos: the **embed** link. On YouTube: Share → Embed, and copy the `src` address. |

## The four topics

- **connect** — Walking into conversations expecting something good.
- **relate** — Listening for the best in someone's story.
- **gather** — Opening the door, hosting, making room for moments.
- **build-up** — Encouraging people out loud, and helping make it true.

## Writing tips that fit the site

- **Start with a real moment**, not an idea. The first paragraph gets a large drop cap, so make it count.
- **One pull quote per piece.** Use a single `>` line for the sentence you'd want someone to screenshot.
- **End with an action.** The `tryIt` box should be something a reader could do tomorrow.
- **Aim for 600–1,500 words.** Reading time is calculated automatically.
- **Write to be found.** Fill in `keyword`, `seoTitle` and `description`, use the keyword naturally early on, and link to 2–3 other pieces. Full guide: `brain/07-seo.md`.

## Other things you can edit

- **The daily question** on the homepage: `src/data/questions.ts`. One question per line, in quotes, ending with a comma.
- **Host ideas**: `src/data/host-library.ts`. See `brain/host-quiz.md` for how to add an idea and how the quiz scores.
- **Site name, menu and newsletter**: `src/site.config.ts`.
- **About page**: `src/pages/about.astro` — the paragraphs are plain text between `<p>` and `</p>`.

## The sample post

`src/content/stories/the-morning-i-stopped-rehearsing-the-worst.md` is a sample so you can
see how a piece looks. It's a draft, so it's hidden on the live site. Rewrite it in your own
words or delete it.
