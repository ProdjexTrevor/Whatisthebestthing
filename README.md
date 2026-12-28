# What is the best thing that could happen?

The website for **What is the Best** — writing, stories, video and small apps built around one
question. Built with [Astro](https://astro.build) in the "Horizon" design.

**Writing content?** Start with [CONTENT-GUIDE.md](CONTENT-GUIDE.md).
**Planning content?** The voice guide, idea bank, story bank and 12-week calendar live in [brain/](brain/README.md).

## Pages

| Address | What it is |
| --- | --- |
| `/` | Homepage: hero, the four themes, today's question, latest stories, the apps |
| `/read/` | All essays and stories |
| `/read/<name>/` | A single story |
| `/watch/` | Videos |
| `/topics/<topic>/` | Everything in one theme: connect, relate, gather, build-up |
| `/host/` | The Host idea picker (works in the browser, no server needed) |
| `/why/` | The New Year's resolution card game (works in the browser, no server needed) |
| `/gather/` | Gather app page (coming soon) |
| `/about/` | About the project |

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```sh
npm install
npm run dev
```

Then open http://localhost:4321. Drafts are visible while running locally, and pages update as you save.

```sh
npm run build    # builds the live site into dist/
npm run preview  # previews that build
```

## Put it online (Vercel)

1. In Vercel, choose **Add New → Project** and import this GitHub repository.
2. Vercel detects Astro automatically. Keep the default settings and click **Deploy**.
3. Every push to `main` then updates the live site.
4. Add your domain under **Project → Settings → Domains**, then update `site` in `astro.config.mjs`.

## Still to do

- **Newsletter:** pick an email provider and paste its form address into `signupAction` in `src/site.config.ts`. Until then the footer says "Newsletter coming soon."
- **Logo and photos:** the wordmark is text for now; stories use drawn illustrations until they have cover photos.
- **Gather and Host apps:** Gather is a "coming soon" page; Host is a simple idea picker.

## Where things live

```
brain/              ← content plan, voice guide, idea & story bank, calendar
src/
  content/stories/   ← essays, stories and videos (one .md file each)
  data/              ← daily questions, Host ideas
  site.config.ts     ← site name, menu, newsletter, topics
  pages/             ← one file per page
  components/        ← cards, cover art, the sun
  layouts/Base.astro ← header and footer around every page
  styles/global.css  ← colors, fonts and shared styles
public/              ← images and the favicon
```
