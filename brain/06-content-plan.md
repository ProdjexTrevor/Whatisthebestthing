# Content plan

The plan for the first 12 weeks after launch. The week-by-week schedule is in
[calendar.csv](calendar.csv) (GitHub shows it as a table; it also opens in Excel or Google Sheets).

## Goals for the first 12 weeks

1. **Prove the voice.** Publish 12 weeks in a row without missing — consistency first.
2. **Build the list.** Grow the weekly-question email list; it's the audience we own.
3. **Learn what lands.** Find out which pillar and format readers reply to and share most.
4. **Set up the apps.** Use Gather posts and the Host page to build a waitlist for the Gather app.

> Set real numbers for goal 2 once the newsletter is connected and you see your first month.

## Rhythm (updated Dec 3, 2026)

| What | When | How |
| --- | --- | --- |
| **New post** | **Monday, Wednesday and Friday** | Written ahead, scheduled, and published automatically at 5 a.m. Central on its date |
| **Weekly drafting** | Every Wednesday | A scheduled task writes the following week's three posts and sends the owner the list; anything can be held |
| **Story slots** | When on the calendar | Need the owner's real moment by the `story_needed_by` date; otherwise the listed backup runs |
| **Weekly question email** | Sundays, once a newsletter is connected | Built from that week's posts with `/weekly-pack` |
| **Daily question** | Every day (automatic) | Homepage |
| **Video** | When filmed | Site (`/watch/`) + clips |

The calendar lives in [calendar.csv](calendar.csv). The original 12-week plan is kept in
[calendar-original-plan.csv](calendar-original-plan.csv) for reference.

## Launch plan

**Launch date (suggested): Tuesday, January 5, 2027** — "What is the best thing that could happen
this year?" is a natural New Year question.

Before launch:
- [ ] Rewrite X01 (origin story) with your real story
- [ ] Draft and approve X02 (manifesto) and X03 (how to ask)
- [ ] Fill in "Your own voice" in [03-voice.md](03-voice.md)
- [ ] Add 30+ daily questions to `src/data/questions.ts`
- [ ] Connect the newsletter and put the site on Vercel with your domain
- [ ] Add 3–5 real stories to the [story bank](stories/)
- [ ] Have weeks 2–4 drafted so launch week isn't a scramble

Launch day: publish X01, X02 and X03 together so new visitors find a full site.

## Pillar mix

Over every 4 weeks: roughly one piece per pillar. **Gather** gets a little extra because it feeds
the apps. The 12-week calendar has Connect 5 (including the three launch pieces), Gather 4, Build up 3 and
Relate 2, plus 3 videos. Relate is the lightest — pull a Relate idea forward if you have a story ready.

## Weekly workflow (about 3–4 hours a week)

| Day | Step | Who |
| --- | --- | --- |
| Wednesday | Pick next week's idea from the calendar; add your story notes to the story bank | You |
| Thursday | Claude drafts the post (see [workflow.md](workflow.md)) | Claude |
| Thursday–Friday | Edit the draft until it sounds like you | You |
| Saturday | Claude drafts the weekly email and social posts from the finished piece | Claude |
| Sunday | Send the weekly question email | You |
| Tuesday | Set `draft: false`, push, share | You |

Draft due dates in the calendar are five days before publishing to leave room.

## Turning one piece into many

Every main post becomes:
- the weekly email (the question + a short version + link)
- a pull-quote graphic
- a "try it" caption
- 2–3 daily questions inspired by it

## Measuring

Check monthly:
- Email signups and replies (replies matter most — they're future stories)
- Which posts get forwarded or shared
- Host page visits and Gather waitlist signups
- What readers say when asked "what's the best thing that happened to you this month?"

## Review

At weeks 4, 8 and 12, ask:
- Which pieces did people respond to? Do more of that pillar and format.
- Which ones felt forced to write? Drop or rework the angle.
- Update [02-audience.md](02-audience.md) with what you've learned about real readers.
- Plan the next 12 weeks from the idea bank.
