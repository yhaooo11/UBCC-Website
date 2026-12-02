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

  // (more easy ones)
  // ---- typed ----
  { level: 1, q: 'Which famous granite monolith in Yosemite is home to The Nose?', answer: 'El Capitan', accept: ['el capitan', 'el cap', 'capitan'] },
  { level: 1, q: 'In which US national park would you find El Capitan and Half Dome?', answer: 'Yosemite', accept: ['yosemite', 'yosemite national park'] },
  { level: 1, q: 'The famous bouldering forest Fontainebleau is in which country?', answer: 'France', accept: ['france'] },
  { level: 1, q: 'Which mountain, the second highest in the world, is nicknamed “the Savage Mountain”?', answer: 'K2', accept: ['k2', 'k 2'] },
  { level: 1, q: 'Who free soloed Freerider on El Capitan in 2017? (surname is fine)', answer: 'Alex Honnold', accept: ['honnold', 'alex honnold'] },
  { level: 1, q: 'What is the highest mountain in North America?', answer: 'Denali', accept: ['denali', 'mckinley', 'mount mckinley'] },
  { level: 1, q: 'What is the highest mountain in Africa?', answer: 'Kilimanjaro', accept: ['kilimanjaro', 'mount kilimanjaro'] },
  { level: 1, q: 'What is the hanging tent that big-wall climbers sleep on called?', answer: 'Portaledge', accept: ['portaledge', 'porta ledge', 'portaledges'] },
  { level: 1, q: 'The film Free Solo won an Oscar in 2019 for best what?', answer: 'Documentary', accept: ['documentary', 'documentary feature', 'best documentary'] },
  // ---- multiple choice ----
  { level: 1, q: 'What does it mean to climb a route “onsight”?', answer: 'First try, with no prior information about it', wrong: ['Climbing it at night', 'Climbing it without a rope', 'Climbing it in front of a crowd'] },
  { level: 1, q: 'What does “flash” mean?', answer: 'Sending a route first try, after getting beta', wrong: ['Falling off the first move', 'Climbing very fast on speed walls', 'Using a camera flash at night'] },
  { level: 1, q: 'What is a “redpoint”?', answer: 'Leading a route cleanly after practising it', wrong: ['A red-painted hold', 'The top anchor of a route', 'A climber’s first ever route'] },
  { level: 1, q: 'What is “smearing”?', answer: 'Pressing your shoe flat on rock with no foothold', wrong: ['Spreading chalk on holds', 'Sliding down a rope', 'Cleaning holds with a brush'] },
  { level: 1, q: 'Which knot is most commonly used to tie into a harness?', answer: 'Figure-eight follow-through', wrong: ['Granny knot', 'Bowline on a bight', 'Slip knot'] },
  { level: 1, q: 'What is a GriGri?', answer: 'A belay device with assisted braking', wrong: ['A type of chalk bag', 'A small crimp hold', 'A climbing shoe'] },
  { level: 1, q: 'Which grading system uses grades like 5.10a?', answer: 'Yosemite Decimal System', wrong: ['French sport grades', 'UIAA scale', 'Font scale'] },
  { level: 1, q: 'A grade like V5 is used for which kind of climbing?', answer: 'Bouldering', wrong: ['Sport climbing', 'Ice climbing', 'Big-wall aid climbing'] },
  { level: 1, q: 'Grades like 6a, 7b+ and 8c belong to which grading system?', answer: 'French sport grades', wrong: ['Yosemite Decimal System', 'The V-scale', 'British E-grades'] },
  { level: 1, q: 'At which Olympic Games did sport climbing make its debut?', answer: 'Tokyo 2020', wrong: ['London 2012', 'Rio 2016', 'Beijing 2008'] },
  { level: 1, q: 'Which three disciplines made up the Olympic climbing event at Tokyo 2020?', answer: 'Speed, bouldering and lead', wrong: ['Trad, sport and ice', 'Bouldering, aid and free solo', 'Speed, ice and deep water solo'] },
  { level: 1, q: 'Who made the first confirmed ascent of Mount Everest, in 1953?', answer: 'Edmund Hillary and Tenzing Norgay', wrong: ['George Mallory and Andrew Irvine', 'Reinhold Messner and Peter Habeler', 'Junko Tabei and Ang Tsering'] },
  { level: 1, q: 'What is a “heel hook”?', answer: 'Hooking your heel on a hold to pull with your leg', wrong: ['A hook for hanging your shoes', 'Kicking off the wall to jump', 'A knot tied around your ankle'] },
  { level: 1, q: 'What is “trad” climbing?', answer: 'Placing your own removable protection as you climb', wrong: ['Climbing only old classic routes', 'Climbing with no protection at all', 'Climbing in a gym'] },
  { level: 1, q: 'What is a cam (spring-loaded camming device) used for?', answer: 'Protection placed in cracks', wrong: ['Filming your climb', 'Tightening the rope', 'Ascending a fixed rope'] },
  { level: 1, q: 'What is “sport climbing”?', answer: 'Lead climbing on routes with fixed bolts', wrong: ['Climbing as fast as possible', 'Climbing only in competitions', 'Bouldering outdoors'] },
  { level: 1, q: 'What is a “mantle”?', answer: 'Pushing down on a hold to press yourself up onto it', wrong: ['A rope bag', 'A layer of rock', 'A hanging rest'] },
  { level: 1, q: 'What is rappelling (abseiling)?', answer: 'Descending a rope in a controlled way', wrong: ['Climbing up a rope with ascenders', 'Swinging sideways on a rope', 'Throwing the rope down a cliff'] },
  { level: 1, q: 'What is a “dihedral”?', answer: 'An inside corner where two rock faces meet', wrong: ['A two-rope belay', 'A double-sided hold', 'A ridge between two summits'] },
  { level: 1, q: 'What is deep water soloing?', answer: 'Climbing without a rope above deep water', wrong: ['Diving off cliffs', 'Climbing sea caves at low tide', 'Climbing frozen waterfalls'] },
  { level: 1, q: 'What does “aid climbing” mean?', answer: 'Pulling on or standing in gear to make progress', wrong: ['Climbing with a first-aid kit', 'Being helped up by your belayer', 'Climbing with a guide'] },
  { level: 1, q: 'The Eiger is in which country?', answer: 'Switzerland', wrong: ['France', 'Austria', 'Italy'] },

  // =================== level 2: medium ===================
  // ---- typed ----
  { level: 1, q: 'Who made the first free ascent of The Nose on El Capitan, in 1993? (surname is fine)', answer: 'Lynn Hill', accept: ['hill', 'lynn hill'] },
  { level: 1, q: 'Which Slovenian climber won the first Olympic gold in women’s sport climbing? (surname is fine)', answer: 'Janja Garnbret', accept: ['garnbret', 'janja garnbret'] },
  { level: 2, q: 'Which Czech climber made the first ascent of Silence, the first route graded 9c? (surname is fine)', answer: 'Adam Ondra', accept: ['ondra', 'adam ondra'] },
  { level: 2, q: 'Who was the first woman to summit Everest, in 1975? (surname is fine)', answer: 'Junko Tabei', accept: ['tabei', 'junko tabei'] },
  { level: 2, q: 'Which British climber vanished high on Everest in 1924 with Andrew Irvine? (surname is fine)', answer: 'George Mallory', accept: ['mallory', 'george mallory'] },
  { level: 2, q: 'Which country’s expedition made the first ascent of an 8,000 m peak, Annapurna, in 1950?', answer: 'France', accept: ['france', 'french'] },
  { level: 2, q: 'Which Texas bouldering area gives the V-scale its other name?', answer: 'Hueco Tanks', accept: ['hueco', 'hueco tanks'] },
  { level: 2, q: 'What finger-training tool did Wolfgang Güllich invent?', answer: 'Campus board', accept: ['campus board', 'campusboard', 'campus'] },
  { level: 2, q: 'The Eiger’s north face is nicknamed the “Mordwand”. What does that mean in English?', answer: 'Murder wall', accept: ['murder wall', 'murderwall', 'death wall', 'wall of death'] },
  // ---- multiple choice ----
  { level: 1, q: 'Who climbed the Dawn Wall with Tommy Caldwell in 2015?', answer: 'Kevin Jorgeson', wrong: ['Alex Honnold', 'Adam Ondra', 'Jimmy Chin'] },
  { level: 1, q: 'Who is the V-scale for bouldering grades named after?', answer: 'John “Vermin” Sherman', wrong: ['Lynn Hill', 'Wolfgang Güllich', 'Fred Nicole'] },
  { level: 1, q: 'Who was the first person to climb all fourteen 8,000-metre peaks?', answer: 'Reinhold Messner', wrong: ['Edmund Hillary', 'Nirmal Purja', 'Jerzy Kukuczka'] },
  { level: 1, q: 'What is climbing chalk mostly made of?', answer: 'Magnesium carbonate', wrong: ['Calcium carbonate', 'Talc', 'Baking soda'] },
  { level: 2, q: 'Who made the first ascent of Everest without supplemental oxygen, in 1978?', answer: 'Reinhold Messner and Peter Habeler', wrong: ['Edmund Hillary and Tenzing Norgay', 'Jerzy Kukuczka and Wanda Rutkiewicz', 'George Mallory and Andrew Irvine'] },
  { level: 1, q: 'Who became the first woman to climb a 9a+ (5.15a), La Rambla, in 2017?', answer: 'Margo Hayes', wrong: ['Janja Garnbret', 'Ashima Shiraishi', 'Angela Eiter'] },
  { level: 2, q: 'Who, at age 14, became the first woman to boulder V15, in 2016?', answer: 'Ashima Shiraishi', wrong: ['Margo Hayes', 'Shauna Coxsey', 'Brooke Raboutou'] },
  { level: 2, q: 'Who won the men’s Olympic sport climbing gold at Tokyo 2020?', answer: 'Alberto Ginés López', wrong: ['Adam Ondra', 'Tomoa Narasaki', 'Jakob Schubert'] },
  { level: 2, q: 'Paris 2024 men’s speed climbing champion Veddriq Leonardo represents which country?', answer: 'Indonesia', wrong: ['Malaysia', 'China', 'Philippines'] },
  { level: 2, q: 'In which country is Silence, the world’s first 9c route?', answer: 'Norway', wrong: ['Spain', 'Switzerland', 'Czech Republic'] },
  { level: 2, q: 'Wolfgang Güllich’s Action Directe (1991) was one of the first routes of which grade?', answer: '9a (5.14d)', wrong: ['8a (5.13b)', '9c (5.15d)', '7c (5.12d)'] },
  { level: 1, q: 'What did Lynn Hill famously say after freeing The Nose?', answer: '“It goes, boys!”', wrong: ['“Because it’s there”', '“The best climber is the one having the most fun”', '“Climb on!”'] },
  { level: 2, q: 'In British trad grades like E5, what does the “E” stand for?', answer: 'Extremely Severe', wrong: ['Easy', 'Expert', 'Exposed'] },
  { level: 2, q: 'Roughly how tall is El Capitan’s main face?', answer: 'About 900 m (3,000 ft)', wrong: ['About 300 m (1,000 ft)', 'About 2,000 m (6,500 ft)', 'About 150 m (500 ft)'] },
  { level: 2, q: 'How tall is a standard competition speed climbing wall?', answer: '15 metres', wrong: ['10 metres', '20 metres', '30 metres'] },
  { level: 2, q: 'What is a “bergschrund”?', answer: 'The crevasse where a glacier pulls away from the mountain above', wrong: ['A German climbing knot', 'A rock spire on a ridge', 'A mountain hut'] },
  { level: 2, q: 'What is a “gaston”?', answer: 'A hold you push outward on, elbow out', wrong: ['A hold you pull straight down on', 'A foot jam in a crack', 'A belay technique'] },
  { level: 2, q: 'What is “jamming”?', answer: 'Wedging your hands or feet into a crack', wrong: ['Stuffing gear into your pack', 'Getting your rope stuck', 'Climbing to music'] },
  { level: 2, q: 'What is an “offwidth”?', answer: 'A crack too wide to hand-jam but too narrow to chimney', wrong: ['A route that wanders off line', 'A crooked bolt', 'A shoe that doesn’t fit'] },
  { level: 2, q: 'What is an “undercling”?', answer: 'A downward-facing hold you pull up on', wrong: ['A hold under a roof you hang from by your feet', 'Clipping a bolt below your waist', 'A rope running under your arm'] },
  { level: 2, q: 'What is a “drop knee”?', answer: 'Turning one knee in and down to bring your hip to the wall', wrong: ['Falling onto your knees', 'Kneeling on a ledge to rest', 'A knee pad for crack climbing'] },
  { level: 2, q: 'What is a Munter hitch?', answer: 'A hitch for belaying with only a carabiner', wrong: ['A knot for joining two ropes', 'A way to coil a rope', 'A knot for tying into a harness'] },
  { level: 2, q: 'What is a prusik?', answer: 'A friction hitch that grips the rope when loaded', wrong: ['A type of belay glove', 'A small cam', 'An anchor bolt'] },
  { level: 2, q: 'Why do climbers lead on a dynamic rope?', answer: 'It stretches to absorb the force of a fall', wrong: ['It’s lighter than a static rope', 'It never needs replacing', 'It doesn’t need a belayer'] },
  { level: 2, q: 'What kind of rock is Fontainebleau famous for?', answer: 'Sandstone', wrong: ['Granite', 'Limestone', 'Basalt'] },
  { level: 2, q: 'The sport climbing island of Kalymnos is in which country?', answer: 'Greece', wrong: ['Italy', 'Croatia', 'Turkey'] },
  { level: 2, q: 'What is Indian Creek in Utah famous for?', answer: 'Perfect splitter sandstone cracks', wrong: ['Deep water soloing', 'Limestone sport routes', 'Ice climbing'] },
  { level: 2, q: 'What is the Hillary Step?', answer: 'A rock step just below the summit of Everest', wrong: ['A move named after Edmund Hillary', 'A ladder across the Khumbu Icefall', 'The first camp on Everest'] },
  { level: 2, q: 'Which climber summited all fourteen 8,000 m peaks in about 6 months in 2019?', answer: 'Nirmal Purja', wrong: ['Reinhold Messner', 'Kristin Harila', 'Ueli Steck'] },
  { level: 2, q: 'Yvon Chouinard, a Yosemite climber who forged his own pitons, founded which outdoor clothing company?', answer: 'Patagonia', accept: ['patagonia'] },

  // =================== level 3: hard ===================
  // ---- typed ----
  { level: 3, q: 'Chouinard Equipment was reborn in 1989 as which climbing gear company?', answer: 'Black Diamond', accept: ['black diamond', 'black diamond equipment', 'bd'] },
  // ---- multiple choice ----
  { level: 3, q: 'Who led the first ascent of The Nose on El Capitan, in 1958?', answer: 'Warren Harding', wrong: ['Royal Robbins', 'Yvon Chouinard', 'John Muir'] },
  { level: 3, q: 'Who led the 1957 first ascent of Half Dome’s Regular Northwest Face?', answer: 'Royal Robbins', wrong: ['Warren Harding', 'Alex Honnold', 'Tommy Caldwell'] },
  { level: 3, q: 'Who made the first ascent of the Matterhorn, in 1865?', answer: 'Edward Whymper', wrong: ['Edmund Hillary', 'George Mallory', 'Reinhold Messner'] },
  { level: 3, q: 'Which 8,000 m peak is nicknamed the “Killer Mountain”?', answer: 'Nanga Parbat', wrong: ['Mount Everest', 'Lhotse', 'Cho Oyu'] },
  { level: 3, q: 'Which Oregon crag is called the birthplace of American sport climbing?', answer: 'Smith Rock', wrong: ['Red River Gorge', 'Joshua Tree', 'Rifle'] },
  { level: 3, q: 'What does ATC stand for, as in the Black Diamond belay device?', answer: 'Air Traffic Controller', wrong: ['Auto Tube Clutch', 'Assisted Tension Control', 'All-Terrain Clamp'] },
  { level: 3, q: 'Which country’s expedition made the first ascent of K2, in 1954?', answer: 'Italy', wrong: ['United States', 'United Kingdom', 'Switzerland'] },
  { level: 3, q: 'In what year was K2 first climbed in winter?', answer: '2021', wrong: ['1988', '2005', '2013'] },
  { level: 3, q: 'How many days did Caldwell and Jorgeson spend on the Dawn Wall during their 2015 free ascent?', answer: '19', wrong: ['5', '9', '40'] },
  { level: 3, q: 'In 1994 Lynn Hill returned to The Nose to do what?', answer: 'Free climb it in under 24 hours', wrong: ['Free solo it', 'Climb it with no chalk', 'Climb it in winter'] },
  { level: 3, q: 'Gymnast John Gill is credited with bringing what into climbing in the 1950s?', answer: 'Gymnastic chalk', wrong: ['Climbing shoes with sticky rubber', 'The quickdraw', 'Indoor climbing walls'] },
  { level: 3, q: 'What “clean climbing” gear did Chouinard and Frost push in the 1970s to replace pitons?', answer: 'Nuts (chocks)', wrong: ['Expansion bolts', 'Ice screws', 'Skyhooks'] },
  { level: 3, q: 'A French sport grade of 8a is about which Yosemite grade?', answer: '5.13b', wrong: ['5.11d', '5.12c', '5.14b'] },
  { level: 3, q: 'A V10 boulder is about which Font grade?', answer: '7C+', wrong: ['6C', '7A', '8B'] },
  { level: 3, q: 'Chris Sharma’s famous 2006 deep water solo is on an arch in Mallorca called what?', answer: 'Es Pontàs', wrong: ['La Rambla', 'Es Vedrà', 'Action Directe'] },
  { level: 3, q: 'Who made the first free ascent of the Salathé Wall on El Capitan, in 1988?', answer: 'Todd Skinner and Paul Piana', wrong: ['Tommy Caldwell and Beth Rodden', 'Royal Robbins and Tom Frost', 'Lynn Hill and John Long'] },
  { level: 3, q: 'Who was the first woman to climb a 9b (5.15b), in 2017?', answer: 'Angela Eiter', wrong: ['Margo Hayes', 'Laura Rogora', 'Janja Garnbret'] },
  { level: 3, q: 'Which future author of “Seven Years in Tibet” was on the first ascent of the Eiger north face in 1938?', answer: 'Heinrich Harrer', wrong: ['Edmund Hillary', 'Reinhold Messner', 'Jon Krakauer'] },
  { level: 3, q: 'Roughly how long did Alex Honnold’s 2017 free solo of Freerider take?', answer: 'About 4 hours', wrong: ['About 1 hour', 'About 12 hours', 'About 2 days'] },
  { level: 3, q: 'How steep is a standard competition speed climbing wall?', answer: 'Overhanging by 5°', wrong: ['Exactly vertical', 'Overhanging by 15°', 'Overhanging by 30°'] },
  { level: 3, q: 'What is the highest fall factor possible in normal lead climbing?', answer: '2', wrong: ['1', '0.5', '4'] },
  // =================== Squamish & Chris Sharma ===================
  // ---- easy ----
  { level: 1, q: 'Squamish is in which Canadian province?', answer: 'British Columbia', accept: ['british columbia', 'bc', 'b c'] },
  { level: 1, q: 'What is the giant granite dome towering over Squamish called?', answer: 'The Stawamus Chief', accept: ['chief', 'stawamus chief', 'the chief'] },
  { level: 1, q: 'What type of rock is Squamish famous for?', answer: 'Granite', wrong: ['Limestone', 'Sandstone', 'Basalt'] },
  { level: 1, q: 'Why is summer the main climbing season in Squamish?', answer: 'The rest of the year is very rainy', wrong: ['The Chief is closed in winter', 'It’s too hot in spring', 'The rock is covered in ice for 6 months'] },
  { level: 1, q: 'Chris Sharma helped make which ropeless style famous on the sea cliffs of Mallorca?', answer: 'Deep water soloing', wrong: ['Speed climbing', 'Ice climbing', 'Aid climbing'] },
  { level: 1, q: 'Which country is Chris Sharma from?', answer: 'United States', wrong: ['Spain', 'Canada', 'France'] },
  // ---- medium ----
  { level: 2, q: 'Which scenic highway runs past the Chief, from Vancouver to Whistler?', answer: 'The Sea-to-Sky Highway', wrong: ['The Trans-Canada Highway', 'The Icefields Parkway', 'The Pacific Coast Highway'] },
  { level: 2, q: 'Which crag area right in town is Squamish’s go-to spot for short trad and sport routes?', answer: 'The Smoke Bluffs', wrong: ['The Buttermilks', 'The Gunks', 'Skaha Bluffs'] },
  { level: 2, q: 'Which classic multi-pitch route climbs straight up the middle of the Chief’s main face?', answer: 'The Grand Wall', wrong: ['The Nose', 'Freerider', 'Astroman'] },
  { level: 2, q: 'Squamish sits at the head of which ocean inlet?', answer: 'Howe Sound', wrong: ['Puget Sound', 'Burrard Inlet', 'Desolation Sound'] },
  { level: 2, q: 'Roughly how tall is the Stawamus Chief above the water?', answer: 'About 700 m', wrong: ['About 150 m', 'About 1,500 m', 'About 3,000 m'] },
  { level: 2, q: 'How many summits (peaks) does the Stawamus Chief have?', answer: '3', wrong: ['1', '2', '5'] },
  { level: 2, q: 'Which Californian beach town did Chris Sharma grow up in?', answer: 'Santa Cruz', wrong: ['San Diego', 'Malibu', 'Bishop'] },
  { level: 2, q: 'Chris Sharma’s climbing gym, Sharma Climbing, is in which city?', answer: 'Barcelona', wrong: ['Madrid', 'Santa Cruz', 'Boulder'] },
  { level: 2, q: 'Realization (Biographie), Sharma’s famous 2001 first ascent at Céüse, is in which country?', answer: 'France', wrong: ['Spain', 'Italy', 'Switzerland'] },
  { level: 2, q: 'Which 2007 climbing film follows Chris Sharma around the world looking for new lines?', answer: 'King Lines', wrong: ['Free Solo', 'The Dawn Wall', 'Valley Uprising'] },
  { level: 2, q: 'What is Chris Sharma’s famous boulder problem in the Buttermilks near Bishop, California?', answer: 'The Mandala', wrong: ['Midnight Lightning', 'Dreamtime', 'Burden of Dreams'] },
  // ---- hard ----
  { level: 3, q: 'What is the name of Chris Sharma’s famous 2005 sport route in Squamish, one of Canada’s hardest at the time?', answer: 'Dreamcatcher', wrong: ['Cobra Crack', 'Realization', 'Jumbo Love'] },
  { level: 3, q: 'Who made the first ascent of Cobra Crack, Squamish’s famous hard finger crack, in 2006?', answer: 'Sonnie Trotter', wrong: ['Chris Sharma', 'Tommy Caldwell', 'Alex Honnold'] },
  { level: 3, q: 'What is the name of the famous crack pitch on the Grand Wall in Squamish?', answer: 'The Split Pillar', wrong: ['The Harding Slot', 'The Great Roof', 'The Stovelegs'] },
  { level: 3, q: 'Which Chris Sharma route on Clark Mountain, California, was the first 9b (5.15b) in the US, in 2008?', answer: 'Jumbo Love', wrong: ['Dreamcatcher', 'La Dura Dura', 'Es Pontàs'] },
  { level: 3, q: 'Which 9b+ in Oliana, Spain, did Sharma and Adam Ondra project side by side, with Ondra sending first in 2013?', answer: 'La Dura Dura', wrong: ['Silence', 'Change', 'First Round First Minute'] },
  { level: 3, q: 'Which 9b in Margalef, Spain, did Chris Sharma first climb in 2011?', answer: 'First Round First Minute', wrong: ['La Rambla', 'Action Directe', 'Biographie'] },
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
// Each step up starts at this many seconds; after it, about 1 in 5 questions
// is still from the level below.
const LEVEL_STARTS = [0, 35, 85]; // easy, medium, hard
export function levelFor(seconds) {
  let level = 1;
  LEVEL_STARTS.forEach((t, i) => {
    if (seconds >= t) level = i + 1;
  });
  return level > 1 && Math.random() < 0.2 ? level - 1 : level;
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
