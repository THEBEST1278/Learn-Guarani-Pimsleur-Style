// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Guaraní, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["ojepe'a", null, "Open"],
    ["oñemboty ko ára", null, "Closed today"],
    ["ñesẽha", null, "Exit"],
    ["báño", null, "Toilet"],
    ["farmásia", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "María introduces herself", kind: "An introduction", lines: [
    ["mba'éichapa! che réra María.", null, "Hello! My name is María."],
    ["aiko Paraguaýpe.", null, "I live in Asunción."],
    ["areko mbohapypa ary, ha che mbo'ehára.", null, "I'm thirty, and I'm a teacher."],
    ["amendáma, ha areko mokõi mitã.", null, "I'm married and I have two children."],
    ["che avy'a purahéi ndive.", null, "I like songs."],
  ], questions: [
    ["How old is María?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["mba'éichapa! chediskulpa, tárdema.", null, "Hi! Sorry, I'm late."],
    ["oky heta.", null, "It's raining a lot."],
    ["aime kolektívope.", null, "I'm on the bus."],
    ["diez minútope ag̃uahẽta kaféme.", null, "I'll be at the café in ten minutes."],
    ["che vare'aiterei! jajotopáta!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["tereho ñemuháme.", null, "Please go to the market."],
    ["ñaikotevẽ mbujape, kamby ha ryguasu rupi'a.", null, "We need bread, milk and eggs."],
    ["ha peteĩ kilo tomáte.", null, "And a kilo of tomatoes."],
    ["ani rejogua pira: hepyeterei.", null, "Don't buy fish: it's too expensive."],
    ["aguyje! jajotopáta ko pyhare.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "A message from Encarnación", kind: "A message", lines: [
    ["mba'éichapa! ko'ág̃a aime Encarnaciónpe.", null, "Hi! I'm in Encarnación now."],
    ["peteĩha jey aju ko'ápe, ha iporãiterei.", null, "This is my first time here, and it's very beautiful."],
    ["kuehe aha muséope.", null, "Yesterday I went to the museum."],
    ["tembi'u heterei, ha ndahepýi.", null, "The food is very good, and it's not expensive."],
    ["ko'ẽrõ okýta, upévare apyta hotélpe.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["rohechaga'u!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["mba'éichapa, che memby! mba'éichapa reime ko ára?", null, "Hello, my dear! How are you today?"],
    ["nde sy he'i nde akãnundu.", null, "Your mum says you have a fever."],
    ["e'u te ha eke heta.", null, "Drink tea and sleep a lot."],
    ["ani reho remba'apo ko'ẽrõ.", null, "Don't go to work tomorrow."],
    ["añembo'e nderehe.", null, "I'm praying for you."],
    ["ekuera pya'e! Ñandejára tanderovasa!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["peteĩ ára, Ana oho ñemuháme.", null, "One day Ana went to the market."],
    ["sapy'a he'i: \"moõpa oĩ che viyetéra?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["ojepy'apy heta.", null, "She was very worried."],
    ["peteĩ kuimba'e he'i: \"kóvapa nde viyetéra?\"", null, "A man said: “Is this your wallet?”"],
    ["\"heẽ! aguyje!\" he'i Ana.", null, "“Yes! Thank you!” said Ana."],
    ["ipahápe ovy'a. \"aguyje Ñandejárape!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Ana go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
