# What is the Best — instructions for Claude

This repo is the website for **What is the Best**, a brand built on one question:
*what is the best thing that could happen?* It's an Astro site (see README.md). The owner writes
posts with Claude's drafting help.

## Before writing any content

Read, in this order:
1. `brain/01-core-belief.md`
2. `brain/03-voice.md` — **follow it over your own habits**, including the "Your own voice" section
3. `brain/04-pillars.md` and `brain/05-formats.md`
4. Any story notes in `brain/stories/` the owner points to
5. `brain/02-audience.md` when choosing an angle
6. `brain/07-seo.md` — every post is written to be found in search

## Hard rules for content

- **Never invent** personal stories, people, events, dialogue, quotes, statistics or studies.
  Use only what the owner provided or what's in `brain/sources.md` with a link.
  Where a true detail is needed and missing, write `[[YOU: what's needed]]`.
- **Publishing:** the owner set up scheduled publishing (Dec 3, 2026): three posts a week, Mon/Wed/Fri,
  going live automatically on their `date`. A finished post for a calendar slot is saved with
  `draft: false` and its future date — that *schedules* it. Never schedule a post that still has a
  `[[YOU: …]]` gap, uses an unapproved story, or isn't on `brain/calendar.csv`; keep those `draft: true`.
  Never set `draft: false` with today's or an earlier date (that publishes immediately) unless the
  owner asks to publish now. To hold a scheduled post, set it back to `draft: true`.
- **Never use a story about another person** whose story file says `permission: not yet`.
- No emoji, no hashtags, no clickbait headlines. Sentence-case titles.
- Every essay, story or activity has exactly one pull quote (a single `>` line) and a `tryIt`.

## Post files

Posts live in `src/content/stories/<kebab-case-title>.md`. The front matter must match
`src/content.config.ts` or the build fails:

```yaml
title: string
dek: one sentence
keyword: the one search phrase this piece targets (from the idea bank's Target search)
seoTitle: under 60 characters, contains the keyword (omit only if `title` already does)
description: 120–155 characters, keyword once, says what the reader gets
date: YYYY-MM-DD        # planned publish date from brain/calendar.csv
author: string          # default: What is the Best
topic: connect | relate | gather | build-up
format: essay | story | activity | video
tryIt: one doable action
featured: false
draft: true
# cover: /images/file.jpg   coverAlt: …   video: embed URL (videos only)
```

The first paragraph gets a drop cap, so it must start with a letter (not a quote mark).

## Search (SEO) rules for every post

Follow `brain/07-seo.md`. In short:
- The display `title` stays in brand voice; `seoTitle` and `description` carry the search phrase.
- Keyword in the first 100 words, naturally. Never more than 3–4 times per 1,000 words.
- At least one `##` subheading phrased the way people search (often a question).
- A clear, practical answer to the search somewhere in the piece (after the opening scene).
- 2–3 internal links to other posts or `/host/`, with descriptive link text. Link only to pages that exist.
- File name = short, readable, close to the keyword. Never rename a published post's file.
- Don't target a keyword another post already uses — check the idea bank.
- Readability wins: if an SEO change makes a sentence worse, don't make it.

## Keep the brain up to date

- When you draft from an idea, set its status to `drafting` in `brain/idea-bank.md` and `brain/calendar.csv`.
- When the owner publishes, set both to `published`.
- When you use a story file, fill in its `used_in:` line.
- When the owner corrects the voice the same way twice, offer to add the rule to `brain/03-voice.md`.

## Checking work

Run `npm run build` after adding or changing posts; fix any front-matter errors it reports.

## Scheduled publishing

`.github/workflows/scheduled-publish.yml` runs every morning at 5 a.m. Central. If a post is dated
today, it logs it in `brain/publish-log.md` and pushes, which makes Vercel rebuild the site so the
post appears. The site build hides posts dated after today (Kansas City time).

## Git

Commit content changes with a short message like `Draft: The first text (G05)` or
`Schedule: <title> (<date>)`. Pushing scheduled posts and calendar updates to `main` is part of the
owner's standing setup; push other changes only when asked.
