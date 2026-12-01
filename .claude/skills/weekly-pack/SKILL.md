---
name: weekly-pack
description: Turn a finished What is the Best post into the weekly question email, social captions, a pull-quote line and new daily questions. Use when the owner asks for the weekly email, social posts or a repurposing pack for a post.
---

# Weekly pack from one post

Input: a post file in `src/content/stories/` or an idea ID.

1. Read the post, `brain/03-voice.md` and `brain/05-formats.md` (weekly email and social sections).
   Find the week's `weekly_question` in `brain/calendar.csv`.
2. Write `brain/packs/<post-file-name>.md` containing:
   - **Weekly email** (under 250 words): subject line; the question of the week; a two-paragraph
     short version of the piece; a link line `Read the full piece: /read/<post-file-name>/`;
     one "try it" line.
   - **Pull quote** for a graphic (the post's `>` line, or a shorter one from the post).
   - **3 social captions**: one built on the pull quote, one on the try-it, one asking readers to
     reply with their own answer. No hashtags, no emoji.
   - **3 daily questions** inspired by the piece, each one sentence under 25 words.
3. Use only what's in the post. No new facts, people or quotes.
4. Ask whether to add the daily questions to `src/data/questions.ts`; add them only if the owner says yes.
5. Tell the owner the file name in one line.
