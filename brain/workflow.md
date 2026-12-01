# Drafting workflow: from idea to published post

You bring the idea and the real story. Claude drafts in the brand voice. You edit and publish.

## The steps

### 1. Pick the idea
From [calendar.csv](calendar.csv) (what's next) or [idea-bank.md](idea-bank.md) (anything).

### 2. Give Claude the raw material
Write story notes in [stories/](stories/) using the template, or just tell Claude in a message.
The more specific, the better: names, places, what was said, what you were worried about.

### 3. Ask for a draft
Open Claude Code in this repo and say something like:

> Draft G02 using my story in brain/stories/2027-01-first-dinner.md

or

> /draft-post The text I almost didn't send — here's what happened: …

Claude will:
1. Read the core belief, voice guide, pillars and formats.
2. Write a short **brief** first (angle, pillar, format, the moment, the pull quote, the try-it) and show it to you.
3. Write the full draft as `src/content/stories/<name>.md` with `draft: true`.
4. Mark gaps it couldn't fill truthfully as `[[YOU: …]]` instead of inventing details.
5. Update the idea bank and calendar status to `drafting`.

### 4. Edit until it sounds like you
- Read it out loud. Anything you wouldn't say, change.
- Fill every `[[YOU: …]]` gap.
- Tell Claude what to fix ("shorter opening", "less polished", "I'd never say 'journey'").
- **If you keep making the same correction, add it to [03-voice.md](03-voice.md).** That's how the drafts improve.

### 5. Check before publishing
- [ ] No `[[YOU: …]]` left
- [ ] Every fact, number or quote is in [sources.md](sources.md) with a link
- [ ] Anyone named or recognizable has said OK (see [stories/README.md](stories/README.md))
- [ ] Has a pull quote (`>`) and a `tryIt`
- [ ] Search: `keyword`, `seoTitle` (under 60 characters) and `description` (120–155) filled in
- [ ] Keyword appears naturally in the first 100 words and one subheading
- [ ] 2–3 links to other pieces on the site
- [ ] Preview it with `npm run dev`

### 6. Publish
Change `draft: true` to `draft: false`, commit and push. Ask Claude to mark it `published` in the
idea bank and calendar.

### 7. Repurpose
> /weekly-pack G02

Claude drafts the weekly question email, social captions, a pull-quote line and 3 new daily
questions from the finished piece.

## Claude's rules for drafting (summary — full rules in CLAUDE.md)

- Never invent personal stories, people, quotes or statistics.
- Never publish (set `draft: false`) unless you ask.
- Follow the voice guide over its own habits.
- Keep the site's required fields so the post builds.
