// The Host idea library. Every idea the Host page can suggest lives here — the quick
// picker, the hosting quiz and the "Surprise me" generator all draw from this one list.
//
// TO ADD AN IDEA: copy one entry, give it a new `id`, and fill in the tags.
// See brain/host-quiz.md for what each tag means.

export type HostType = 'table' | 'game' | 'open' | 'club' | 'connector' | 'celebrate';
export type Mood = 'cozy' | 'lively' | 'outdoors' | 'kids' | 'quick';
export type Size = 'small' | 'medium' | 'large' | 'xl'; // 2–4, 5–10, 11–20, 20+
export type Setting = 'indoor' | 'outdoor' | 'either' | 'away'; // indoor/outdoor/either = at your place · away = out and about
export type Path = 'home' | 'out'; // In my space vs Out and about (the first step on the Host page)
export type Venue = 'outdoors' | 'restaurant' | 'activity' | 'community' | 'event'; // for out-and-about ideas
export type Kids = 'no' | 'welcome' | 'centered';
export type Food = 'host' | 'share' | 'potluck' | 'order' | 'light';
// host = you make it all · share = you make the main thing, others add · potluck = everyone brings
// order = takeout · light = snacks or dessert only
export type Prep = 'quick' | 'afternoon' | 'weeks';

export type HostIdea = {
  id: string;
  title: string;
  what: string;
  serve: string;
  text: string; // the first text to send to guests
  types: HostType[]; // hosting styles it fits best (first = strongest)
  moods: Mood[];
  sizes: Size[];
  setting: Setting;
  kids: Kids;
  food: Food;
  recurring: boolean; // works well as a club or tradition
  prep: Prep;
  venue?: Venue; // out-and-about ideas only: what kind of place
};

/** Which path an idea belongs to: anything `away` is out and about; everything else is at home. */
export const pathOf = (i: HostIdea): Path => (i.setting === 'away' ? 'out' : 'home');

export const library: HostIdea[] = [
  {
    id: 'soup-story', title: 'Soup & story night',
    what: 'One pot on the stove, bread on the table, and everyone brings one good thing that happened this month.',
    serve: 'A big pot of soup, crusty bread, something sweet from the store.',
    text: 'Making a big pot of soup Thursday. Come eat and tell me the best thing that happened to you this month?',
    types: ['table', 'open'], moods: ['cozy'], sizes: ['small', 'medium'], setting: 'indoor', kids: 'welcome', food: 'host', recurring: true, prep: 'quick',
  },
  {
    id: 'puzzle-tea', title: 'Puzzle & tea evening',
    what: 'A half-finished puzzle on the table, a kettle that never stops, and no agenda at all.',
    serve: 'Three kinds of tea, shortbread, clementines.',
    text: 'I have a 1,000-piece puzzle and nowhere to be Sunday night. Want to help?',
    types: ['table', 'club'], moods: ['cozy'], sizes: ['small'], setting: 'indoor', kids: 'welcome', food: 'light', recurring: false, prep: 'quick',
  },
  {
    id: 'game-tournament', title: 'Game night tournament',
    what: 'Three short games, a scoreboard on the fridge, and a ridiculous prize for the winner.',
    serve: 'Chips, dips and a make-your-own slider bar.',
    text: 'Game night at mine Saturday. There will be a trophy. It is not a nice trophy. You in?',
    types: ['game'], moods: ['lively'], sizes: ['medium'], setting: 'indoor', kids: 'welcome', food: 'share', recurring: true, prep: 'afternoon',
  },
  {
    id: 'kitchen-dance', title: 'Dance-in-the-kitchen party',
    what: 'Everyone adds three songs to a shared playlist. No one is allowed to skip.',
    serve: 'Tacos and a big bowl of lemonade.',
    text: 'Kitchen dance party Friday. Send me your 3 songs, no skipping allowed.',
    types: ['celebrate', 'game'], moods: ['lively'], sizes: ['medium', 'large'], setting: 'indoor', kids: 'welcome', food: 'host', recurring: false, prep: 'quick',
  },
  {
    id: 'porch-supper', title: 'Porch supper at sunset',
    what: 'Drag the table outside, string up some lights, and eat slowly until the light goes.',
    serve: 'Grilled anything, a big salad, watermelon.',
    text: 'Eating on the porch Saturday around sunset. Bring a chair and an appetite?',
    types: ['table', 'open'], moods: ['outdoors'], sizes: ['small', 'medium'], setting: 'outdoor', kids: 'welcome', food: 'host', recurring: false, prep: 'afternoon',
  },
  {
    id: 'fire-smores', title: 'Backyard fire & s’mores',
    what: 'A fire, a circle of chairs, and one question passed around: what’s the best thing that could happen this year?',
    serve: 'S’mores, hot cider, hot dogs on sticks.',
    text: 'Lighting the fire pit Friday night. S’mores provided, stories required.',
    types: ['open', 'game'], moods: ['outdoors', 'cozy'], sizes: ['medium', 'large'], setting: 'outdoor', kids: 'welcome', food: 'light', recurring: false, prep: 'quick',
  },
  {
    id: 'pancake-saturday', title: 'Pancake Saturday',
    what: 'A morning open house. Kids decorate pancakes, grown-ups get real coffee.',
    serve: 'Pancakes with a toppings bar, fruit, coffee.',
    text: 'Pancake morning at ours Saturday 9–11. Bring the kids, we’ll bring the syrup.',
    types: ['open', 'connector'], moods: ['kids'], sizes: ['medium', 'large'], setting: 'indoor', kids: 'centered', food: 'host', recurring: true, prep: 'quick',
  },
  {
    id: 'backyard-olympics', title: 'Backyard olympics',
    what: 'Sack races, a water-balloon toss and paper medals for everyone.',
    serve: 'Popsicles, sandwiches cut into triangles.',
    text: 'Backyard olympics Sunday afternoon! Medals for all, wear clothes that can get wet.',
    types: ['game', 'celebrate'], moods: ['kids', 'outdoors'], sizes: ['medium', 'large'], setting: 'outdoor', kids: 'centered', food: 'light', recurring: false, prep: 'afternoon',
  },
  {
    id: 'takeout-catchup', title: 'Takeout & catch-up',
    what: 'No cooking, no cleaning first. Order in and just be together tonight.',
    serve: 'Whatever’s closest. Paper plates are fine.',
    text: 'Ordering takeout tonight and I’d love company. No cleaning was done. Come over?',
    types: ['table', 'open'], moods: ['quick'], sizes: ['small'], setting: 'indoor', kids: 'welcome', food: 'order', recurring: false, prep: 'quick',
  },
  {
    id: 'dessert-dropin', title: 'Dessert drop-in',
    what: 'One hour, one dessert, porch light on. Whoever can come, comes.',
    serve: 'A store-bought pie, ice cream, coffee.',
    text: 'Porch light’s on 8–9 tonight and there’s pie. Stop by if you can!',
    types: ['open'], moods: ['quick', 'cozy'], sizes: ['small', 'medium', 'large'], setting: 'either', kids: 'welcome', food: 'light', recurring: false, prep: 'quick',
  },
  {
    id: 'supper-club', title: 'Rotating supper club',
    what: 'Four to eight friends, once a month, a different home each time. The host picks a cuisine; everyone else brings a side.',
    serve: 'Whatever the host’s cuisine is this month, plus sides from the group.',
    text: 'Starting a supper club — once a month, rotating houses. I’ll host the first one on the 12th. Want in?',
    types: ['club', 'table'], moods: ['cozy'], sizes: ['small', 'medium'], setting: 'indoor', kids: 'no', food: 'share', recurring: true, prep: 'afternoon',
  },
  {
    id: 'book-club-food', title: 'Book club with real food',
    what: 'Pick a short book, meet every six weeks, and let the host serve something from the story.',
    serve: 'A dish inspired by the book, or just good cheese and bread.',
    text: 'Want to start a book club with me? Short books, real food, every six weeks. First pick is yours.',
    types: ['club'], moods: ['cozy'], sizes: ['small', 'medium'], setting: 'indoor', kids: 'no', food: 'share', recurring: true, prep: 'quick',
  },
  {
    id: 'street-potluck', title: 'Neighborhood street potluck',
    what: 'Tables down the sidewalk or driveway, everyone brings a dish, and nametags so people finally learn each other’s names.',
    serve: 'Potluck — you provide plates, drinks and nametags.',
    text: 'We’re doing a potluck on our street Saturday at 5. Bring a dish and a chair — we’ll have drinks and nametags!',
    types: ['connector', 'open'], moods: ['outdoors', 'lively'], sizes: ['large', 'xl'], setting: 'outdoor', kids: 'welcome', food: 'potluck', recurring: false, prep: 'afternoon',
  },
  {
    id: 'porch-night', title: 'Monthly porch night',
    what: 'Same night every month, porch light on, chairs out. Neighbors stop for five minutes or two hours.',
    serve: 'Lemonade or cider, a bowl of popcorn.',
    text: 'We’re sitting on our porch the first Thursday of every month, 6:30–8:30. Stop by anytime!',
    types: ['open', 'connector'], moods: ['outdoors', 'quick'], sizes: ['medium', 'large', 'xl'], setting: 'outdoor', kids: 'welcome', food: 'light', recurring: true, prep: 'quick',
  },
  {
    id: 'soup-swap', title: 'Soup swap',
    what: 'Everyone makes a big batch of one soup, brings it in jars, and goes home with a freezer full of variety.',
    serve: 'Soup samples, bread, and empty jars to trade.',
    text: 'Soup swap at our place on the 20th! Make a big batch of your favorite, bring it in jars, and leave with everyone else’s.',
    types: ['connector', 'club'], moods: ['cozy'], sizes: ['medium', 'large'], setting: 'indoor', kids: 'welcome', food: 'potluck', recurring: true, prep: 'afternoon',
  },
  {
    id: 'trivia-night', title: 'Trivia night at home',
    what: 'Four rounds of questions, teams of three, and one round entirely about the people in the room.',
    serve: 'Pizza and a snack table.',
    text: 'Hosting trivia night Friday at 7. Form a team of 3 or I’ll assign you one. Bragging rights only.',
    types: ['game'], moods: ['lively'], sizes: ['medium', 'large'], setting: 'indoor', kids: 'no', food: 'share', recurring: true, prep: 'afternoon',
  },
  {
    id: 'sunday-dinner', title: 'Standing Sunday dinner',
    what: 'The same night every week. Whoever’s around comes. Over time it becomes the thing everyone plans around.',
    serve: 'A roast, a pot of chili, or pasta — something that stretches.',
    text: 'We’re starting a standing Sunday dinner at 5. Every week, door’s open. Come whenever you can.',
    types: ['table', 'club'], moods: ['cozy'], sizes: ['small', 'medium'], setting: 'indoor', kids: 'welcome', food: 'host', recurring: true, prep: 'afternoon',
  },
  {
    id: 'milestone-dinner', title: 'A dinner to celebrate someone',
    what: 'Gather the people who love one person. Everyone brings a memory or a few kind words to share at the table.',
    serve: 'Their favorite meal, and a dessert with a candle.',
    text: 'I’m hosting a dinner to celebrate [name] on the [date]. Come ready to share one favorite memory of them!',
    types: ['celebrate', 'table'], moods: ['cozy'], sizes: ['small', 'medium'], setting: 'indoor', kids: 'welcome', food: 'host', recurring: false, prep: 'weeks',
  },
  {
    id: 'decade-party', title: 'Pick-a-decade party',
    what: 'Choose a decade. Music, snacks and outfits from that era. Prize for the most committed guest.',
    serve: 'Snacks from the decade — think fondue, pigs in a blanket, punch.',
    text: 'Throwing a 90s party on the 22nd. Dress the part, bring a snack from the decade. Prize for best outfit.',
    types: ['celebrate', 'game'], moods: ['lively'], sizes: ['large', 'xl'], setting: 'indoor', kids: 'no', food: 'share', recurring: false, prep: 'weeks',
  },
  {
    id: 'walk-talk', title: 'Walk & talk club',
    what: 'Meet at the same corner every week, walk for 45 minutes, and talk. End with coffee if anyone’s free.',
    serve: 'Coffee afterward — optional.',
    text: 'Starting a Saturday morning walk — 8am at the park entrance, 45 minutes, any pace. Want to join?',
    types: ['club', 'open'], moods: ['outdoors', 'quick'], sizes: ['small', 'medium'], setting: 'away', venue: 'outdoors', kids: 'welcome', food: 'light', recurring: true, prep: 'quick',
  },
  {
    id: 'cook-together', title: 'Make-it-together night',
    what: 'Nobody cooks ahead. Everyone arrives and you make dumplings, pasta or pizza from scratch together.',
    serve: 'Whatever you make together, plus a salad.',
    text: 'Dumpling-making night Friday! I’ll have the ingredients, you bring your hands. 6pm.',
    types: ['table', 'game'], moods: ['lively'], sizes: ['small', 'medium'], setting: 'indoor', kids: 'welcome', food: 'host', recurring: false, prep: 'afternoon',
  },
  {
    id: 'movie-question', title: 'Movie night with one question after',
    what: 'Watch a feel-good movie, then pass around one question: what was the best moment in it, and why?',
    serve: 'Popcorn bar with toppings.',
    text: 'Movie night at ours Saturday at 7. Popcorn bar provided, blankets encouraged.',
    types: ['game', 'open'], moods: ['cozy'], sizes: ['small', 'medium'], setting: 'indoor', kids: 'welcome', food: 'light', recurring: true, prep: 'quick',
  },
  {
    id: 'park-picnic', title: 'Big picnic in the park',
    what: 'Claim a spot with blankets, everyone brings something to share, and kids run between families.',
    serve: 'Potluck picnic — sandwiches, fruit, cookies.',
    text: 'Picnic at the park Sunday at noon! Bring a blanket and something to share. Kids very welcome.',
    types: ['connector', 'open'], moods: ['outdoors', 'kids'], sizes: ['medium', 'large', 'xl'], setting: 'away', venue: 'outdoors', kids: 'centered', food: 'potluck', recurring: false, prep: 'quick',
  },
  {
    id: 'yard-games', title: 'Front-yard games & lemonade',
    what: 'Set up lawn games out front where neighbors can see. Anyone walking by is invited to play a round.',
    serve: 'A big jar of lemonade and popsicles.',
    text: 'Lawn games in our front yard Saturday afternoon. Come play a round — lemonade’s on us.',
    types: ['open', 'game'], moods: ['outdoors', 'kids'], sizes: ['medium', 'large'], setting: 'outdoor', kids: 'centered', food: 'light', recurring: false, prep: 'quick',
  },
  {
    id: 'making-night', title: 'Making night',
    what: 'Everyone works on something with their hands — cards, wreaths, knitting, a project — and talks while they make.',
    serve: 'Tea, coffee and something to snack on.',
    text: 'Making night Tuesday at 7 — bring a project or I’ll have card-making supplies. Mostly an excuse to talk.',
    types: ['club', 'game'], moods: ['cozy'], sizes: ['small', 'medium'], setting: 'indoor', kids: 'welcome', food: 'share', recurring: true, prep: 'afternoon',
  },
  {
    id: 'brunch-toast', title: 'Brunch with a toast',
    what: 'A slow late-morning brunch. Before anyone eats, everyone raises a glass to one good thing.',
    serve: 'Egg bake, fruit, pastries, coffee and juice.',
    text: 'Brunch at our place Saturday at 10:30. Bring your appetite and one good thing to toast to.',
    types: ['celebrate', 'table'], moods: ['cozy'], sizes: ['small', 'medium'], setting: 'indoor', kids: 'welcome', food: 'host', recurring: false, prep: 'afternoon',
  },
  {
    id: 'welcome-open-house', title: 'Welcome-the-neighbor open house',
    what: 'Someone new moved in? Host a two-hour open house so the whole street can say hello.',
    serve: 'Potluck snacks, coffee and a welcome card everyone signs.',
    text: 'The [family] just moved in down the street! Open house at ours Sunday 2–4 to welcome them. Bring a snack if you can.',
    types: ['connector', 'open'], moods: ['cozy', 'kids'], sizes: ['medium', 'large', 'xl'], setting: 'either', kids: 'welcome', food: 'potluck', recurring: false, prep: 'quick',
  },
  {
    id: 'best-thing-dinner', title: 'Best thing dinner',
    what: 'Everyone brings a dish and one story: the best thing that happened to them this year. Go around the table.',
    serve: 'Potluck, with you making the main dish.',
    text: 'Hosting a "best thing" dinner on the 30th. Bring a dish and the best thing that happened to you this year.',
    types: ['table', 'celebrate'], moods: ['cozy'], sizes: ['medium'], setting: 'indoor', kids: 'welcome', food: 'share', recurring: false, prep: 'afternoon',
  },
  {
    id: 'watch-party', title: 'Game-day watch party',
    what: 'The big game on, everyone in their team colors, and a snack table that gets more attention than the score.',
    serve: 'Wings, chili, a snack table people add to.',
    text: 'Watching the game at ours Sunday — kickoff at 3. Wear your colors and bring a snack!',
    types: ['game', 'celebrate'], moods: ['lively'], sizes: ['medium', 'large'], setting: 'indoor', kids: 'welcome', food: 'share', recurring: true, prep: 'quick',
  },
  {
    id: 'story-circle', title: 'Bonfire story circle',
    what: 'A fire and one prompt each time — the best trip, the best advice, the best day. Everyone gets a turn.',
    serve: 'Hot cocoa, cider, s’mores.',
    text: 'Bonfire story night Friday at 8. One prompt, everyone tells a story. Bring a chair and a blanket.',
    types: ['club', 'open'], moods: ['outdoors', 'cozy'], sizes: ['medium', 'large'], setting: 'outdoor', kids: 'no', food: 'light', recurring: true, prep: 'quick',
  },
  {
    id: 'kids-art-club', title: 'Kids’ art & snack club',
    what: 'A rotating after-school hour: one family hosts, kids make something, parents get a coffee and a breather.',
    serve: 'Fruit, crackers, juice boxes — and coffee for grown-ups.',
    text: 'Starting a kids’ art club — Wednesdays after school, rotating houses. I’ll host the first one!',
    types: ['club', 'connector'], moods: ['kids'], sizes: ['small', 'medium'], setting: 'indoor', kids: 'centered', food: 'share', recurring: true, prep: 'quick',
  },
  {
    id: 'karaoke', title: 'Living-room karaoke',
    what: 'A TV, a playlist of sing-along songs, and a rule that everyone sings at least once — duets count.',
    serve: 'Snacks people bring, and a big pitcher of something cold.',
    text: 'Karaoke night at ours Saturday at 8! Everyone sings once. Duets count. Bring a snack.',
    types: ['game', 'celebrate'], moods: ['lively'], sizes: ['medium', 'large'], setting: 'indoor', kids: 'no', food: 'share', recurring: false, prep: 'quick',
  },
  {
    id: 'cookie-exchange', title: 'Holiday cookie exchange',
    what: 'Everyone bakes a few dozen of one cookie, and you all leave with a box of every kind.',
    serve: 'Cookies (obviously), coffee, cocoa and boxes to take home.',
    text: 'Cookie exchange at ours on the 15th! Bake 3 dozen of one kind and leave with a box of everyone’s.',
    types: ['connector', 'celebrate'], moods: ['cozy', 'kids'], sizes: ['medium', 'large'], setting: 'indoor', kids: 'welcome', food: 'potluck', recurring: true, prep: 'afternoon',
  },
  // ---------- Out and about ----------
  {
    id: 'coffee-walk', title: 'Coffee and a long walk',
    what: 'Grab coffees to go and walk somewhere pretty. Side by side is often easier than face to face for real conversation.',
    serve: 'Whatever the coffee shop has. Everyone gets their own.',
    text: 'Coffee and a walk Saturday morning? Meet at [coffee shop] at 9 — I’ve missed talking with you.',
    types: ['club', 'open'], moods: ['quick', 'outdoors'], sizes: ['small'], setting: 'away', venue: 'outdoors', kids: 'welcome', food: 'order', recurring: true, prep: 'quick',
  },
  {
    id: 'hike-breakfast', title: 'Sunrise hike, then breakfast',
    what: 'Start early on an easy trail, catch the sunrise, then go somewhere warm for pancakes.',
    serve: 'Breakfast at a diner afterward — everyone orders their own.',
    text: 'Sunrise hike Saturday, then breakfast? Meet at the [trailhead] at 6:30. Easy trail, big pancakes after.',
    types: ['club', 'game'], moods: ['outdoors'], sizes: ['small', 'medium'], setting: 'away', venue: 'outdoors', kids: 'welcome', food: 'order', recurring: true, prep: 'quick',
  },
  {
    id: 'restaurant-long-table', title: 'Long table at a local restaurant',
    what: 'Call ahead for one long table so nobody’s split up. Everyone orders their own; you just bring the people together.',
    serve: 'Family-style plates to share, if the restaurant does them.',
    text: 'I booked a long table at [restaurant] Friday at 7 — come eat with a bunch of us! Everyone orders their own.',
    types: ['table', 'celebrate'], moods: ['lively', 'cozy'], sizes: ['medium', 'large'], setting: 'away', venue: 'restaurant', kids: 'no', food: 'order', recurring: false, prep: 'afternoon',
  },
  {
    id: 'brunch-out', title: 'Brunch out',
    what: 'A slow late-morning brunch somewhere with good coffee. Start with a toast to one good thing from the week.',
    serve: 'Whatever’s on the menu. Pancakes for the table are a strong move.',
    text: 'Brunch Sunday at [café], 10:30? My treat on the coffee.',
    types: ['table', 'celebrate'], moods: ['cozy', 'quick'], sizes: ['small', 'medium'], setting: 'away', venue: 'restaurant', kids: 'welcome', food: 'order', recurring: false, prep: 'quick',
  },
  {
    id: 'restaurant-club', title: 'New-restaurant club',
    what: 'Once a month, the group tries a restaurant none of you have been to. Whoever picked it gets to order dessert for the table.',
    serve: 'Something new every month.',
    text: 'Want to start a new-restaurant club? Once a month, somewhere none of us have tried. I’ll pick the first one.',
    types: ['club', 'table'], moods: ['lively'], sizes: ['small', 'medium'], setting: 'away', venue: 'restaurant', kids: 'no', food: 'order', recurring: true, prep: 'quick',
  },
  {
    id: 'cafe-game-night', title: 'Game night at a café',
    what: 'Bring a deck of cards or a small game to a café or game shop with big tables. No hosting, no cleanup.',
    serve: 'Drinks and snacks from the café.',
    text: 'Game night at [café] Thursday at 7? Bring a game, I’ll bring cards. No cleanup required.',
    types: ['game', 'club'], moods: ['lively', 'quick'], sizes: ['small', 'medium'], setting: 'away', venue: 'restaurant', kids: 'no', food: 'order', recurring: true, prep: 'quick',
  },
  {
    id: 'bowling-night', title: 'Bowling night',
    what: 'Two lanes, silly team names and a trophy from the dollar store for the winners.',
    serve: 'Fries and pizza from the snack bar.',
    text: 'Bowling Friday at 7! Team names required. The trophy is ugly and you will want it.',
    types: ['game', 'celebrate'], moods: ['lively', 'kids'], sizes: ['medium', 'large'], setting: 'away', venue: 'activity', kids: 'welcome', food: 'order', recurring: true, prep: 'quick',
  },
  {
    id: 'mini-golf', title: 'Mini golf showdown',
    what: 'Eighteen holes, one scorecard, and ice cream afterward for everybody — winners and losers alike.',
    serve: 'Ice cream after.',
    text: 'Mini golf Saturday afternoon? Loser buys nothing, everyone gets ice cream after. Bring the kids.',
    types: ['game'], moods: ['lively', 'kids'], sizes: ['small', 'medium'], setting: 'away', venue: 'activity', kids: 'centered', food: 'light', recurring: false, prep: 'quick',
  },
  {
    id: 'class-together', title: 'Take a class together',
    what: 'Pottery, cooking, dance, painting — sign up for a one-night class as a group. Learning something new together is a fast way to get close.',
    serve: 'Dinner or drinks nearby afterward.',
    text: 'Want to take a [pottery] class with me on the 15th? It’s one night, no experience needed. I’ll send the link.',
    types: ['club', 'game'], moods: ['lively', 'cozy'], sizes: ['small', 'medium'], setting: 'away', venue: 'activity', kids: 'no', food: 'light', recurring: false, prep: 'afternoon',
  },
  {
    id: 'skating-cocoa', title: 'Skating and cocoa',
    what: 'An hour at the ice rink or roller rink, lots of falling down, then hot cocoa to warm up.',
    serve: 'Hot cocoa and something sweet.',
    text: 'Skating Sunday at 2, then cocoa! Kids and wobbly grown-ups very welcome.',
    types: ['game', 'celebrate'], moods: ['kids', 'cozy'], sizes: ['medium', 'large'], setting: 'away', venue: 'activity', kids: 'centered', food: 'light', recurring: false, prep: 'quick',
  },
  {
    id: 'farmers-market', title: 'Farmers market morning',
    what: 'Meet at the market, wander, sample everything, and each pick one thing to share on a bench before you go.',
    serve: 'Whatever looks good at the stalls.',
    text: 'Farmers market Saturday at 9? Let’s each find one thing to share.',
    types: ['open', 'club'], moods: ['outdoors', 'cozy'], sizes: ['small', 'medium'], setting: 'away', venue: 'event', kids: 'welcome', food: 'order', recurring: true, prep: 'quick',
  },
  {
    id: 'concert-park', title: 'Concert in the park',
    what: 'Find a free outdoor concert, spread out blankets, and bring a picnic to share.',
    serve: 'A picnic — everyone brings something.',
    text: 'Free concert in [park] Friday at 7! Bring a blanket and something to share. We’ll save a spot.',
    types: ['open', 'celebrate'], moods: ['outdoors', 'lively'], sizes: ['medium', 'large', 'xl'], setting: 'away', venue: 'event', kids: 'welcome', food: 'potluck', recurring: false, prep: 'quick',
  },
  {
    id: 'food-truck-crawl', title: 'Food truck crawl',
    what: 'Find where the food trucks gather and share one thing from each. Vote on the winner at the end.',
    serve: 'A little of everything.',
    text: 'Food truck crawl Saturday at 6 — we share everything and vote on a winner. In?',
    types: ['game', 'open'], moods: ['lively', 'quick'], sizes: ['small', 'medium', 'large'], setting: 'away', venue: 'event', kids: 'welcome', food: 'order', recurring: false, prep: 'quick',
  },
  {
    id: 'volunteer-together', title: 'Volunteer together',
    what: 'Sign the group up for a shift at a food pantry, a park cleanup or a community build. Grab a meal together afterward.',
    serve: 'A meal or coffee after the shift.',
    text: 'Want to volunteer together on the 20th? It’s a [food pantry] shift, 9–12, then lunch on me.',
    types: ['connector', 'club'], moods: ['kids'], sizes: ['medium', 'large'], setting: 'away', venue: 'community', kids: 'welcome', food: 'light', recurring: true, prep: 'afternoon',
  },
  {
    id: 'community-potluck', title: 'Community room potluck',
    what: 'Borrow the fellowship hall, library room or clubhouse and invite everyone. Tables, nametags and a dish from every family.',
    serve: 'Potluck — you provide plates, drinks and nametags.',
    text: 'Potluck at [community room] Sunday at 5! Bring a dish and anyone who’d like to come.',
    types: ['connector', 'celebrate'], moods: ['cozy', 'kids'], sizes: ['large', 'xl'], setting: 'away', venue: 'community', kids: 'welcome', food: 'potluck', recurring: true, prep: 'afternoon',
  },
  {
    id: 'lake-day', title: 'Lake day',
    what: 'Claim a spot by the water, bring chairs and a cooler, and let the afternoon go long.',
    serve: 'A cooler of drinks, sandwiches and watermelon — everyone brings something.',
    text: 'Lake day Saturday! We’ll be at [spot] from noon on. Bring chairs, sunscreen and something for the cooler.',
    types: ['open', 'connector'], moods: ['outdoors', 'kids'], sizes: ['medium', 'large'], setting: 'away', venue: 'outdoors', kids: 'centered', food: 'potluck', recurring: false, prep: 'afternoon',
  },
];

// Twists the generator adds. `path` limits a twist to home or out-and-about; none = both.
export const twists: { text: string; path?: 'home' | 'out' }[] = [
  { text: 'Ask every guest to bring the best thing that happened to them this month.' },
  { text: 'Phones go in a basket by the door until dessert.', path: 'home' },
  { text: 'Hand-write a name card for each guest with one thing you appreciate about them.' },
  { text: 'Invite one person nobody else knows yet.' },
  { text: 'Candlelight only — turn off the overhead lights.', path: 'home' },
  { text: 'Everyone teaches the group something in five minutes or less.' },
  { text: 'End with a toast to someone who isn’t in the room.' },
  { text: 'Start a guest book and ask everyone to answer one question in it.', path: 'home' },
  { text: 'Pick a decade, and play only music from it.', path: 'home' },
  { text: 'Everyone brings one photo from the best year of their life.' },
  { text: 'Breakfast foods only, whatever time it is.', path: 'home' },
  { text: 'Go around and finish the sentence: “The best thing that could happen this year is…”' },
  { text: 'Leave the porch light on and let neighbors drop in.', path: 'home' },
  { text: 'Each guest brings one ingredient, and you build dinner together.', path: 'home' },
  { text: 'Play one round of “best thing, hard thing” — everyone shares one of each.' },
  { text: 'Phones away until the check comes.', path: 'out' },
  { text: 'Winner picks where you go next time.', path: 'out' },
  { text: 'End somewhere new for dessert.', path: 'out' },
  { text: 'Take one group photo the moment everyone arrives.', path: 'out' },
  { text: 'Make it a standing date: same place, same time next month.', path: 'out' },
  { text: 'Everyone brings a friend nobody else has met yet.', path: 'out' },
];

// Questions the generator suggests for the table.
export const tableQuestions: string[] = [
  'What was the best part of your week?',
  'Who’s someone you’re glad you met this year?',
  'What’s the best meal you can remember?',
  'What is the best thing that could happen this year?',
  'What’s a small moment you still think about?',
  'What would your perfect ordinary Saturday look like?',
  'What’s a tradition you hope never ends?',
  'Who taught you something important when you were younger?',
];
