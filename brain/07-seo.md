# Search (SEO)

How we write so people find us on Google — without sounding like we wrote for Google.

**The rule:** write for the person first, then make sure a search engine can tell what the piece
is about. If an SEO change makes a sentence worse to read, don't make it.

## How it fits our voice

Our display titles stay warm and specific ("The house will never be clean enough"). People don't
search for that. They search for "how to host when your house is messy." So every post has two
layers:

| Layer | Who sees it | Field | Rules |
| --- | --- | --- | --- |
| **Display title** | Readers on the site | `title` | Our voice. Specific, sentence case. |
| **Search title** | Google results, browser tab | `seoTitle` | Under 60 characters. Starts with or contains the keyword. Still honest, never clickbait. |
| **Search summary** | Under the link on Google | `description` | 120–155 characters. Keyword once, naturally. Says what the reader gets. |
| **Keyword** | Us (and structured data) | `keyword` | The one phrase this piece should be found for. |

Example:

```yaml
title: The house will never be clean enough
seoTitle: How to host people when your house isn't perfect
description: Waiting for a clean house means waiting forever. A simple way to invite people over this week — mess and all — and why it matters more than you think.
keyword: hosting when your house is messy
```

## Choosing the keyword

1. **Start from the reader's problem, not our idea.** What would someone type when they need
   this piece? Usually a question or a "how to".
2. **One main keyword per piece.** Two pieces should never target the same keyword — they'd
   compete with each other.
3. **Prefer specific, longer phrases.** "How to host a simple dinner party" is winnable for a new
   site. "Hosting" is not.
4. **Check it's real.** Type the phrase into Google and look at:
   - **Autocomplete** — if Google suggests it, people search it.
   - **"People also ask"** — questions to answer in the piece (and great `##` subheadings).
   - **The top results** — if they're all huge sites answering the exact question, pick a more
     specific angle.
5. **After launch, let real data decide.** Google Search Console shows what people actually
   searched to find us. Review it monthly and update keywords.

> We don't have search-volume numbers yet. The target searches in the idea bank are educated
> starting points. Confirm them with the steps above (free: Google autocomplete, "People also
> ask", Google Keyword Planner) and replace them with Search Console data once the site is live.

## Writing the piece

- **Keyword in the first 100 words**, said the way a person would say it.
- **One `##` subheading that matches what people ask**, often phrased as a question
  ("How do you host when your house is a mess?"). Use "People also ask" for ideas.
- **Answer the search directly** somewhere in the piece — a clear paragraph or short list someone
  could act on. Our scene-first opening stays; the practical answer comes after.
- **Plain, specific words** beat clever ones in subheadings.
- **Length:** whatever answers the question well. Most of ours land between 800 and 1,500 words.
- **Never stuff.** If the keyword appears more than 3–4 times in 1,000 words, it's too many.

## Links

- **Link to 2–3 of our own pieces** inside the text, using descriptive words
  ("[how to word the first invite](/read/the-first-text/)"), never "click here".
- **Link cornerstone pieces often.** X01–X04 in the idea bank are the pages we most want found;
  most posts should link to at least one.
- **Link to the Host page** from Gather pieces (`/host/`).
- **Link out to real sources** when citing anything (see [sources.md](sources.md)).

## The address (URL)

The file name becomes the URL. Make it short and readable, usually close to the keyword:
`hosting-when-your-house-is-messy.md` → `/read/hosting-when-your-house-is-messy/`.
**Never rename a published file** — the old link would break.

## Images

- Every cover needs `coverAlt`: a plain description of what's in the photo (the build fails without it).
- Name image files with real words: `porch-dinner-string-lights.jpg`, not `IMG_4821.jpg`.
- Keep photos under ~300 KB (export at 1600px wide, JPG or WebP).

## What the site already does automatically

- Sitemap at `/sitemap-index.xml` and `robots.txt` pointing to it
- Canonical URLs, page descriptions, share previews (Open Graph and X/Twitter cards)
- Structured data: Article (or Video) with dates and author, breadcrumbs, and WebSite/Organization on the homepage
- RSS feed at `/rss.xml`
- Drafts are never published, the 404 page is hidden from search
- Fast, static pages that work on phones

## Launch checklist

- [x] Set your real domain in `astro.config.mjs` (`site:`) — www.imaginethebest.com
- [ ] Add the site to **Google Search Console** and submit `/sitemap-index.xml`
- [ ] Add it to **Bing Webmaster Tools** (can import from Search Console)
- [ ] Check a post with Google's **Rich Results Test**

## Monthly SEO review (15 minutes)

1. In Search Console, look at **Queries**: what did people search to find us?
2. Pieces getting views but few clicks → rewrite the `seoTitle` and `description`.
3. Searches we show up for but have no piece about → add to the [idea bank](idea-bank.md).
4. Older pieces that still get traffic → refresh them and set `updated:`.
