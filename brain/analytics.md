# Analytics

The site uses **Google Analytics 4** when a Measurement ID is set in `src/site.config.ts`
(`gaMeasurementId`). Empty = analytics off. It only runs on the live site, never on local previews.

## What's tracked

Google Analytics records page views, visitors, traffic sources, devices and locations on its own
(including scrolls and outbound link clicks with "Enhanced measurement," on by default).

On top of that, the site sends these custom events:

| Event | When | Details sent |
| --- | --- | --- |
| `host_where` | Someone picks In my space / Out and about | `path` (home, out) |
| `host_mode` | Someone opens a Host mode | `mode` (quiz, quick, surprise, kc), `path` |
| `quiz_complete` | Someone finishes the hosting quiz | `style` and `second_style` (table, game, open, club, connector, celebrate), `path` |
| `surprise_spin` | "Surprise me again" | `path` |
| `kc_spin` | A Night out in KC spin or budget change | `tier` (1–4), `when` (night, day) |
| `kc_swap` | "New place to eat" / "New thing to do" | `part` (eat, do), `tier`, `when` |
| `copy_invite` | Someone copies an invite text | `source` (quick, surprise, kc, quiz), `path` |
| `share` | Someone shares a story | `method` (copy_link, sms), `item_id` (the page) |

To add an event in code: `import { track } from '../lib/track'` and call
`track('event_name', { detail: 'value' })`.

## Seeing the custom details in reports

Google Analytics only shows event details (like `style` or `tier`) in standard reports after you
register them: **Admin → Custom definitions → Create custom dimension**, scope **Event**, for each
of: `path`, `mode`, `style`, `second_style`, `tier`, `when`, `part`, `source`.
Register `quiz_complete` and `copy_invite` as **Key events** (Admin → Events) so they show as goals.

## Questions worth answering monthly

- Which stories get read the most, and where do their readers come from?
- How many people start the hosting quiz vs. finish it? Which hosting style is most common?
- How many people copy an invite? (The closest signal we have that someone actually gathered.)
- Which Night out in KC budget gets used most?

## Privacy

The privacy page (`/privacy/`) explains the use of Google Analytics. It's a plain-language
starting point, not legal advice. Review it before relying on it and keep its date current.
