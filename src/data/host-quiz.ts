// The hosting quiz: questions, the six hosting styles, and the scoring rubric.
// How scoring works is explained in brain/host-quiz.md.

import type { HostType, Size, Setting, Kids, Food, Prep, Path, Venue } from './host-library';

export type HostStyle = {
  id: HostType;
  name: string;
  tagline: string;
  description: string;
  strengths: string[];
  tip: string;
};

export const styles: HostStyle[] = [
  {
    id: 'table',
    name: 'The Table Setter',
    tagline: 'Your gatherings are built around a meal and a good conversation.',
    description:
      'You love a table full of people who stay long after the plates are cleared. Small groups, real food and conversations that go somewhere are where you shine.',
    strengths: ['Making people feel cared for', 'Conversations that go deep', 'A meal people remember'],
    tip: 'Plan one good question for after everyone has a plate. It turns dinner into the conversation you were hoping for.',
  },
  {
    id: 'game',
    name: 'The Game Night Captain',
    tagline: 'Your gatherings are built around something to do together.',
    description:
      'You know that people relax when their hands are busy. Games, challenges and activities give everyone an easy way in — and you love the noise when the whole room laughs at once.',
    strengths: ['Breaking the ice fast', 'Getting quiet people involved', 'Big shared laughs'],
    tip: 'Keep each game short and the rules simple. The best game nights have more laughing than reading instructions.',
  },
  {
    id: 'open',
    name: 'The Open Door',
    tagline: 'Your gatherings are casual, come-as-you-are and easy to say yes to.',
    description:
      'You don’t need a plan to have people over — you just need the porch light on. Drop-ins, last-minute invitations and low-key nights are your gift. People feel at home with you fast.',
    strengths: ['Making hosting look easy', 'Spontaneous invitations', 'No pressure on anyone'],
    tip: 'Pick a regular time — the same night each week or month — so people know your door is open.',
  },
  {
    id: 'club',
    name: 'The Club Founder',
    tagline: 'Your gatherings come back again and again around something you share.',
    description:
      'You love a rhythm: the book club, the supper club, the Saturday walk. Gathering around a shared interest turns acquaintances into a crew, and you’re the one who keeps it going.',
    strengths: ['Building traditions', 'Turning interests into friendships', 'Consistency people count on'],
    tip: 'Set the next date before everyone leaves. Clubs last when the next one is already on the calendar.',
  },
  {
    id: 'connector',
    name: 'The Connector',
    tagline: 'Your gatherings bring lots of people together, and everyone pitches in.',
    description:
      'You think bigger than one table. Potlucks, neighborhood nights and open houses are your thing — you love introducing people and watching a group become a community.',
    strengths: ['Bringing strangers together', 'Making everyone a co-host', 'Building community'],
    tip: 'Use nametags and introduce people by something they have in common. That’s how a crowd becomes a community.',
  },
  {
    id: 'celebrate',
    name: 'The Celebration Maker',
    tagline: 'Your gatherings mark the moments that matter.',
    description:
      'Birthdays, milestones, themes, toasts — you love making a moment feel special. You put in the planning so other people feel celebrated, and it shows.',
    strengths: ['Making people feel honored', 'Themes and details', 'Moments people talk about for years'],
    tip: 'Build in one moment where people say something kind out loud — a toast, a memory, a note. It’s what they’ll remember.',
  },
];

type Points = Partial<Record<HostType, number>>;

export type ChoiceOption = {
  label: string;
  points: Points;
  // Optional answers that also narrow the ideas suggested at the end.
  size?: Size;
  setting?: Setting | 'small-space';
  kids?: Kids;
  food?: Food;
  recurring?: boolean;
  prep?: Prep;
  venue?: Venue;
};

// `path` shows a question only for one answer to "Where are you gathering?" (none = both).
export type ChoiceQuestion = { id: string; kind: 'choice'; prompt: string; help?: string; path?: Path; options: ChoiceOption[] };

export type ScaleQuestion = {
  id: string;
  kind: 'scale';
  prompt: string;
  help?: string;
  path?: Path;
  low: string; // label for 1
  high: string; // label for 5
  // Points per step: at 1 a style gets `low` × 4, at 5 it gets `high` × 4, in between is linear.
  low_points: Points;
  high_points: Points;
};

export type Question = ChoiceQuestion | ScaleQuestion;

export const questions: Question[] = [
  {
    id: 'occasion', kind: 'choice', prompt: 'What’s the reason for gathering?',
    options: [
      { label: 'Just because — I want people around', points: { open: 2, table: 1 } },
      { label: 'Celebrating someone or something', points: { celebrate: 3 } },
      { label: 'A shared interest (books, food, faith, a sport, a hobby)', points: { club: 3, game: 1 } },
      { label: 'Getting to know neighbors', points: { connector: 2, open: 2 } },
      { label: 'Reconnecting with friends', points: { table: 3 } },
    ],
  },
  {
    id: 'frequency', kind: 'choice', prompt: 'Is this a one-time event or something ongoing?',
    options: [
      { label: 'One time', points: { celebrate: 2, table: 1 }, recurring: false },
      { label: 'A few times a year', points: { connector: 1, table: 1, game: 1 } },
      { label: 'Ongoing — a club or tradition', points: { club: 3, open: 1, game: 1 }, recurring: true },
    ],
  },
  {
    id: 'food', kind: 'choice', prompt: 'Who’s bringing what?', path: 'home',
    options: [
      { label: 'I’m hosting everything', points: { table: 3, celebrate: 1 }, food: 'host' },
      { label: 'I’ll make the main thing; others fill in', points: { table: 1, connector: 1, game: 1 }, food: 'share' },
      { label: 'Everyone brings something — potluck', points: { connector: 3, club: 1 }, food: 'potluck' },
      { label: 'Order in or keep it to snacks', points: { game: 2, open: 2 }, food: 'light' },
    ],
  },
  {
    id: 'food-out', kind: 'choice', prompt: 'How will food and costs work?', path: 'out',
    options: [
      { label: 'Everyone covers their own', points: { open: 1, game: 1, club: 1 }, food: 'order' },
      { label: 'I’m treating', points: { celebrate: 2, table: 2 }, food: 'host' },
      { label: 'Bring-your-own picnic — everyone shares', points: { connector: 3, open: 1 }, food: 'potluck' },
      { label: 'Snacks at most — food isn’t the point', points: { game: 2, club: 1 }, food: 'light' },
    ],
  },
  {
    id: 'focus', kind: 'choice', prompt: 'What should the main focus be?',
    options: [
      { label: 'Talking — good conversation', points: { table: 2, open: 1, club: 1 } },
      { label: 'A game or activity', points: { game: 3 } },
      { label: 'Food — cooking or eating together', points: { connector: 2, table: 1 } },
      { label: 'Celebrating someone', points: { celebrate: 3 } },
      { label: 'A little of everything', points: { open: 1, connector: 1, game: 1, table: 1 } },
    ],
  },
  {
    id: 'size', kind: 'choice', prompt: 'How many people are you picturing?',
    options: [
      { label: '2–4', points: { table: 2 }, size: 'small' },
      { label: '5–10', points: { game: 1, table: 1, club: 1 }, size: 'medium' },
      { label: '11–20', points: { connector: 2, celebrate: 1, open: 1 }, size: 'large' },
      { label: '20 or more', points: { connector: 2, open: 2, celebrate: 1 }, size: 'xl' },
    ],
  },
  {
    id: 'space', kind: 'choice', prompt: 'What kind of space do you have?', path: 'home',
    options: [
      { label: 'A small apartment or tight space', points: { table: 1, game: 1 }, setting: 'small-space' },
      { label: 'An average home', points: { game: 1, club: 1 } },
      { label: 'A big kitchen or dining room', points: { table: 2, connector: 1 } },
      { label: 'A backyard, porch or patio', points: { open: 2, connector: 2 }, setting: 'outdoor' },
    ],
  },
  {
    id: 'place', kind: 'choice', prompt: 'What kind of place are you picturing?', path: 'out',
    options: [
      { label: 'A park, trail, lake or beach', points: { open: 2, connector: 1 }, venue: 'outdoors' },
      { label: 'A restaurant or café', points: { table: 3 }, venue: 'restaurant' },
      { label: 'An activity — bowling, mini golf, a class', points: { game: 3 }, venue: 'activity' },
      { label: 'A community space — church, library, rec center', points: { connector: 2, club: 1 }, venue: 'community' },
      { label: 'A local event — a market, concert or game', points: { celebrate: 2, open: 1 }, venue: 'event' },
    ],
  },
  {
    id: 'planning', kind: 'scale', prompt: 'How much do you enjoy planning the details?',
    low: 'Not at all', high: 'I love it',
    low_points: { open: 0.75 }, high_points: { celebrate: 0.75, table: 0.5 },
  },
  {
    id: 'energy', kind: 'scale', prompt: 'What energy are you hoping for?',
    low: 'Calm and cozy', high: 'Loud and lively',
    low_points: { table: 0.75, club: 0.25 }, high_points: { game: 0.75, celebrate: 0.5 },
  },
  {
    id: 'strangers', kind: 'scale', prompt: 'How comfortable are you hosting people you don’t know well yet?',
    low: 'Close friends only', high: 'The more new faces the better',
    low_points: { table: 0.5 }, high_points: { connector: 0.75, open: 0.5 },
  },
  {
    id: 'cooking', kind: 'choice', prompt: 'How do you feel about cooking for a group?', path: 'home',
    options: [
      { label: 'I’d rather not', points: { game: 1, open: 1 } },
      { label: 'Simple stuff is fine', points: { connector: 1, open: 1, club: 1 } },
      { label: 'I love it', points: { table: 3 } },
    ],
  },
  {
    id: 'prep', kind: 'choice', prompt: 'How much time do you have to plan?',
    options: [
      { label: 'Under an hour', points: { open: 2, game: 1 }, prep: 'quick' },
      { label: 'An afternoon', points: { table: 2, connector: 1 }, prep: 'afternoon' },
      { label: 'I’d happily plan for weeks', points: { celebrate: 3 }, prep: 'weeks' },
    ],
  },
  {
    id: 'budget', kind: 'choice', prompt: 'What’s your budget?',
    options: [
      { label: 'Next to nothing', points: { open: 1, connector: 1 } },
      { label: 'Modest', points: { game: 1, table: 1, club: 1 } },
      { label: 'Happy to splurge a little', points: { celebrate: 2, table: 1 } },
    ],
  },
  {
    id: 'kids', kind: 'choice', prompt: 'Will kids be there?',
    options: [
      { label: 'No kids this time', points: { club: 1, game: 1 }, kids: 'no' },
      { label: 'Kids are welcome', points: { connector: 1, open: 1 }, kids: 'welcome' },
      { label: 'It’s built around the kids', points: { celebrate: 1, connector: 1, open: 1 }, kids: 'centered' },
    ],
  },
  {
    id: 'time', kind: 'choice', prompt: 'What time of day feels right?',
    options: [
      { label: 'Morning', points: { open: 1, club: 1 } },
      { label: 'Afternoon', points: { connector: 1, game: 1 } },
      { label: 'Evening', points: { table: 1, game: 1, celebrate: 1 } },
      { label: 'Late night', points: { game: 2 } },
    ],
  },
  {
    id: 'structure', kind: 'choice', prompt: 'How structured should it be?',
    options: [
      { label: 'Loose — people come and go', points: { open: 3 } },
      { label: 'Some structure — a meal or a start time', points: { connector: 1, table: 1, club: 1 } },
      { label: 'A clear plan with a start and an end', points: { game: 1, celebrate: 2, club: 1 } },
    ],
  },
  {
    id: 'outdoors', kind: 'choice', prompt: 'Indoors or outdoors?', path: 'home',
    options: [
      { label: 'Indoors', points: { club: 1, game: 1 } },
      { label: 'Outdoors', points: { open: 2, connector: 1 }, setting: 'outdoor' },
      { label: 'Either works', points: {} },
    ],
  },
  {
    id: 'best', kind: 'choice', prompt: 'What would make it the best night?',
    help: 'Pick the one that would make you happiest driving home — or closing the door.',
    options: [
      { label: 'A conversation that goes late', points: { table: 3 } },
      { label: 'Everyone laughing at the same time', points: { game: 3 } },
      { label: 'Someone new feeling welcome', points: { connector: 2, open: 2 } },
      { label: 'A new tradition is born', points: { club: 3 } },
      { label: 'Someone feeling truly celebrated', points: { celebrate: 3 } },
    ],
  },
];
