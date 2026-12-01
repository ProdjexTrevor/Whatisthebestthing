# Formats

Each format has a job, a length and a shape. The site's `format` field supports `essay`,
`story`, `activity` and `video`; the questions live in `src/data/questions.ts` and the weekly email.

## Essay — `format: essay`
**Job:** a reflection that reframes something ordinary.
**Length:** 800–1,500 words · 4–7 min read.
**Shape:**
1. Scene (1–2 paragraphs) — a real moment, usually a small worry.
2. The old question — what we were bracing for.
3. The new question — asked right there.
4. What changed (with a `##` subheading if it's long).
5. Pull quote — one `>` line.
6. Close — short, warm, no summary.
7. `tryIt` — one action for this week.

## Story — `format: story`
**Job:** show the question working in someone's real life.
**Length:** 600–1,200 words.
**Shape:** setup → the moment of choice → what happened → what they'd tell you now.
Can be yours or someone else's (with their permission — see [stories/README.md](stories/README.md)).

## Activity — `format: activity`
**Job:** something to *do* with the question — a challenge, a list of prompts, a plan for a gathering.
**Length:** 600–1,200 words.
**Shape:** short opening scene (why this helps) → what you need → the steps or the list → how to
make it your own → pull quote → `tryIt` (the very first step).
**Good for search:** activities answer "ideas", "prompts" and "how to" searches directly.

## Video — `format: video`
**Job:** the question asked out loud, on camera.
**Length:** 1–4 minutes for the site; cut 30–60 second clips for social.
**Shape:** a hook in the first five seconds (the question on screen or spoken) → one person or
moment → one line worth remembering → end card: "What is the best thing that could happen?"
**On the site:** a short write-up (100–300 words) plus the embed link in `video`.

## Daily question — `src/data/questions.ts`
**Job:** something to carry through the day.
**Length:** one sentence, under 25 words.
**Shape:** usually "What is the best thing that could happen if/when/at…" tied to a specific
moment (a meeting, dinner, a text). Keep a bank of 30+ so it doesn't repeat for a month.

## Weekly question email
**Job:** keep readers practicing; bring them back to the site.
**Length:** under 250 words.
**Shape:** the question of the week → a two-paragraph story or reflection → link to the newest
piece → one "try it" line. Same day each week.

## Social posts (from each piece)
**Job:** carry one idea to people who haven't found the site.
**Shape per piece:** the pull quote as a graphic · the try-it prompt as a caption · a 30–60 second clip if it's a video.
