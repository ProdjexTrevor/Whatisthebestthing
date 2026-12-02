# Night out in KC

The "Night out in KC" generator on the Host page (Out and about → Night out in KC; direct link
`/host/#kc`) pairs a unique place to eat with a unique thing to do around the Kansas City metro,
based on a budget and the time of day.

The list lives in `src/data/kc-night-out.ts`.

## Budgets (per person, whole outing)

| Level | Range | Places to eat | Things to do |
| --- | --- | --- | --- |
| $ | Under $30 | under $20 | free–$15 |
| $$ | $30–75 | $20–45 | $15–45 |
| $$$ | $75–150 | $45–90 | $45–100 |
| $$$$ | $150+ | $90+ | $100+ |

## How the generator picks

1. **Time:** "Night out" uses places tagged `night` or `any`; "Daytime adventure" uses `day` or `any`.
2. **Season:** activities with `months` only appear in those months (ice skating Nov–Mar, haunted
   houses Sept–Nov, ziplining and tree climbing in warm months).
3. **Budget:** dinner is at the chosen level or one below (any level at lunchtime); the activity is
   at or below it; at least one of the two is at the chosen level. If nothing in season fits that,
   it relaxes to "anything at or under the budget."
4. **Nearby:** 80% of the time the activity is in the same part of town as dinner or next door
   to it (`zone` and `nearby`), so the night doesn't turn into a long drive.
5. The person can re-spin, swap just the dinner or just the activity, and copy a ready-to-send text.

## Where the places come from

Each entry has a `source`: the local coverage, review site or buzz roundup it came from. On the
first pass (Dec 2, 2026) that meant:
- **KCUR**: best new restaurants (Jan 2026), night-out ideas (Jan 2026), speakeasies (Apr 2026), adult field trips (Aug 2026), places adults play
- **Kansas City Magazine**: cheap eats
- **Visit KC**: 25 date-night ideas, fine dining, venue listings
- **KCTV5 and Axios KC**: national honors (Eater, Bon Appétit, James Beard) and new openings
- **OpenTable** diners' choice and **AAA** listings for top-rated and tasting-menu spots

**What we can't do:** search Instagram or TikTok directly. "Viral" picks come through news and blog
coverage of what's buzzing on social. To add something you saw on social, send Claude the name
and, if you have it, the post link.

## Keeping it fresh

- Restaurants open and close constantly. **Re-check the list every three months** — ask Claude to
  "refresh the KC night out list." It will look for closures and new buzz, and update `checked`.
- The page tells visitors to check hours and book ahead, and shows when the list was last checked.
- Two things to confirm on the next refresh: hours at Hayes (long known for 24 hours) and at L.C.'s.

## Adding a place

Ask Claude to "add [place] to KC night out," or copy an entry in `kc-night-out.ts`:

| Field | What it means |
| --- | --- |
| `name`, `area` | Name and the neighborhood or city people would say |
| `zone` | downtown, westside, midtown, south, northland, kck, joco, east or west |
| `price` | 1–4 (see the budget table) |
| `why` | One or two sentences, in our own words, on what makes it unique |
| `tip` | Optional: book ahead, cash only, check hours… |
| `when` | day, night or any |
| `months` | Optional, for seasonal activities |
| `mapQuery` | What to search on the map (name + address works best) |
| `source` | Label and link for where it was found |

Aim to keep at least 6 options in every budget for both day and night, and to grow beyond
downtown — south KC, Johnson County and the east side are thin right now.
