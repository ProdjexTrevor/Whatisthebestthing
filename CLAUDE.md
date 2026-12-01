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

## Hard rules for content

- **Never invent** personal stories, people, events, dialogue, quotes, statistics or studies.
  Use only what the owner provided or what's in `brain/sources.md` with a link.
  Where a true detail is needed and missing, write `[[YOU: what's needed]]`.
- **Never set `draft: false`** or remove a draft flag unless the owner explicitly asks to publish.
- **Never use a story about another person** whose story file says `permission: not yet`.
- No emoji, no hashtags, no clickbait headlines. Sentence-case titles.
- Every essay or story has exactly one pull quote (a single `>` line) and a `tryIt`.

## Post files

Posts live in `src/content/stories/<kebab-case-title>.md`. The front matter must match
`src/content.config.ts` or the build fails:

```yaml
title: string
dek: one sentence
date: YYYY-MM-DD        # planned publish date from brain/calendar.csv
author: string          # default: What is the Best
topic: connect | relate | gather | build-up
format: essay | story | video
tryIt: one doable action
featured: false
draft: true
# cover: /images/file.jpg   coverAlt: …   video: embed URL (videos only)
```

The first paragraph gets a drop cap, so it must start with a letter (not a quote mark).

## Keep the brain up to date

- When you draft from an idea, set its status to `drafting` in `brain/idea-bank.md` and `brain/calendar.csv`.
- When the owner publishes, set both to `published`.
- When you use a story file, fill in its `used_in:` line.
- When the owner corrects the voice the same way twice, offer to add the rule to `brain/03-voice.md`.

## Checking work

Run `npm run build` after adding or changing posts; fix any front-matter errors it reports.

## Git

Commit content changes with a short message like `Draft: The first text (G05)`. Push only when asked.
