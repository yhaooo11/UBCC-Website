// Climbing trivia asked when the rope catches a fall.
//
// Two kinds of question:
//   multiple choice: { q, answer, wrong: [...] }  (options are shuffled when shown)
//   typed answer:    { q, answer, accept: [...] } (answer is what we show as correct;
//                    accept lists every spelling we'll take, matched loosely)
//
// Every question has a level: 1 = easy, 2 = medium, 3 = hard. The longer you've
// been climbing, the harder the questions get (see levelFor).

export const TRIVIA = [
  // =================== level 1: easy ===================
  // ---- typed ----
  { level: 1, q: 'What do climbers call the hardest section of a route?', answer: 'Crux', accept: ['crux'] },
  { level: 1, q: 'What do climbers call a big, easy-to-hold hold? (3 letters)', answer: 'Jug', accept: ['jug', 'jugs'] },
  { level: 1, q: 'What word means successfully completing a climb? (4 letters)', answer: 'Send', accept: ['send', 'sent', 'sending'] },
  { level: 1, q: 'What do you shout to warn people of something falling from above?', answer: 'Rock!', accept: ['rock', 'rocks'] },
  { level: 1, q: 'What piece of gear connects your rope to a bolt?', answer: 'Quickdraw', accept: ['quickdraw', 'quick draw', 'quickdraws', 'draw'] },
  { level: 1, q: 'What white powder do climbers put on their hands to keep them dry?', answer: 'Chalk', accept: ['chalk', 'climbing chalk', 'magnesium carbonate'] },
  { level: 1, q: 'What do you wear around your waist and legs to tie into the rope?', answer: 'Harness', accept: ['harness', 'climbing harness'] },
  { level: 1, q: 'What do you wear on your head to protect it from falling rocks?', answer: 'Helmet', accept: ['helmet', 'climbing helmet', 'hard hat'] },
  { level: 1, q: 'What do you call the person holding the rope for a climber?', answer: 'Belayer', accept: ['belayer', 'belay', 'belay partner'] },
  { level: 1, q: 'What is the highest mountain in the world?', answer: 'Mount Everest', accept: ['everest', 'chomolungma', 'sagarmatha'] },
  // ---- multiple choice ----
  { level: 1, q: 'What is a quickdraw used for?', answer: 'Clipping the rope to a bolt', wrong: ['Tightening climbing shoes', 'Holding chalk', 'Measuring a route'] },
  { level: 1, q: 'In climbing, what is “beta”?', answer: 'Information about how to climb a route', wrong: ['A type of carabiner', 'A beginner-level route', 'A rest ledge'] },
  { level: 1, q: 'What does it mean to “belay”?', answer: 'Manage the rope to protect a climber', wrong: ['Rest on a ledge', 'Climb without a rope', 'Pull the rope down after a climb'] },
  { level: 1, q: 'What is “top rope” climbing?', answer: 'Climbing with the rope already anchored above you', wrong: ['Climbing only the top half of a route', 'Climbing on the roof of a gym', 'Racing to the top against a partner'] },
  { level: 1, q: 'What is a “crimp”?', answer: 'A small edge held with the fingertips', wrong: ['A big easy hold', 'A knot for tying in', 'A rope that’s been damaged'] },
  { level: 1, q: 'What is a “sloper”?', answer: 'A rounded hold with no real edge', wrong: ['A steep downhill trail', 'A slack rope', 'A climber who moves slowly'] },
  { level: 1, q: 'What is a “dyno”?', answer: 'A dynamic jump to reach a hold', wrong: ['A type of belay device', 'A very old climbing route', 'A slow, careful move'] },
  { level: 1, q: 'What is bouldering?', answer: 'Short climbs without a rope, above crash pads', wrong: ['Climbing with two ropes', 'Rolling boulders down a hill', 'Climbing only on ice'] },
  { level: 1, q: 'What is a crash pad?', answer: 'A foam mat placed under a boulder problem', wrong: ['A ledge to rest on', 'A padded helmet', 'A first-aid kit'] },
  { level: 1, q: 'What does a climber mean when they shout “Take!” to their belayer?', answer: 'Pull the rope tight so I can rest', wrong: ['Give me more rope', 'Take a photo', 'I’m letting go of the rope'] },
  { level: 1, q: 'What does a climber mean when they shout “Slack!”?', answer: 'Give me more rope', wrong: ['Pull the rope tight', 'I’m tired', 'Lower me down'] },
  { level: 1, q: 'What is a “pinch” hold?', answer: 'A hold you squeeze between thumb and fingers', wrong: ['A hold that hurts your skin', 'A tiny foothold', 'A hold you push down on'] },
  { level: 1, q: 'What is a “pocket”?', answer: 'A hole in the rock you put your fingers into', wrong: ['A pouch for chalk', 'A pocket on your harness', 'A flat ledge'] },
  { level: 1, q: 'What is an “overhang”?', answer: 'Rock steeper than vertical, leaning out over you', wrong: ['A ledge you can stand on', 'Rope hanging below the climber', 'A gentle slab'] },
  { level: 1, q: 'In bouldering, what is a “problem”?', answer: 'A short bouldering route', wrong: ['A loose hold', 'A climbing injury', 'A disagreement over grades'] },

  // =================== level 2: medium ===================
  // ---- typed ----
  { level: 2, q: 'Which famous granite monolith in Yosemite is home to The Nose?', answer: 'El Capitan', accept: ['el capitan', 'el cap', 'capitan'] },
  { level: 2, q: 'In which US national park would you find El Capitan and Half Dome?', answer: 'Yosemite', accept: ['yosemite', 'yosemite national park'] },
  { level: 2, q: 'The famous bouldering forest Fontainebleau is in which country?', answer: 'France', accept: ['france'] },
  { level: 2, q: 'Which mountain, the second highest in the world, is nicknamed “the Savage Mountain”?', answer: 'K2', accept: ['k2', 'k 2'] },
  { level: 2, q: 'Who free soloed Freerider on El Capitan in 2017? (surname is fine)', answer: 'Alex Honnold', accept: ['honnold', 'alex honnold'] },
  { level: 2, q: 'What is the highest mountain in North America?', answer: 'Denali', accept: ['denali', 'mckinley', 'mount mckinley'] },
  { level: 2, q: 'What is the highest mountain in Africa?', answer: 'Kilimanjaro', accept: ['kilimanjaro', 'mount kilimanjaro'] },
  { level: 2, q: 'What is the hanging tent that big-wall climbers sleep on called?', answer: 'Portaledge', accept: ['portaledge', 'porta ledge', 'portaledges'] },
  { level: 2, q: 'The film Free Solo won an Oscar in 2019 for best what?', answer: 'Documentary', accept: ['documentary', 'documentary feature', 'best documentary'] },
  // ---- multiple choice ----
  { level: 2, q: 'What does it mean to climb a route “onsight”?', answer: 'First try, with no prior information about it', wrong: ['Climbing it at night', 'Climbing it without a rope', 'Climbing it in front of a crowd'] },
  { level: 2, q: 'What does “flash” mean?', answer: 'Sending a route first try, after getting beta', wrong: ['Falling off the first move', 'Climbing very fast on speed walls', 'Using a camera flash at night'] },
  { level: 2, q: 'What is a “redpoint”?', answer: 'Leading a route cleanly after practising it', wrong: ['A red-painted hold', 'The top anchor of a route', 'A climber’s first ever route'] },
  { level: 2, q: 'What is “smearing”?', answer: 'Pressing your shoe flat on rock with no foothold', wrong: ['Spreading chalk on holds', 'Sliding down a rope', 'Cleaning holds with a brush'] },
  { level: 2, q: 'Which knot is most commonly used to tie into a harness?', answer: 'Figure-eight follow-through', wrong: ['Granny knot', 'Bowline on a bight', 'Slip knot'] },
  { level: 2, q: 'What is a GriGri?', answer: 'A belay device with assisted braking', wrong: ['A type of chalk bag', 'A small crimp hold', 'A climbing shoe'] },
  { level: 2, q: 'Which grading system uses grades like 5.10a?', answer: 'Yosemite Decimal System', wrong: ['French sport grades', 'UIAA scale', 'Font scale'] },
  { level: 2, q: 'A grade like V5 is used for which kind of climbing?', answer: 'Bouldering', wrong: ['Sport climbing', 'Ice climbing', 'Big-wall aid climbing'] },
  { level: 2, q: 'Grades like 6a, 7b+ and 8c belong to which grading system?', answer: 'French sport grades', wrong: ['Yosemite Decimal System', 'The V-scale', 'British E-grades'] },
  { level: 2, q: 'At which Olympic Games did sport climbing make its debut?', answer: 'Tokyo 2020', wrong: ['London 2012', 'Rio 2016', 'Beijing 2008'] },
  { level: 2, q: 'Which three disciplines made up the Olympic climbing event at Tokyo 2020?', answer: 'Speed, bouldering and lead', wrong: ['Trad, sport and ice', 'Bouldering, aid and free solo', 'Speed, ice and deep water solo'] },
  { level: 2, q: 'Who made the first confirmed ascent of Mount Everest, in 1953?', answer: 'Edmund Hillary and Tenzing Norgay', wrong: ['George Mallory and Andrew Irvine', 'Reinhold Messner and Peter Habeler', 'Junko Tabei and Ang Tsering'] },
  { level: 2, q: 'What is a “heel hook”?', answer: 'Hooking your heel on a hold to pull with your leg', wrong: ['A hook for hanging your shoes', 'Kicking off the wall to jump', 'A knot tied around your ankle'] },
  { level: 2, q: 'What is “trad” climbing?', answer: 'Placing your own removable protection as you climb', wrong: ['Climbing only old classic routes', 'Climbing with no protection at all', 'Climbing in a gym'] },
  { level: 2, q: 'What is a cam (spring-loaded camming device) used for?', answer: 'Protection placed in cracks', wrong: ['Filming your climb', 'Tightening the rope', 'Ascending a fixed rope'] },
  { level: 2, q: 'What is “sport climbing”?', answer: 'Lead climbing on routes with fixed bolts', wrong: ['Climbing as fast as possible', 'Climbing only in competitions', 'Bouldering outdoors'] },
  { level: 2, q: 'What is a “mantle”?', answer: 'Pushing down on a hold to press yourself up onto it', wrong: ['A rope bag', 'A layer of rock', 'A hanging rest'] },
  { level: 2, q: 'What is rappelling (abseiling)?', answer: 'Descending a rope in a controlled way', wrong: ['Climbing up a rope with ascenders', 'Swinging sideways on a rope', 'Throwing the rope down a cliff'] },
  { level: 2, q: 'What is a “dihedral”?', answer: 'An inside corner where two rock faces meet', wrong: ['A two-rope belay', 'A double-sided hold', 'A ridge between two summits'] },
  { level: 2, q: 'What is deep water soloing?', answer: 'Climbing without a rope above deep water', wrong: ['Diving off cliffs', 'Climbing sea caves at low tide', 'Climbing frozen waterfalls'] },
  { level: 2, q: 'What does “aid climbing” mean?', answer: 'Pulling on or standing in gear to make progress', wrong: ['Climbing with a first-aid kit', 'Being helped up by your belayer', 'Climbing with a guide'] },
  { level: 2, q: 'The Eiger is in which country?', answer: 'Switzerland', wrong: ['France', 'Austria', 'Italy'] },

  // =================== level 3: hard ===================
  // ---- typed ----
  { level: 3, q: 'Who made the first free ascent of The Nose on El Capitan, in 1993? (surname is fine)', answer: 'Lynn Hill', accept: ['hill', 'lynn hill'] },
  { level: 3, q: 'Which Slovenian climber won the first Olympic gold in women’s sport climbing? (surname is fine)', answer: 'Janja Garnbret', accept: ['garnbret', 'janja garnbret'] },
  { level: 3, q: 'Which Czech climber made the first ascent of Silence, the first route graded 9c? (surname is fine)', answer: 'Adam Ondra', accept: ['ondra', 'adam ondra'] },
  { level: 3, q: 'Who was the first woman to summit Everest, in 1975? (surname is fine)', answer: 'Junko Tabei', accept: ['tabei', 'junko tabei'] },
  { level: 3, q: 'Which British climber vanished high on Everest in 1924 with Andrew Irvine? (surname is fine)', answer: 'George Mallory', accept: ['mallory', 'george mallory'] },
  { level: 3, q: 'Which country’s expedition made the first ascent of an 8,000 m peak, Annapurna, in 1950?', answer: 'France', accept: ['france', 'french'] },
  { level: 3, q: 'Which Texas bouldering area gives the V-scale its other name?', answer: 'Hueco Tanks', accept: ['hueco', 'hueco tanks'] },
  { level: 3, q: 'What finger-training tool did Wolfgang Güllich invent?', answer: 'Campus board', accept: ['campus board', 'campusboard', 'campus'] },
  { level: 3, q: 'The Eiger’s north face is nicknamed the “Mordwand”. What does that mean in English?', answer: 'Murder wall', accept: ['murder wall', 'murderwall', 'death wall', 'wall of death'] },
  // ---- multiple choice ----
  { level: 3, q: 'Who climbed the Dawn Wall with Tommy Caldwell in 2015?', answer: 'Kevin Jorgeson', wrong: ['Alex Honnold', 'Adam Ondra', 'Jimmy Chin'] },
  { level: 3, q: 'Who is the V-scale for bouldering grades named after?', answer: 'John “Vermin” Sherman', wrong: ['Lynn Hill', 'Wolfgang Güllich', 'Fred Nicole'] },
  { level: 3, q: 'Who was the first person to climb all fourteen 8,000-metre peaks?', answer: 'Reinhold Messner', wrong: ['Edmund Hillary', 'Nirmal Purja', 'Jerzy Kukuczka'] },
  { level: 3, q: 'What is climbing chalk mostly made of?', answer: 'Magnesium carbonate', wrong: ['Calcium carbonate', 'Talc', 'Baking soda'] },
  { level: 3, q: 'Who made the first ascent of Everest without supplemental oxygen, in 1978?', answer: 'Reinhold Messner and Peter Habeler', wrong: ['Edmund Hillary and Tenzing Norgay', 'Jerzy Kukuczka and Wanda Rutkiewicz', 'George Mallory and Andrew Irvine'] },
  { level: 3, q: 'Who became the first woman to climb a 9a+ (5.15a), La Rambla, in 2017?', answer: 'Margo Hayes', wrong: ['Janja Garnbret', 'Ashima Shiraishi', 'Angela Eiter'] },
  { level: 3, q: 'Who, at age 14, became the first woman to boulder V15, in 2016?', answer: 'Ashima Shiraishi', wrong: ['Margo Hayes', 'Shauna Coxsey', 'Brooke Raboutou'] },
  { level: 3, q: 'Who won the men’s Olympic sport climbing gold at Tokyo 2020?', answer: 'Alberto Ginés López', wrong: ['Adam Ondra', 'Tomoa Narasaki', 'Jakob Schubert'] },
  { level: 3, q: 'Paris 2024 men’s speed climbing champion Veddriq Leonardo represents which country?', answer: 'Indonesia', wrong: ['Malaysia', 'China', 'Philippines'] },
  { level: 3, q: 'In which country is Silence, the world’s first 9c route?', answer: 'Norway', wrong: ['Spain', 'Switzerland', 'Czech Republic'] },
  { level: 3, q: 'Wolfgang Güllich’s Action Directe (1991) was one of the first routes of which grade?', answer: '9a (5.14d)', wrong: ['8a (5.13b)', '9c (5.15d)', '7c (5.12d)'] },
  { level: 3, q: 'What did Lynn Hill famously say after freeing The Nose?', answer: '“It goes, boys!”', wrong: ['“Because it’s there”', '“The best climber is the one having the most fun”', '“Climb on!”'] },
  { level: 3, q: 'In British trad grades like E5, what does the “E” stand for?', answer: 'Extremely Severe', wrong: ['Easy', 'Expert', 'Exposed'] },
  { level: 3, q: 'Roughly how tall is El Capitan’s main face?', answer: 'About 900 m (3,000 ft)', wrong: ['About 300 m (1,000 ft)', 'About 2,000 m (6,500 ft)', 'About 150 m (500 ft)'] },
  { level: 3, q: 'How tall is a standard competition speed climbing wall?', answer: '15 metres', wrong: ['10 metres', '20 metres', '30 metres'] },
  { level: 3, q: 'What is a “bergschrund”?', answer: 'The crevasse where a glacier pulls away from the mountain above', wrong: ['A German climbing knot', 'A rock spire on a ridge', 'A mountain hut'] },
  { level: 3, q: 'What is a “gaston”?', answer: 'A hold you push outward on, elbow out', wrong: ['A hold you pull straight down on', 'A foot jam in a crack', 'A belay technique'] },
];

// lower-case, strip accents and punctuation, collapse spaces, drop filler words
export function normalizeAnswer(text) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, ' ')
    .replace(/\b(the|a|an|mount|mt)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// a typed answer is right if it matches an accepted answer, or contains one as
// whole words (so "lynn hill" and "it's hill" both count for "hill")
export function isTypedAnswerCorrect(question, typed) {
  const guess = normalizeAnswer(typed);
  if (!guess) return false;
  return question.accept.some((a) => {
    const want = normalizeAnswer(a);
    return guess === want || ` ${guess} `.includes(` ${want} `);
  });
}

// Which difficulty to ask after this many seconds of climbing. It ramps up
// gradually: a few easier questions still slip in after each step up.
const MEDIUM_AFTER = 40; // seconds
const HARD_AFTER = 90;
export function levelFor(seconds) {
  if (seconds < MEDIUM_AFTER) return 1;
  if (seconds < HARD_AFTER) return Math.random() < 0.2 ? 1 : 2;
  return Math.random() < 0.25 ? 2 : 3;
}

const shuffled = (list) => {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

// Hands out questions of the asked-for level in a random order, without
// repeats until every question of that level has been used.
export function createTriviaDeck() {
  const piles = {};
  return (level = 1) => {
    if (!piles[level]?.length) piles[level] = shuffled(TRIVIA.filter((t) => t.level === level));
    return piles[level].pop();
  };
}
