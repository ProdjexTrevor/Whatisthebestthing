---
name: draft-post
description: Draft a What is the Best post (essay, story or video write-up) in the brand voice from an idea ID, a working title or the owner's story notes. Use when the owner asks to draft, write or start a post.
---

# Draft a post

The owner gives an idea: an ID from `brain/idea-bank.md` (like `G02`), a working title, a story
file in `brain/stories/`, or raw notes in the message.

## 1. Load the brain
Read `brain/01-core-belief.md`, `brain/03-voice.md`, `brain/04-pillars.md`, `brain/05-formats.md`, `brain/07-seo.md`.
Find the idea in `brain/idea-bank.md` and its row in `brain/calendar.csv` (for the date).
Read any story file the owner names, and check its `permission:` line.

## 2. Write a brief and show it first
Keep it short:
- **Working title** (sentence case, specific)
- **Search:** keyword (from the idea's Target search; if web search is available, check Google-style
  autocomplete and "People also ask" angles and suggest a better phrase if one fits), `seoTitle`,
  `description`, the file name/URL, and the question-style `##` subheading
- **Internal links:** 2–3 existing posts or pages to link to
- **Pillar / format**
- **The moment** it opens on (from the owner's material only)
- **Old question → new question** in this situation
- **Pull quote** (draft line)
- **Try it this week** (one doable action, ideally with another person)
- **What's missing** — the true details you need from the owner

If key material is missing (e.g. the idea says "needs your story" and none was given), ask for it
in one short message before drafting. If the owner says to go ahead anyway, draft with
`[[YOU: …]]` placeholders.

## 3. Draft
Follow the format's shape in `05-formats.md` and the voice guide exactly.
- Never invent people, events, dialogue, quotes, numbers or research. Use `[[YOU: …]]` for gaps.
- First paragraph starts with a letter (drop cap). One `>` pull quote. No emoji or hashtags.
- Apply the SEO rules in `CLAUDE.md` and `brain/07-seo.md`: keyword early and natural, a
  searcher-style subheading, a practical answer, internal links to pages that exist.
- Save to `src/content/stories/<keyword-based-kebab-name>.md` with front matter matching `CLAUDE.md`,
  `date` from the calendar (or the owner's date), and `draft: true`.

## 4. Update the brain
- `brain/idea-bank.md` and `brain/calendar.csv`: status → `drafting`.
- Story file: fill in `used_in:` with the post file name.

## 5. Check and hand over
Run `npm run build` and fix any errors. Then tell the owner, briefly:
the file name, the `[[YOU: …]]` gaps to fill, and one or two places where their own words would
make it stronger. Don't paste the whole draft back unless asked.
