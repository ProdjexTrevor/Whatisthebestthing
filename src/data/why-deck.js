// The deck. Each block is one "why". Every line is a card: the first letter is the card's
// second why, the rest is what the player reads. Keep the order: saved games refer to positions.
export const WHYS = {
A: { name: 'Adventure', color: '#ff7f66', noun: 'An adventurous spirit', tail: 'who has an eye on the horizon',
  because: 'I come alive somewhere new', feel: 'The thrill of somewhere new',
  means: 'The destinations are almost interchangeable. What you want is the feeling of not knowing what is around the corner, and a normal week rarely supplies it. You do not have to wait for a big trip to feed this.',
  weekly: ['go one place I have never been, even if it is ten minutes away', 'take a different route and stop somewhere along it', 'eat, watch or try one thing I cannot predict', 'spend one unplanned hour outside my own neighborhood'],
  monthly: 'One day trip with no fixed plan', effort: 'Put the big trip on the calendar before you feel ready. Dates create adventures; wishing does not.', off: 'A quieter, closer-to-home year is a fine choice.' },
C: { name: 'Connection', color: '#ffb3c1', noun: 'A people person', tail: 'who wants loved ones close',
  because: 'the people I love are the point', feel: 'Being close to people I love',
  means: 'Behind most of these is a person, or the hope of one. You want to be known, and to have the time to know others well. Activities are how you get there, so choose the ones with company built in.',
  weekly: ['share one unhurried meal with someone I love, phones away', 'call one person I miss', 'invite someone along to something I was doing anyway', 'write one message that says what I actually feel'],
  monthly: 'Host something small at your place', effort: 'Be the one who invites. Most people are waiting to be asked.', off: 'You do not need a fuller social calendar this year.' },
V: { name: 'Vitality', color: '#7fe0b0', noun: 'An energy seeker', tail: 'who needs to feel strong',
  because: 'everything is better when my body feels good', feel: 'Feeling strong and awake in my body',
  means: 'This is less about looks or numbers than about how you want to feel at three in the afternoon. You want a body that says yes when life offers something.',
  weekly: ['move in a way I enjoy on three different days', 'protect one early night', 'spend one long stretch outside in daylight', 'do something physical with another person'],
  monthly: 'Try one new class, trail or sport', effort: 'Protect sleep first. It pays for everything else on this page.', off: 'You can skip the big fitness overhaul.' },
M: { name: 'Mastery', color: '#f7d154', noun: 'A steady climber', tail: 'who loves getting good at things',
  because: 'I love watching myself get better', feel: 'Getting really good at something',
  means: 'You like proof of progress. The specific skill matters less than the slope: starting clumsy, sticking with it, and noticing one day that it has become easy.',
  weekly: ['do two focused practice sessions on one skill', 'finish one small piece of work I am proud of', 'ask someone better than me for one correction', 'write down one thing I can do now that I could not last week'],
  monthly: 'Show your progress to someone', effort: 'Pick one skill and turn down the others until summer.', off: 'Not everything has to become an achievement.' },
K: { name: 'Creativity', color: '#ff9ddb', noun: 'A maker', tail: 'who has to make things',
  because: 'I feel most like myself when I am making something', feel: 'Making something that is mine',
  means: 'You want to leave marks: something exists now that did not before. Talent is beside the point. You have been taking in more than you put out, and you would like to flip that.',
  weekly: ['spend two hours making something before I consume anything', 'finish one small ugly thing', 'share one thing I made with one person', 'collect ten ideas and use one'],
  monthly: 'Finish one piece and put a date on it', effort: 'Finish things. Starting is the fun part and you already know how.', off: 'You can simply enjoy what other people make.' },
F: { name: 'Freedom', color: '#8fd3ff', noun: 'A free agent', tail: 'who wants room to choose',
  because: 'I want my time to belong to me', feel: 'Having real choices about my life',
  means: 'Money, work and time show up here, but they are tools. What you are after is the ability to say no, and to decide how a Tuesday goes.',
  weekly: ['spend one hour on the thing that buys my future freedom', 'say no to one thing I would have resented', 'move a set amount into savings before I spend', 'keep one evening completely unbooked'],
  monthly: 'A 30-minute money and calendar check', effort: 'Work out your number: what one month of freedom costs. Then aim at that.', off: 'Your current setup may already give you enough room.' },
P: { name: 'Peace', color: '#a9e5e0', noun: 'A quiet soul', tail: 'who needs some quiet',
  because: 'I think and love better when I am calm', feel: 'Quiet, and a slower pace',
  means: 'You are not asking for more. You are asking for less noise, less rushing and fewer open tabs in your head. Treat rest as the plan, not the reward for finishing it.',
  weekly: ['take one half day with no plans and no phone', 'start three mornings without a screen', 'sit somewhere quiet for twenty minutes', 'cancel one thing that does not need to happen'],
  monthly: 'One full day with nothing scheduled', effort: 'Subtract before you add. Drop one commitment in January.', off: 'You have energy to spend. Go and spend it.' },
S: { name: 'Service', color: '#ffc48a', noun: 'A giver', tail: 'who wants to matter to others',
  because: 'I want someone to be better off because of me', feel: 'Knowing I made a difference to someone',
  means: 'You want your effort to land on somebody. Achievements feel thin to you unless another person is on the other end of them.',
  weekly: ['do one useful thing for someone who did not ask', 'give one hour to a cause or a neighbor', 'thank one person in specific detail', 'use something I am good at to help one person'],
  monthly: 'One longer volunteer shift with the same group', effort: 'Choose one cause and keep showing up. Depth beats spread.', off: 'Filling your own cup first this year is allowed.' },
B: { name: 'Courage', color: '#ff5d73', noun: 'A brave heart', tail: 'who is ready to be bolder',
  because: 'I am done letting fear make my decisions', feel: 'Proving to myself that I can',
  means: 'Your yeses have a pulse. You are tired of the careful version of yourself and want evidence that you can do the scary thing and be fine afterwards.',
  weekly: ['do one thing that makes my stomach flip a little', 'say one true thing I would normally swallow', 'ask for one thing I might not get', 'be a beginner in front of other people'],
  monthly: 'One bigger dare, told to a friend beforehand', effort: 'Act within a day of having the idea. Fear grows with waiting.', off: 'You do not have to prove anything this year.' },
W: { name: 'Curiosity', color: '#c3b5ff', noun: 'A curious mind', tail: 'who keeps asking questions',
  because: 'I am happiest when I am learning', feel: 'Understanding something new',
  means: 'You want the lights to keep coming on. Subjects may change monthly and that is fine: following a question for its own sake is what you are really choosing.',
  weekly: ['follow one question all the way down', 'read for three half hours', 'ask someone about work I know nothing about', 'visit one place that can teach me something'],
  monthly: 'One museum, talk or lecture', effort: 'Keep a list of questions, and give one of them a whole month.', off: 'You may be ready to use what you already know.' },
O: { name: 'Order', color: '#d5e36b', noun: 'A clear head', tail: 'who wants solid ground',
  because: 'a clear space gives me a clear mind', feel: 'Having things under control',
  means: 'The drawers and budgets are not really the goal. You want the background hum of unfinished business to stop, so your attention is free for better things.',
  weekly: ['spend one hour closing loose ends', 'plan the week on Sunday and pick three things that matter', 'clear one drawer, shelf or folder', 'handle one thing I have been avoiding'],
  monthly: 'One admin morning, then something nice', effort: 'Set up systems that run without willpower: automatic, repeated, boring.', off: 'A little mess will not hurt you this year.' },
J: { name: 'Joy', color: '#ffe9a8', noun: 'A playful heart', tail: 'who refuses to skip the fun',
  because: 'fun is a good enough reason', feel: 'Pure fun, no reason needed',
  means: 'You have been useful for long enough. These yeses have no purpose except delight, and that is the message: you want to play more and justify it less.',
  weekly: ['do one thing purely because it is fun', 'laugh with someone on purpose: a game, a show, a silly plan', 'turn one chore into a party', 'revisit something I loved at ten years old'],
  monthly: 'One night out, or in, that is entirely for fun', effort: 'Schedule play like a meeting, and keep it when work pushes back.', off: 'You are in the mood for something more serious.' }
};

export const DECK = {
A: `w Visit a country I have never been to
c Take a road trip with no fixed route
b Travel somewhere completely alone
j Sleep under the stars
w See the northern lights
v Hike a trail that takes more than one day
b Go scuba diving
j Say yes to a last-minute trip
w Explore a national park
f Work from another country for a month
c Take a trip with my best friend
w Eat street food in a city I cannot pronounce yet
v Climb a mountain
b Try whitewater rafting
w Take an overnight train
j Ride in a hot air balloon
p Stay in a cabin with no signal
w Visit all the towns within an hour of home
c Take my family somewhere none of us have been
v Cycle across a region or a state
b Learn to surf
w See a desert at sunrise
j Spend New Year's Eve in another time zone
v Kayak down a river
w Visit an island you can only reach by boat
f Buy a one-way ticket
j Pick a destination by spinning a globe
w Follow a food trail through a new region
b Go paragliding
c Visit a friend who moved far away
w See a total eclipse one day, and plan for it now
p Wake up beside an ocean
v Go snowshoeing or skiing somewhere remote
w Explore a cave
j Go to a festival in another city
f Try living in a van for a week
w Walk through a rainforest
b Camp in the wild
c Join a group trip with strangers
w Spend a full month in one foreign city
j Do a tiny adventure every single weekend
v Swim in five different lakes or seas`,
C: `j Host a monthly dinner for friends
p Have a weekly date night
w Learn my family's stories and record them
b Tell someone I love them first
j Start a game night
s Call my parents or grandparents every week
b Repair a friendship that drifted
p Put phones away at dinner
o Remember everyone's birthday
s Be the friend who always shows up
j Plan a reunion
b Go on more first dates
c Make one truly close new friend
k Write letters by hand
v Find a regular walking partner
a Take a yearly trip with the same people
w Ask better questions and listen longer
b Have the conversation I keep avoiding
s Be more present with my kids or the kids in my life
j Throw a party for no reason
p Spend a whole day with one person I love
m Become a better listener
k Make a family cookbook
b Let people see when I am struggling
s Get to know my neighbors by name
j Bring back a family tradition
o Keep a real calendar for the people I love
w Join a book club
b Ask someone to be my mentor
v Join a team instead of working out alone
f Move closer to the people I love
p Go to bed at the same time as my partner
s Check in on one friend every Sunday
k Make a photo album of the year
j Sing, dance or cook together at home
b Say sorry to someone who deserves it
c Say yes when people invite me
w Trace my family tree
a Visit the place my family comes from
s Get a pet and give it a good life
b Get married, or renew a promise
m Learn my partner's love language, and use it`,
V: `m Run a 5K
b Swim in cold water
p Get eight hours of sleep most nights
m Do my first pull-up
o Cook at home on weeknights
j Take a dance class
c Play a team sport again
p Stretch every morning
a Walk a long-distance trail
m Finish a half marathon
o Finally book that overdue checkup
p Drink less alcohol
b Try a martial art
j Ride my bike everywhere for a month
m Lift something heavier than I ever have
o Walk every day after dinner
p Go to bed before midnight
a Take my workouts outside
c Find a workout buddy
j Learn to roller skate
b Finish a triathlon
o Drink more water
m Hold a handstand
p Practice yoga every week
w Learn what foods make me feel good
j Play tennis or pickleball all summer
b Quit smoking or vaping
c Join a running club
o Stand up and move every hour
p Get sunlight before screens
k Grow some of my own food
a Learn to rock climb
m Swim a full mile
f Have energy left after work
o Take care of my teeth properly
j Jump on a trampoline like a kid
p Fix my back or that old ache
b Do a charity race
c Cook healthy meals with someone
s Donate blood
w Try ten vegetables I have never cooked
m Walk 10,000 steps a day for a month`,
M: `w Become conversational in a new language
k Learn an instrument
f Earn a promotion
b Give a talk in front of a crowd
o Practice one skill every day for a year
w Finish a degree or certificate
k Master ten signature dishes
j Get seriously good at chess
f Become known for one thing at work
v Train for something with a finish line
k Learn to draw what I actually see
c Learn sign language
w Learn to code
b Enter a competition
o Learn to touch-type properly
k Take photos worth framing
f Learn to negotiate
s Teach someone something I know well
w Read one hard book slowly and understand it
b Ask for honest feedback every month
j Learn a magic trick that fools people
k Bake a perfect loaf of bread
o Finish what I start
w Get better at math
v Perfect my swimming stroke
f Build a portfolio I am proud of
k Learn woodworking
c Find a coach
j Solve a cube puzzle in under a minute
b Audition for something
w Learn to read music
k Write clearer and shorter
o Do deep work every morning
f Learn a skill that pays
s Mentor someone younger than me
k Learn to sew my own clothes
w Learn to play poker well
v Learn to dive from a board
b Apply for the role that feels too big
o Keep a log of what I learn
j Beat my own high score at something silly
c Practice a duet with someone`,
K: `m Write a book
b Share my art publicly
j Paint something large and messy
w Start a journal and actually keep it
f Start a side project
c Make a short film with friends
m Finish a song
o Redesign one room at home
j Take a pottery class
p Draw for ten minutes a day
b Perform at an open mic
f Sell something I made
s Make every gift by hand
w Invent a recipe
a Keep a sketchbook of places I visit
j Make a costume from scratch
c Start a band, however bad
m Write a poem every week
b Start a podcast
p Knit or crochet a blanket
k Take one photo every day
o Turn an old thing into a useful one
f Launch a website of my own
j Build a huge couch fort, properly
w Learn printmaking
c Paint a mural with other people
m Write and finish a short story
b Publish something under my own name
p Plant a garden designed by me
j Make a comic about my own life
f Turn a hobby into a small business
k Finish the project in my closet
s Make a gift for a stranger
w Learn to make perfume, candles or soap
a Write postcards to myself from everywhere
o Set up a real workspace for making things
c Trade drawings with a kid
j Decorate the whole house for one holiday
m Design and build a piece of furniture
b Show someone my unfinished work
p Arrange flowers every week
w Make a tiny game`,
F: `o Pay off a debt
o Save three months of expenses
b Quit a job that drains me
m Start my own business
p Work four days a week
o Learn where my money actually goes
w Learn how investing works
b Ask for a raise
p Stop checking email after work
a Take a three-month break one day, and start saving for it
m Earn money from something I own
b Say no without explaining myself
o Cancel every subscription I do not use
p Own less stuff
a Work remotely from anywhere
b Set a boundary with someone difficult
o Buy a home, or start the fund for one
k Make my living from creative work
p Delete the app that eats my time
m Double my income over time
c Spend more weekdays with my family
b Change careers
o Build a real emergency fund
j Take every vacation day I am owed
p Leave work on time
b Stop asking for permission
w Learn to fix things myself
o Go a month without buying anything unnecessary
a Get my driver's, boating or motorcycle license
m Become self-employed
p Keep one day a week that belongs to me
b Leave a situation that is not good for me
o Write a will and sort the serious paperwork
s Earn enough to be generous
w Learn how to buy or negotiate a house
j Spend money on experiences, not things
b Stop living by other people's expectations
c Teach my kids or family about money
m Build a second stream of income
p Live somewhere cheaper and slower
o Know my retirement number`,
P: `v Meditate most mornings
o Declutter my bedroom
f Take one day a week offline
c Forgive someone, quietly
j Take long baths with no phone
w Read before bed instead of scrolling
a Go on a silent retreat
o Stop multitasking
v Walk without headphones
b Start therapy, or go back
k Keep a gratitude list
f Do less, on purpose
c Eat breakfast slowly with someone
w Learn to breathe properly when I am stressed
a Watch more sunrises
o Get to places ten minutes early
b Forgive myself for something old
j Spend a Sunday in pajamas
v Take a real lunch break every day
k Write three pages every morning
f Turn off most notifications
s Be more patient
w Spend time with my faith or my questions
o Make my home feel like a retreat
b Let go of a grudge
p Sit by water once a week
j Take naps without guilt
v Spend an hour a day outside
c Spend quiet time with someone, saying little
f Stop comparing my life with others
w Learn the names of the birds near me
k Do a jigsaw puzzle over a whole winter
o Have a calm evening routine
b Stop apologizing for resting
a Go somewhere truly dark and look at the stars
s Speak more gently, to others and to myself
j Watch the rain with a hot drink
v Sleep without my phone in the room
f Leave gaps between the things in my calendar
c Hug people for longer
w Read poetry
p Have one hour of silence a day`,
S: `c Volunteer every month
m Mentor a student
f Give a fixed share of my income away
v Raise money by running, walking or riding
c Cook for someone who is having a hard time
o Cut my household waste in half
b Stand up for someone when it is awkward
k Make things for people who need them
j Do an anonymous kind act every week
c Visit an older person who is lonely
w Learn first aid and CPR
o Organize a neighborhood cleanup
b Run for a local position
a Volunteer in another country
m Coach a kids' team
c Foster an animal
k Teach a free class
p Listen without trying to fix it
f Support small local businesses
w Learn about an issue before I argue about it
s Leave every place better than I found it
b Start a fundraiser for something I care about
j Hide small gifts for strangers to find
c Welcome someone new to town
o Plant trees
m Use my work skills for a charity
v Give up my seat, carry the bag, help out
k Start a community garden
b Speak at a public meeting
c Be a great aunt, uncle or godparent
f Give more than people expect
w Learn how to support a friend in grief
p Write a thank-you note every week
j Leave huge tips when I can
o Donate everything I do not use
b Start a group that does not exist yet
c Help a family member reach their goal
m Become the person people call for advice
s Do one thing for the planet every day
a Help rebuild or restore a wild place
k Record an audiobook or read aloud for others`,
B: `j Sing karaoke in front of strangers
a Go skydiving
c Ask someone out
m Try stand-up comedy once
f Tell my boss what I really want
k Show my work to people I admire
v Learn to swim, or face deep water
a Eat alone in a nice restaurant
c Be honest about how I feel, sooner
j Dye my hair, or change my look completely
m Do something I failed at before, again
f Bet on myself
a Get a tattoo I have thought about for years
c Introduce myself to strangers
s Say the unpopular thing when it matters
m Do one thing that scares me every week
j Dance first at the party
a Ride a roller coaster I am scared of
f Start before I feel ready
v Try a sport where I will be the worst one there
k Post something without checking the reaction
c Tell someone how much they changed my life
w Ask the question everyone else is thinking
p Face a fear with someone who can help me
a Move to a new city
m Get rejected ten times on purpose
f Give up on something that is not working
b Stop hiding a part of who I am
c Set up a meeting with someone I admire
j Wear the outfit I keep saving
a Zip-line, bungee or cliff jump
k Read my writing out loud to people
m Lead something for the first time
v Enter a race without knowing if I can finish
f Say no to something good to make room for something great
s Report, fix or call out something unfair
w Change my mind in public
j Talk to the person next to me on a trip
b Stop caring what my teenage self was afraid of
c Ask for help before I need it
a Hold a snake, a spider or whatever I dread`,
W: `p Read 24 books
a Visit every museum in my city
m Take an online course and finish it
c Interview an elder about their life
j Watch 50 classic films
k Learn how things I love are made
o Learn how my own home works
a Learn the history of the place I live
m Learn the basics of astronomy
f Understand the economy better
v Learn how my body works
c Have lunch with someone who disagrees with me
j Go to a trivia night
p Learn to identify trees and plants
k Take an art history class
a Try the food of 20 different countries
m Learn an alphabet I cannot read yet
w Learn one new thing every day
o Read the news less, and books more
b Study something I was told I was bad at
s Learn about a culture other than mine from its people
f Learn one new tool that saves me hours
j Take apart something old and see how it works
c Join a class with people of all ages
p Study philosophy
k Learn what makes great music great
a Take a guided tour of my own city
m Read the great novels I skipped at school
v Try the way another culture eats for a month
w Keep a notebook of questions
j Fall down a rabbit hole every Friday
b Go back to school
o Organize everything I have learned into notes
c Ask my kids or a teenager to teach me something
p Buy a telescope or go to an observatory
s Learn about the wildlife near me and protect it
a Go on a fossil, shell or mushroom hunt
m Memorize the world map
k Visit artists' studios
f Learn the law that affects my daily life
w Attend a lecture on something random
j Learn the rules of a sport I never understood`,
O: `f Make a budget and stick to it
p Clear out the garage or storage room
v Plan meals for the week
m Wake up at the same time every day
c Print and label the family photos
p Get my inbox to zero
f File my taxes early
m Track my habits
k Redecorate with a plan
p Make my bed every morning
f Put my savings on autopilot
o Finish everything on the fix-it list
v Create a morning routine
s Give away half my wardrobe
c Share the housework fairly
m Plan my week every Sunday
p Have a place for everything
f Sort out my insurance and paperwork
w Back up all my files
j Make a playlist for every chore
v Set a bedtime and keep it
c Make a shared family calendar
m Set three goals a day, and no more
b Open the mail I have been ignoring
p Keep the kitchen counter clear
f Keep track of every purchase for a month
k Organize my digital photos
m Stop procrastinating on small tasks
a Keep a packed bag ready for trips
o Write down my five-year plan
s Return everything I borrowed
v Keep every health appointment
p Finish work with a clean desk
b Deal with the one thing I dread most
w Read the manual for things I own
f Unsubscribe from everything
c Have a weekly check-in at home
m Use one planner for the whole year
k Give my wardrobe a clear style
j Buy myself storage boxes I genuinely love
p Follow a one-in, one-out rule`,
J: `c Go to more concerts
b Dance in public
k Take up a hobby I will never earn from
a Go to a theme park as an adult
c Have a water fight
v Learn to hula hoop
p Watch a whole series with no guilt
k Celebrate my half birthday
c Have a picnic every sunny month
b Do karaoke with my whole heart
a Go to a costume party
o Buy the good snacks
v Play in the snow
c Laugh until I cry more often
w See live theater
k Bake something ridiculous
a Take a day off and tell nobody why
p Read trashy novels in the sun
c Start a silly group chat tradition
v Fly a kite
b Wear brighter colors
w Go to a comedy show
k Finish a giant building-brick set
a Stay in a treehouse
c Play board games until midnight
j Say yes to dessert
p Spend a day doing whatever I feel like
v Go sledding
k Make a birthday cake for a friend
f Buy one thing just because it delights me
c Go to every wedding and stay until the end
a Spend a day at the beach every month of summer
w Go to a film festival
j Get a season ticket to something I love
b Jump in a pool fully dressed
k Build a snowman, a sandcastle or both
c Do a themed dinner every month
v Join a silly sports league
p Listen to a whole album doing nothing else
a Go to a carnival or a street parade
s Surprise someone with a perfect day
f Take my birthday off, every year`
};

export const CARDS = Object.entries(DECK).flatMap(([p, t]) =>
  t.split('\n').map(l => ({ p, s: l[0].toUpperCase(), t: l.slice(2) })));
