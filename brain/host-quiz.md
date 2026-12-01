# The Host page: quiz, scoring and idea library

The Host page (`/host/`) has three ways in:

| Mode | What it does |
| --- | --- |
| **Take the hosting quiz** | 17 questions (3 of them 1–5 scales) → your hosting style, your mix, and gatherings matched to your answers |
| **Quick idea** | Pick a mood and group size → one idea at a time |
| **Surprise me** | A random gathering + a random twist + a question for the table. After someone takes the quiz, it leans toward their style. |

Direct links: `/host/#quiz` and `/host/#surprise` open straight to those modes.

All three draw from one idea library: `src/data/host-library.ts`. The quiz lives in
`src/data/host-quiz.ts`.

## The six hosting styles

| Style | id | In one line |
| --- | --- | --- |
| The Table Setter | `table` | Built around a meal and a good conversation |
| The Game Night Captain | `game` | Built around something to do together |
| The Open Door | `open` | Casual, come-as-you-are, easy to say yes to |
| The Club Founder | `club` | Comes back again and again around something shared |
| The Connector | `connector` | Lots of people, everyone pitches in |
| The Celebration Maker | `celebrate` | Marks the moments that matter |

## How the quiz scores (the rubric)

**1. Every answer gives points to styles.**
Multiple-choice answers give 0–3 points to one or more styles. Example: "Everyone brings
something — potluck" gives Connector 3 and Club Founder 1.

**2. Scales (1–5) give points by position.**
Each scale names which styles the low end and the high end point toward. At 1 the low-end styles
get the most; at 5 the high-end styles do; 3 gives a little to both. Example: "What energy are
you hoping for? Calm and cozy (1) … Loud and lively (5)" — low end favors Table Setter, high end
favors Game Night Captain and Celebration Maker.

**3. Scores are balanced before picking a winner.**
Some styles show up in more answers than others, so raw points would unfairly favor them. Each
style's total is compared with what a random set of answers would score for that style (a
z-score). The style you lean toward most *compared with everyone else* wins. With the current
questions, random answers land on each style 15–19% of the time — evenly spread.

**4. "Your mix"** shows how your answers split across all six styles (they add up to 100%).
**"With a streak of…"** names your second style.

**5. Matching ideas.** Every idea in the library gets a fit score:

| Signal | Points |
| --- | --- |
| Idea's first style is your top style | +4 (or +3 if it's one of its styles) |
| Idea also fits your second style | +1.5 |
| Group size matches / doesn't | +1.5 / −1.5 |
| You want outdoors and it's outdoors | +1 |
| You're hosting somewhere else and it's "away" | +1.5 |
| Small space and it needs a yard | −1 |
| Built around kids and so is the idea | +1.5 |
| No kids, but the idea is built around kids | −3 |
| Same food setup (host / share / potluck / light) | +1 |
| Ongoing vs one-time matches / doesn't | +1.5 / −0.5 |
| Under an hour to prep, idea needs weeks | −2 |

The top 9 are shown three at a time ("Show me 3 more").

## Adding your own ideas

Copy any entry in `src/data/host-library.ts` and change it. Or just send Claude your ideas in plain
words — a title and a sentence is enough — and ask it to "add these to the Host library." Claude
will write the description, what to serve and the first text, and tag it.

Each idea's tags:

| Tag | Options | Meaning |
| --- | --- | --- |
| `types` | table, game, open, club, connector, celebrate | Hosting styles it fits, strongest first |
| `moods` | cozy, lively, outdoors, kids, quick | Which Quick-idea moods it appears under |
| `sizes` | small (2–4), medium (5–10), large (11–20), xl (20+) | Group sizes it works for |
| `setting` | indoor, outdoor, either, away | Where it happens (`away` = park, church, clubhouse) |
| `kids` | no, welcome, centered | Kid-friendliness |
| `food` | host, share, potluck, order, light | Who brings what |
| `recurring` | true / false | Works as a club or tradition |
| `prep` | quick, afternoon, weeks | Time to get ready |

Aim for every style to have at least five ideas, and every mood at least four, so no result
feels thin.

## Changing the quiz

- **Add a question:** add an entry to `questions` in `src/data/host-quiz.ts`. Give every option
  points for 1–3 styles. The scoring balances itself automatically, but check that no single
  answer gives more than 3 points.
- **Add a style:** add it to `styles`, add its id to `HostType` in `host-library.ts`, give it
  points in several questions, and tag at least five ideas with it.
- **After any change**, ask Claude to re-run the balance check (random answers should land on each
  style roughly evenly).

## Twists and table questions

The "Surprise me" generator also pulls from `twists` and `tableQuestions` at the bottom of
`host-library.ts`. Add to either list any time.
