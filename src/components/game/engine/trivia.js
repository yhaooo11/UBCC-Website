// Climbing trivia asked when the rope catches a fall.
//
// Two kinds of question:
//   multiple choice: { q, answer, wrong: [...] }  (options are shuffled when shown)
//   typed answer:    { q, answer, accept: [...] } (answer is what we show as correct;
//                    accept lists every spelling we'll take, matched loosely)

export const TRIVIA = [
  // ---- typed answers ----
  { q: 'What do climbers call the hardest section of a route?', answer: 'Crux', accept: ['crux'] },
  { q: 'What do climbers call a big, easy-to-hold hold? (3 letters)', answer: 'Jug', accept: ['jug', 'jugs'] },
  { q: 'What word means successfully completing a climb? (4 letters)', answer: 'Send', accept: ['send', 'sent', 'sending'] },
  { q: 'What do you shout to warn people of something falling from above?', answer: 'Rock!', accept: ['rock', 'rocks'] },
  { q: 'What piece of gear connects your rope to a bolt?', answer: 'Quickdraw', accept: ['quickdraw', 'quick draw', 'quickdraws', 'draw'] },
  { q: 'Who made the first free ascent of The Nose on El Capitan, in 1993? (surname is fine)', answer: 'Lynn Hill', accept: ['hill', 'lynn hill'] },
  { q: 'Who free soloed Freerider on El Capitan in 2017? (surname is fine)', answer: 'Alex Honnold', accept: ['honnold', 'alex honnold'] },
  { q: 'Which Slovenian climber won the first Olympic gold in women’s sport climbing? (surname is fine)', answer: 'Janja Garnbret', accept: ['garnbret', 'janja garnbret'] },
  { q: 'Which famous granite monolith in Yosemite is home to The Nose?', answer: 'El Capitan', accept: ['el capitan', 'el cap', 'capitan'] },
  { q: 'In which US national park would you find El Capitan and Half Dome?', answer: 'Yosemite', accept: ['yosemite', 'yosemite national park'] },
  { q: 'The famous bouldering forest Fontainebleau is in which country?', answer: 'France', accept: ['france'] },
  { q: 'What is the highest mountain in the world?', answer: 'Mount Everest', accept: ['everest', 'chomolungma', 'sagarmatha'] },
  { q: 'Which mountain, the second highest in the world, is nicknamed “the Savage Mountain”?', answer: 'K2', accept: ['k2', 'k 2'] },

  // ---- multiple choice ----
  { q: 'What is a quickdraw used for?', answer: 'Clipping the rope to a bolt', wrong: ['Tightening climbing shoes', 'Holding chalk', 'Measuring a route'] },
  { q: 'Who climbed the Dawn Wall with Tommy Caldwell in 2015?', answer: 'Kevin Jorgeson', wrong: ['Alex Honnold', 'Adam Ondra', 'Jimmy Chin'] },
  { q: 'At which Olympic Games did sport climbing make its debut?', answer: 'Tokyo 2020', wrong: ['London 2012', 'Rio 2016', 'Beijing 2008'] },
  { q: 'Which three disciplines made up the Olympic climbing event at Tokyo 2020?', answer: 'Speed, bouldering and lead', wrong: ['Trad, sport and ice', 'Bouldering, aid and free solo', 'Speed, ice and deep water solo'] },
  { q: 'What does it mean to climb a route “onsight”?', answer: 'First try, with no prior information about it', wrong: ['Climbing it at night', 'Climbing it without a rope', 'Climbing it in front of a crowd'] },
  { q: 'In climbing, what is “beta”?', answer: 'Information about how to climb a route', wrong: ['A type of carabiner', 'A beginner-level route', 'A rest ledge'] },
  { q: 'What does “flash” mean?', answer: 'Sending a route first try, after getting beta', wrong: ['Falling off the first move', 'Climbing very fast on speed walls', 'Using a camera flash at night'] },
  { q: 'What is a “redpoint”?', answer: 'Leading a route cleanly after practising it', wrong: ['A red-painted hold', 'The top anchor of a route', 'A climber’s first ever route'] },
  { q: 'What is a “crimp”?', answer: 'A small edge held with the fingertips', wrong: ['A big easy hold', 'A knot for tying in', 'A rope that’s been damaged'] },
  { q: 'What is a “sloper”?', answer: 'A rounded hold with no real edge', wrong: ['A steep downhill trail', 'A slack rope', 'A climber who moves slowly'] },
  { q: 'What is a “dyno”?', answer: 'A dynamic jump to reach a hold', wrong: ['A type of belay device', 'A very old climbing route', 'A slow, careful move'] },
  { q: 'What is “smearing”?', answer: 'Pressing your shoe flat on rock with no foothold', wrong: ['Spreading chalk on holds', 'Sliding down a rope', 'Cleaning holds with a brush'] },
  { q: 'What does it mean to “belay”?', answer: 'Manage the rope to protect a climber', wrong: ['Rest on a ledge', 'Climb without a rope', 'Pull the rope down after a climb'] },
  { q: 'What is “top rope” climbing?', answer: 'Climbing with the rope already anchored above you', wrong: ['Climbing only the top half of a route', 'Climbing on the roof of a gym', 'Racing to the top against a partner'] },
  { q: 'Which knot is most commonly used to tie into a harness?', answer: 'Figure-eight follow-through', wrong: ['Granny knot', 'Bowline on a bight', 'Slip knot'] },
  { q: 'What is climbing chalk mostly made of?', answer: 'Magnesium carbonate', wrong: ['Calcium carbonate', 'Talc', 'Baking soda'] },
  { q: 'What is a GriGri?', answer: 'A belay device with assisted braking', wrong: ['A type of chalk bag', 'A small crimp hold', 'A climbing shoe'] },
  { q: 'Which grading system uses grades like 5.10a?', answer: 'Yosemite Decimal System', wrong: ['French sport grades', 'UIAA scale', 'Font scale'] },
  { q: 'Who is the V-scale for bouldering grades named after?', answer: 'John “Vermin” Sherman', wrong: ['Lynn Hill', 'Wolfgang Güllich', 'Fred Nicole'] },
  { q: 'Who made the first confirmed ascent of Mount Everest, in 1953?', answer: 'Edmund Hillary and Tenzing Norgay', wrong: ['George Mallory and Andrew Irvine', 'Reinhold Messner and Peter Habeler', 'Junko Tabei and Ang Tsering'] },
  { q: 'Who was the first person to climb all fourteen 8,000-metre peaks?', answer: 'Reinhold Messner', wrong: ['Edmund Hillary', 'Nirmal Purja', 'Jerzy Kukuczka'] },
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

// Hands out questions in a random order without repeats until all are used.
export function createTriviaDeck() {
  let pile = [];
  return () => {
    if (pile.length === 0) {
      pile = [...TRIVIA];
      for (let i = pile.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pile[i], pile[j]] = [pile[j], pile[i]];
      }
    }
    return pile.pop();
  };
}
