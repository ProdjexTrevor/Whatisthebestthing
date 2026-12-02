// Night out in KC — places to eat and things to do around the Kansas City metro,
// used by the "Night out in KC" generator on the Host page (Out and about).
//
// HOW THIS LIST IS BUILT: each place was found in local coverage, reviews or "buzz" roundups
// (KCUR, Kansas City Magazine, Visit KC, KCTV5, Axios KC, Eater/Bon Appétit via local news,
// OpenTable diners' choice). The `source` on each entry is where it came from.
// Places open, close and change hours — re-check the list every few months and update `checked`.
// See brain/kc-night-out.md for how to add places and how the generator picks.

export const checked = '2026-12-02';

/** Budget for the whole night, per person. */
export const tiers = [
  { level: 1, label: '$', range: 'Under $30' },
  { level: 2, label: '$$', range: '$30–75' },
  { level: 3, label: '$$$', range: '$75–150' },
  { level: 4, label: '$$$$', range: '$150+' },
] as const;

/** Parts of the metro, used to pair a dinner and an activity that are near each other. */
export type Zone = 'downtown' | 'westside' | 'midtown' | 'south' | 'northland' | 'kck' | 'joco' | 'east' | 'west';
// downtown = Downtown, Crossroads, Power & Light, Crown Center, River Market
// westside = Westside, Southwest Blvd, West Bottoms · midtown = Midtown, Westport, Plaza, Hyde Park, Brookside
// south = south KCMO · northland = North KC, Parkville, Zona Rosa · kck = Kansas City, Kan.
// joco = Johnson County (Overland Park, Leawood, Lenexa) · east = east side, Independence · west = Bonner Springs and beyond

/** Zones that are an easy hop from each other. */
export const nearby: Record<Zone, Zone[]> = {
  downtown: ['westside', 'midtown', 'kck', 'northland'],
  westside: ['downtown', 'midtown', 'kck'],
  midtown: ['downtown', 'westside', 'south'],
  south: ['midtown', 'joco'],
  northland: ['downtown'],
  kck: ['downtown', 'westside', 'west'],
  joco: ['south', 'midtown'],
  east: ['downtown', 'midtown'],
  west: ['kck'],
};

export type Source = { label: string; url: string };

export type Place = {
  id: string;
  name: string;
  area: string; // neighborhood or city, as people say it
  zone: Zone;
  /** 1–4. Eats: <$20, $20–45, $45–90, $90+ per person. Activities: free–$15, $15–45, $45–100, $100+. */
  price: 1 | 2 | 3 | 4;
  why: string; // what makes it unique, in our words
  tip?: string; // practical note: book ahead, cash only, check hours…
  when: 'day' | 'night' | 'any';
  months?: number[]; // seasonal: months it runs (1 = January). Omit if year-round.
  mapQuery: string; // what to search on the map
  source: Source;
};

const S = {
  kcurNew2026: { label: 'KCUR, Jan 2026', url: 'https://www.kcur.org/podcast/up-to-date/2026-01-17/kansas-city-best-new-restaurants' },
  kcmagCheap: { label: 'Kansas City Magazine', url: 'https://kansascitymag.com/cheap-eats-34-amazing-kansas-city-meals-for-15-or-less/' },
  kcurNightOut: { label: 'KCUR, Jan 2026', url: 'https://www.kcur.org/arts-life/2026-01-31/kansas-city-night-out-date-valentines-day-things-to-do' },
  visitDate: { label: 'Visit KC', url: 'https://www.visitkc.com/articles/date-night-ideas-kansas-city/' },
  kcurPlay: { label: 'KCUR', url: 'https://www.kcur.org/arts-life/2024-03-16/kansas-city-fun-things-to-do-adults-pickleball-arcade-mini-golf-virtual-reality' },
  kcurTrips: { label: 'KCUR, Aug 2026', url: 'https://www.kcur.org/arts-life/2026-08-22/kansas-city-field-trips-adults-things-to-do-tours-tastings' },
  kcurSpeak: { label: 'KCUR, Apr 2026', url: 'https://www.kcur.org/arts-life/2026-04-04/kansas-city-speakeasy-bars-restaurants-hidden' },
  kctodaySpeak: { label: 'KCtoday', url: 'https://kctoday.6amcity.com/speakeasies-in-kansas-city' },
  visitFine: { label: 'Visit KC', url: 'https://www.visitkc.com/articles/fine-dining-in-kansas-city/' },
};

export const eats: Place[] = [
  // ---------- $ ----------
  {
    id: 'el-pollo-rey', name: 'El Pollo Rey', area: 'Kansas City, Kan.', zone: 'kck', price: 1,
    why: 'A three-item menu — whole chicken, half chicken or wings — with rice, tortillas and charro beans. The New York Times put it on a national best-of list.',
    when: 'any', mapQuery: 'El Pollo Rey 901 Kansas Ave Kansas City KS', source: S.kcmagCheap,
  },
  {
    id: 'tacos-valentina', name: 'Tacos Valentina', area: 'Crossroads', zone: 'downtown', price: 1,
    why: 'A taqueria tucked inside Torn Label Brewing that grinds heirloom corn into fresh masa every day.',
    when: 'any', mapQuery: 'Tacos Valentina Torn Label 1708 Campbell St Kansas City MO', source: S.kcmagCheap,
  },
  {
    id: 'hayes', name: 'Hayes Hamburger and Chili', area: 'Northland', zone: 'northland', price: 1,
    why: 'A Northland institution with a chili recipe that goes back to 1904, known for being open around the clock.',
    tip: 'Cash only; confirm hours before a late-night run.', when: 'any', mapQuery: 'Hayes Hamburger and Chili 2502 NE Vivion Rd Kansas City MO', source: S.kcmagCheap,
  },
  {
    id: 'kittys', name: 'Kitty’s Cafe', area: 'Midtown (31st & Troost)', zone: 'midtown', price: 1,
    why: 'Family-owned counter famous for a crispy, tempura-battered pork tenderloin sandwich.',
    tip: 'Cash only; check hours before you go.', when: 'day', mapQuery: 'Kitty’s Cafe 810 E 31st St Kansas City MO', source: S.kcmagCheap,
  },
  {
    id: 'lcs', name: 'L.C.’s Bar-B-Q', area: 'East side', zone: 'east', price: 1,
    why: 'Smoky, no-frills barbecue that keeps going viral on social media — locals have been saying it for decades.',
    tip: 'Check current hours before heading over.', when: 'any', mapQuery: 'LC’s Bar-B-Q 5800 Blue Pkwy Kansas City MO', source: { label: 'The Harbinger (on a viral KC TikTok)', url: 'https://issuu.com/smeharbinger/docs/issuu_11_/s/20521978' },
  },
  {
    id: 'northeast-pizza', name: 'Northeast Pizza', area: 'Pendleton Heights', zone: 'downtown', price: 1,
    why: 'A no-frills New York–style pizzeria — grab a slice or a whole pie.',
    when: 'any', mapQuery: 'Northeast Pizza Pendleton Heights Kansas City MO', source: S.kcurNew2026,
  },
  {
    id: 'fortunati', name: 'Fortunati', area: 'West Bottoms', zone: 'westside', price: 1,
    why: 'Pizza built on local flour and a sourdough starter more than 80 years old, right next door to Lucky Boys.',
    when: 'any', mapQuery: 'Fortunati 1623 Genessee St Kansas City MO', source: S.kcmagCheap,
  },
  {
    id: 'lucky-boys', name: 'Lucky Boys', area: 'West Bottoms', zone: 'westside', price: 1,
    why: 'A dive bar with a late kitchen and a hot chicken sandwich worth the trip.',
    when: 'night', mapQuery: 'Lucky Boys 1615 Genessee St Kansas City MO', source: S.kcmagCheap,
  },
  {
    id: 'breits', name: 'Breit’s Stein and Deli', area: 'Strawberry Hill, KCK', zone: 'kck', price: 1,
    why: 'An Irish pub in Strawberry Hill where every sandwich comes in under ten dollars.',
    tip: 'Check hours before you go.', when: 'any', mapQuery: 'Breit’s Stein and Deli 412 N 5th St Kansas City KS', source: S.kcmagCheap,
  },
  // ---------- $$ ----------
  {
    id: 'nours', name: 'Nour’s', area: 'Hyde Park', zone: 'midtown', price: 2,
    why: 'Lebanese cooking with a modern twist — think muhammara, crispy falafel and shakshuka.',
    when: 'any', mapQuery: 'Nour’s Lebanese Hyde Park Kansas City MO', source: S.kcurNew2026,
  },
  {
    id: 'zero-zero', name: 'Zero Zero', area: 'Westside', zone: 'westside', price: 2,
    why: 'A handmade pasta shop on the Westside that started full lunch and dinner service in 2025.',
    when: 'any', mapQuery: 'Zero Zero pasta Westside Kansas City MO', source: S.kcurNew2026,
  },
  {
    id: 'oil-on-linen', name: 'Oil on Linen', area: 'Kemper Museum', zone: 'midtown', price: 2,
    why: 'A restaurant inside the Kemper Museum of Contemporary Art whose menus are built around the museum’s featured artist.',
    tip: 'Museum hours apply — check before you go.', when: 'day', mapQuery: 'Oil on Linen Kemper Museum Kansas City MO', source: S.kcurNew2026,
  },
  {
    id: 'bo-lings', name: 'Bo Ling’s', area: 'Several locations', zone: 'midtown', price: 2,
    why: 'Cantonese dim sum served from push carts — point at what looks good.',
    when: 'day', mapQuery: 'Bo Ling’s dim sum Kansas City', source: S.visitDate,
  },
  {
    id: 'extra-virgin', name: 'Extra Virgin', area: 'Crossroads', zone: 'downtown', price: 2,
    why: 'Chef Michael Smith’s small plates lean adventurous — duck tongue tacos, sea urchin pasta — and it’s a classic first-date pick.',
    when: 'night', mapQuery: 'Extra Virgin Michael Smith Crossroads Kansas City MO', source: S.visitDate,
  },
  {
    id: 'char-bar', name: 'Char Bar', area: 'Westport', zone: 'midtown', price: 2,
    why: 'Competition-style barbecue with lawn games, bocce and fire pits out back — dinner and a game in one stop.',
    when: 'any', mapQuery: 'Char Bar 4050 Pennsylvania Ave Kansas City MO', source: S.visitDate,
  },
  {
    id: 'grunauer', name: 'Grünauer', area: 'Crossroads', zone: 'downtown', price: 2,
    why: 'Austrian cooking — schnitzel and all — and one of the highest-rated restaurants on OpenTable’s Kansas City diners’ choice list.',
    when: 'night', mapQuery: 'Grunauer Crossroads Kansas City MO', source: { label: 'OpenTable Diners’ Choice', url: 'https://www.opentable.co.th/diners-choice/kansas-city-kansas/kansas-city-mo/overall' },
  },
  {
    id: 'cru', name: 'Cru Bistro & Bottles', area: 'Brookside', zone: 'midtown', price: 2,
    why: 'A Brookside bistro with a deep wine list and comfort-leaning plates like pork ragu and fried chicken.',
    when: 'night', mapQuery: 'Cru Bistro and Bottles Brookside Kansas City MO', source: S.kcurNew2026,
  },
  // ---------- $$$ ----------
  {
    id: 'anjin', name: 'Anjin', area: 'Crossroads', zone: 'downtown', price: 3,
    why: 'A 20-seat Japanese-style pub from the Antler Room team — a 2026 James Beard Best New Restaurant finalist and a Bon Appétit best new restaurant.',
    tip: 'Tiny room — reserve well ahead.', when: 'night', mapQuery: 'Anjin Crossroads Kansas City MO', source: { label: 'KCTV5, Sept 2026', url: 'https://www.kctv5.com/2026/09/16/kansas-city-crossroads-restaurant-makes-list-50-best-restaurants-us/' },
  },
  {
    id: 'le-fou-frog', name: 'Le Fou Frog', area: 'River Market', zone: 'downtown', price: 3,
    why: 'A French bistro often named one of the most romantic restaurants in Kansas City.',
    tip: 'Reservations recommended.', when: 'night', mapQuery: 'Le Fou Frog River Market Kansas City MO', source: S.kcurNightOut,
  },
  {
    id: 'parker-hollow', name: 'The Parker Hollow', area: 'Parkville', zone: 'northland', price: 3,
    why: 'A French seafood bistro from chef Jonathan Justus with West Coast oysters and fish at the bar.',
    when: 'night', mapQuery: 'The Parker Hollow Parkville MO', source: S.kcurNew2026,
  },
  {
    id: 'town-company', name: 'The Town Company', area: 'Downtown (Hotel Kansas City)', zone: 'downtown', price: 3,
    why: 'Wood-fired cooking in a cozy corner of the historic Hotel Kansas City, with a menu that changes with the seasons.',
    when: 'night', mapQuery: 'The Town Company Hotel Kansas City', source: S.visitFine,
  },
  {
    id: 'savoy', name: 'The Savoy', area: 'Downtown', zone: 'downtown', price: 3,
    why: 'A historic dining room with a calm, old-world feel — made for long conversation.',
    when: 'night', mapQuery: 'The Savoy restaurant Kansas City MO', source: S.kcurNightOut,
  },
  // ---------- $$$$ ----------
  {
    id: 'akoya', name: 'Akoya Omakase', area: 'Downtown (Hotel Phillips)', zone: 'downtown', price: 4,
    why: 'Chef Peter Hoang’s chef’s-choice sushi counter — Eater named it one of the best new restaurants in the country in 2026.',
    tip: 'Very limited seats — reserve early.', when: 'night', mapQuery: 'Akoya Omakase Hotel Phillips Kansas City', source: { label: 'KCTV5, Nov 2026', url: 'https://www.kctv5.com/2026/11/12/kansas-city-spot-just-named-one-top-15-restaurants-country/' },
  },
  {
    id: 'corvino', name: 'Corvino Tasting Room', area: 'Crossroads', zone: 'downtown', price: 4,
    why: 'Eight to ten courses of unusual ingredients, cooked in front of you.',
    tip: 'Reservations and a deposit required.', when: 'night', mapQuery: 'Corvino Tasting Room 1830 Walnut St Kansas City MO', source: { label: 'AAA', url: 'https://www.aaa.com/travelinfo/missouri/kansas-city/restaurants/corvino-tasting-room-246634.html' },
  },
  {
    id: '1587-prime', name: '1587 Prime', area: 'Downtown (Loews Hotel)', zone: 'downtown', price: 4,
    why: 'A two-story steakhouse from Travis Kelce and Patrick Mahomes with live performances and a rolling martini cart.',
    when: 'night', mapQuery: '1587 Prime Loews Kansas City', source: S.visitFine,
  },
];

export const dos: Place[] = [
  // ---------- $ / free ----------
  {
    id: 'nelson-atkins', name: 'Nelson-Atkins Museum of Art', area: 'Midtown', zone: 'midtown', price: 1,
    why: 'World-class art with free general admission — and the giant Shuttlecocks on the lawn for the photo.',
    tip: 'Check hours; some galleries and exhibits are ticketed.', when: 'day', mapQuery: 'Nelson-Atkins Museum of Art', source: { label: 'Kansas City Locals Guide', url: 'https://kansascitylocalsguide.com/things-to-do-in-kansas-city-for-adults/' },
  },
  {
    id: 'love-locks', name: 'Old Red Bridge love locks', area: 'Minor Park, south KC', zone: 'south', price: 1,
    why: 'A pedestrian bridge where people clip on padlocks, Paris-style. Bring a lock and a marker.',
    when: 'day', mapQuery: 'Old Red Bridge Minor Park Kansas City', source: S.visitDate,
  },
  {
    id: 'loose-park', name: 'Loose Park rose garden walk', area: 'Near the Plaza', zone: 'midtown', price: 1,
    why: 'A big park with a rose garden of thousands of roses — an easy, pretty walk to talk.',
    tip: 'Roses peak late spring through summer.', when: 'day', mapQuery: 'Loose Park Rose Garden Kansas City', source: S.visitDate,
  },
  {
    id: 'cacao', name: 'Christopher Elbow Cacao Experience', area: 'Crossroads', zone: 'downtown', price: 1,
    why: 'A 40-minute chocolate tour with samples, part of the ticket going to sustainable cacao.',
    tip: 'Select Thursdays and Fridays, small groups — book ahead.', when: 'day', mapQuery: 'Christopher Elbow Chocolates McGee St Kansas City', source: S.kcurTrips,
  },
  {
    id: 'roasterie', name: 'The Roasterie factory tour', area: 'Southwest Blvd', zone: 'westside', price: 1,
    why: 'A 45-minute walk through coffee roasting, with samples and a brewing demo.',
    when: 'day', mapQuery: 'The Roasterie 1204 W 27th St Kansas City MO', source: S.kcurTrips,
  },
  {
    id: 'museum-bbq', name: 'Museum of BBQ', area: 'Crown Center', zone: 'downtown', price: 1,
    why: 'The world’s first museum of barbecue, complete with a ball pit full of plastic “beans.”',
    tip: 'Daytime hours; buy timed tickets ahead.', when: 'day', mapQuery: 'Museum of BBQ Crown Center', source: { label: 'Visit KC listing', url: 'https://cms.visitkc.com/business-detail/museum-bbq' },
  },
  {
    id: 'up-down', name: 'Up-Down arcade bar', area: 'Crossroads', zone: 'downtown', price: 1,
    why: 'Retro arcade games, pinball and skee-ball with local beer.',
    tip: '21 and up.', when: 'night', mapQuery: 'Up-Down Kansas City Crossroads', source: S.kcurPlay,
  },
  {
    id: 'ludos', name: 'Ludo’s Shuffleboard Bar', area: 'Midtown (Martini Corner)', zone: 'midtown', price: 1,
    why: 'Shuffleboard tables, pinball and board games — and you can bring outside food.',
    when: 'night', mapQuery: 'Ludo’s Shuffleboard Bar Kansas City', source: S.kcurPlay,
  },
  {
    id: 'draftcade', name: 'DraftCade', area: 'Zona Rosa', zone: 'northland', price: 1,
    why: 'Pinball and classic arcade games with an all-you-can-play pass and dozens of beers on tap.',
    when: 'night', mapQuery: 'DraftCade Zona Rosa Kansas City', source: S.kcurPlay,
  },
  {
    id: 'afterword', name: 'Afterword Tavern & Shelves', area: 'Crossroads', zone: 'downtown', price: 1,
    why: 'A bookshop that’s also a cocktail bar. Everyone picks a book for someone else.',
    when: 'night', mapQuery: 'Afterword Tavern and Shelves Kansas City', source: { label: 'Visit KC', url: 'https://visitkc.com/visitors/eat-drink/hybrid-bar-hangs-kansas-city' },
  },
  {
    id: 'city-market', name: 'City Market', area: 'River Market', zone: 'downtown', price: 1,
    why: 'The region’s biggest farmers market, plus food from all over the world. Ride the free streetcar there.',
    tip: 'Best on weekend mornings.', when: 'day', mapQuery: 'City Market Kansas City River Market', source: S.visitDate,
  },
  // ---------- $$ ----------
  {
    id: 'green-lady', name: 'Live jazz at Green Lady Lounge', area: 'Crossroads', zone: 'downtown', price: 2,
    why: 'Local jazz musicians on two stages, upstairs and down, every night of the week.',
    when: 'night', mapQuery: 'Green Lady Lounge 1809 Grand Blvd Kansas City', source: S.kctodaySpeak,
  },
  {
    id: 'swordfish-toms', name: 'Swordfish Tom’s', area: 'Crossroads', zone: 'downtown', price: 2,
    why: 'A tiny speakeasy behind an unmarked door down an alley, with an antique boiler named Maude.',
    tip: 'Cocktails only, small and first-come — go early.', when: 'night', mapQuery: 'Swordfish Tom’s 210 W 19th Terrace Kansas City', source: S.kcurSpeak,
  },
  {
    id: 'blade-timber', name: 'Blade & Timber axe throwing', area: 'Power & Light', zone: 'downtown', price: 2,
    why: 'Kansas City’s original axe-throwing spot, with coaches who teach trick shots.',
    when: 'night', mapQuery: 'Blade and Timber 1303 Baltimore Ave Kansas City', source: { label: 'Visit KC listing', url: 'https://visitkc.com/business-detail/blade-timber-power-light' },
  },
  {
    id: 'boulevard', name: 'Boulevard Brewing tour', area: 'Southwest Blvd', zone: 'westside', price: 2,
    why: 'Tour Kansas City’s best-known brewery and taste as you go.',
    when: 'day', mapQuery: 'Boulevard Brewing Company tours Kansas City', source: S.kcurTrips,
  },
  {
    id: 'ice-terrace', name: 'Crown Center Ice Terrace', area: 'Crown Center', zone: 'downtown', price: 2,
    why: 'Outdoor skating that’s been a Kansas City tradition for generations.',
    when: 'any', months: [11, 12, 1, 2, 3], mapQuery: 'Crown Center Ice Terrace', source: S.kcurNightOut,
  },
  {
    id: 'puttery', name: 'Art-themed mini golf at Puttery', area: 'Country Club Plaza', zone: 'midtown', price: 2,
    why: 'Three nine-hole indoor courses with lounges and a bar.',
    when: 'night', mapQuery: 'Puttery Kansas City Plaza', source: S.kcurPlay,
  },
  {
    id: 'chicken-n-pickle', name: 'Pickleball at Chicken N Pickle', area: 'North KC or Overland Park', zone: 'northland', price: 2,
    why: 'Reservable pickleball courts plus yard games — play, eat, play again.',
    when: 'any', mapQuery: 'Chicken N Pickle North Kansas City', source: S.kcurPlay,
  },
  {
    id: 'ricochet', name: 'Ricochet ping-pong bar', area: 'Crossroads', zone: 'downtown', price: 2,
    why: 'A new game bar where chasing your ping-pong ball across the room is part of the fun.',
    when: 'night', mapQuery: 'Ricochet 1720 McGee St Kansas City', source: { label: 'Axios KC, Feb 2026', url: 'https://www.axios.com/local/kansas-city/2026/02/24/ping-pong-new-ricochet-game-bar-kc-crossroads' },
  },
  {
    id: 'lego-adults', name: 'LEGOLAND adults-only night', area: 'Crown Center', zone: 'downtown', price: 2,
    why: 'Grown-ups only — build, play and ride without a single kid in line.',
    tip: 'Monthly (second Thursday); ages 18+. Check dates.', when: 'night', mapQuery: 'LEGOLAND Discovery Center Kansas City', source: S.visitDate,
  },
  {
    id: 'basement-escape', name: 'The Basement escape room', area: 'Downtown', zone: 'downtown', price: 2,
    why: 'A live-actor escape room — the puzzles talk back.',
    tip: 'Book ahead; group minimums on weekends.', when: 'night', mapQuery: 'The Basement escape room Kansas City 16th and Grand', source: S.kcurPlay,
  },
  {
    id: 'toms-town', name: 'Tom’s Town Distilling', area: 'Crossroads', zone: 'downtown', price: 2,
    why: 'An art deco tasting room on the streetcar line with a speakeasy-style basement.',
    when: 'night', mapQuery: 'Tom’s Town Distilling Kansas City', source: { label: 'The Pitch', url: 'https://www.thepitchkc.com/?p=817778' },
  },
  {
    id: 'screenland', name: 'A movie at Screenland Armour + Rewind', area: 'North Kansas City', zone: 'northland', price: 2,
    why: 'A beloved indie theater (with 70mm screenings) and a 1990s-style basement bar of retro consoles behind it.',
    when: 'night', mapQuery: 'Screenland Armour North Kansas City', source: S.kcurPlay,
  },
  {
    id: 'cool-crest', name: 'Cool Crest Family Fun Center', area: 'Independence', zone: 'east', price: 2,
    why: 'Mini golf since 1950 — four 18-hole courses, go-karts and batting cages.',
    when: 'any', mapQuery: 'Cool Crest Independence MO', source: S.kcurPlay,
  },
  {
    id: 'haunted', name: 'West Bottoms haunted houses', area: 'West Bottoms', zone: 'westside', price: 2,
    why: 'The “haunted house capital” — The Edge of Hell is the city’s oldest, The Beast bills itself as America’s largest.',
    when: 'night', months: [9, 10, 11], mapQuery: 'The Beast haunted house West Bottoms Kansas City', source: S.visitDate,
  },
  // ---------- $$$ ----------
  {
    id: 'pottery-belger', name: 'Pottery wheel date night', area: 'Crossroads (Belger Arts Center)', zone: 'downtown', price: 3,
    why: 'Get your hands muddy on a potter’s wheel together.',
    tip: 'Monthly on Fridays — check the calendar.', when: 'night', mapQuery: 'Belger Arts Center Kansas City', source: S.visitDate,
  },
  {
    id: 'cooking-class', name: 'Cooking class at The Culinary Center', area: 'Overland Park', zone: 'joco', price: 3,
    why: 'Cook a cuisine from somewhere else in the world, then eat what you made.',
    when: 'night', mapQuery: 'Culinary Center of Kansas City Overland Park', source: S.visitDate,
  },
  {
    id: 'kauffman', name: 'A show at the Kauffman Center', area: 'Crossroads', zone: 'downtown', price: 3,
    why: 'Symphony, ballet, opera or a touring act inside a building that looks like it’s about to set sail.',
    tip: 'Prices vary by show.', when: 'night', mapQuery: 'Kauffman Center for the Performing Arts', source: S.kcurTrips,
  },
  {
    id: 'zip-kc', name: 'Ziplining at Zip KC', area: 'Bonner Springs', zone: 'west', price: 3,
    why: 'Nine lines from a 65-foot tower, some reaching up to 50 mph.',
    tip: 'Weather-dependent; check the season.', when: 'day', months: [3, 4, 5, 6, 7, 8, 9, 10, 11], mapQuery: 'Zip KC Bonner Springs', source: S.visitDate,
  },
  {
    id: 'treeclimbing', name: 'Guided tree climbing', area: 'Parks around KC', zone: 'midtown', price: 3,
    why: 'A two-hour, roped-in climb into the canopy — no experience needed.',
    when: 'day', months: [4, 5, 6, 7, 8, 9, 10], mapQuery: 'Treeclimbing Kansas City', source: S.visitDate,
  },
  // ---------- $$$$ ----------
  {
    id: 'helicopter', name: 'Evening helicopter flight over the skyline', area: 'Over Kansas City', zone: 'downtown', price: 4,
    why: 'See the whole city lit up from above.',
    tip: 'Book ahead; weather-dependent.', when: 'night', mapQuery: 'AIRO helicopter tours Kansas City', source: S.visitDate,
  },
  {
    id: 'race-car', name: 'Drive a race car at Kansas Speedway', area: 'Kansas City, Kan.', zone: 'kck', price: 4,
    why: 'Drive a real stock car — or ride shotgun with a pro at full speed.',
    tip: 'Select dates only.', when: 'day', mapQuery: 'NASCAR Racing Experience Kansas Speedway', source: S.visitDate,
  },
];
