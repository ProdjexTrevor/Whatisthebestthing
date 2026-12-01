// Ideas for the Host picker (/host/). Each mood has a list of ideas; the
// "Another idea" button cycles through them. Add more ideas to any mood.

export type HostIdea = {
  title: string;
  what: string;
  serve: string;
  text: string; // the first text to send to guests
};

export const moods = [
  { id: 'cozy', label: 'Cozy' },
  { id: 'lively', label: 'Lively' },
  { id: 'outdoors', label: 'Outdoors' },
  { id: 'kids', label: 'Kid-friendly' },
  { id: 'quick', label: 'Last-minute' },
] as const;

export const sizes = [
  { id: 'small', label: '2–4 people', tip: 'Keep it at the kitchen table. Fewer people, longer conversations.' },
  { id: 'medium', label: '5–10 people', tip: 'Ask two people to bring a dish. It turns guests into co-hosts.' },
  { id: 'large', label: '10+ people', tip: 'Set up stations so people mingle, and greet everyone at the door yourself.' },
] as const;

export const ideas: Record<(typeof moods)[number]['id'], HostIdea[]> = {
  cozy: [
    {
      title: 'Soup & story night',
      what: 'One pot on the stove, bread on the table, and everyone brings one good thing that happened this month.',
      serve: 'A big pot of soup, crusty bread, something sweet from the store.',
      text: 'Making a big pot of soup Thursday. Come eat and tell me the best thing that happened to you this month?',
    },
    {
      title: 'Puzzle & tea evening',
      what: 'A half-finished puzzle on the table, a kettle that never stops, and no agenda at all.',
      serve: 'Three kinds of tea, shortbread, clementines.',
      text: 'I have a 1,000-piece puzzle and nowhere to be Sunday night. Want to help?',
    },
  ],
  lively: [
    {
      title: 'Game night tournament',
      what: 'Three short games, a scoreboard on the fridge, and a ridiculous prize for the winner.',
      serve: 'Chips, dips and a make-your-own slider bar.',
      text: 'Game night at mine Saturday. There will be a trophy. It is not a nice trophy. You in?',
    },
    {
      title: 'Dance-in-the-kitchen party',
      what: 'Everyone adds three songs to a shared playlist. No one is allowed to skip.',
      serve: 'Tacos and a big bowl of lemonade.',
      text: 'Kitchen dance party Friday. Send me your 3 songs, no skipping allowed.',
    },
  ],
  outdoors: [
    {
      title: 'Porch supper at sunset',
      what: 'Drag the table outside, string up some lights, and eat slowly until the light goes.',
      serve: 'Grilled anything, a big salad, watermelon.',
      text: 'Eating on the porch Saturday around sunset. Bring a chair and an appetite?',
    },
    {
      title: 'Backyard fire & s’mores',
      what: 'A fire, a circle of chairs, and one question passed around: what’s the best thing that could happen this year?',
      serve: 'S’mores, hot cider, hot dogs on sticks.',
      text: 'Lighting the fire pit Friday night. S’mores provided, stories required.',
    },
  ],
  kids: [
    {
      title: 'Pancake Saturday',
      what: 'A morning open house. Kids decorate pancakes, grown-ups get real coffee.',
      serve: 'Pancakes with a toppings bar, fruit, coffee.',
      text: 'Pancake morning at ours Saturday 9–11. Bring the kids, we’ll bring the syrup.',
    },
    {
      title: 'Backyard olympics',
      what: 'Sack races, a water-balloon toss and paper medals for everyone.',
      serve: 'Popsicles, sandwiches cut into triangles.',
      text: 'Backyard olympics Sunday afternoon! Medals for all, wear clothes that can get wet.',
    },
  ],
  quick: [
    {
      title: 'Takeout & catch-up',
      what: 'No cooking, no cleaning first. Order in and just be together tonight.',
      serve: 'Whatever’s closest. Paper plates are fine.',
      text: 'Ordering takeout tonight and I’d love company. No cleaning was done. Come over?',
    },
    {
      title: 'Dessert drop-in',
      what: 'One hour, one dessert, porch light on. Whoever can come, comes.',
      serve: 'A store-bought pie, ice cream, coffee.',
      text: 'Porch light’s on 8–9 tonight and there’s pie. Stop by if you can!',
    },
  ],
};
