// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en: meaning; parts: its pieces [word, guide (null: from the spelling), meaning]; note: the story
window.ETYMOLOGY = {
  'mba\'éichapa': { en: 'how? hello', parts: [['mba\'éicha', null, 'how'], ['pa', null, 'makes a question']], note: 'The everyday hello is a real question: how?' },
  'aguyjevete': { en: 'thank you very much', parts: [['aguyje', null, 'thanks'], ['vete', null, 'very much']] },
  'poteĩ': { en: 'six', parts: [['po', null, 'hand, five'], ['teĩ', null, 'one, from peteĩ']], note: 'A hand and one more. Seven, eight and nine are made the same way.' },
  'pokõi': { en: 'seven', parts: [['po', null, 'hand, five'], ['kõi', null, 'two, from mokõi']] },
  'poapy': { en: 'eight', parts: [['po', null, 'hand, five'], ['apy', null, 'three, from mbohapy']] },
  'porundy': { en: 'nine', parts: [['po', null, 'hand, five'], ['rundy', null, 'four, from irundy']] },
  'pirapire': { en: 'money', parts: [['pira', null, 'fish'], ['pire', null, 'skin']], note: 'Fish skin. One story says that fish scales looked like coins.' },
  'karaiñe\'ẽ': { en: 'Spanish (the language)', parts: [['karai', null, 'gentleman'], ['ñe\'ẽ', null, 'language']], note: 'Karai was the word for a great spiritual leader. It was later given to the Spanish, and today it is sir.' },
  'ñanduti': { en: 'spider-web lace, lace', parts: [['ñandu', null, 'spider'], ['ti', null, 'white']] },
  'tupao': { en: 'church', parts: [['Tupã', null, 'God'], ['óga', null, 'house']] },
  'mbo\'ehao': { en: 'school', parts: [['mbo\'e', null, 'to teach'], ['hao', null, 'place for']] },
  'mbo\'ehára': { en: 'teacher', parts: [['mbo\'e', null, 'to teach'], ['hára', null, 'the one who does it']] },
  'pohanohára': { en: 'doctor', parts: [['pohano', null, 'to heal'], ['hára', null, 'the one who does it']], note: 'From pohã, medicine.' },
  'ñemuha': { en: 'market', parts: [['ñemu', null, 'to trade'], ['ha', null, 'place']] },
  'karuha': { en: 'restaurant, place to eat', parts: [['karu', null, 'to eat'], ['ha', null, 'place']] },
  'aranduka': { en: 'book', parts: [['arandu', null, 'wisdom'], ['ka', null, 'from kuatia, paper']], note: 'Arandu is often explained as ára, time, and andu, to feel: wise is the one who feels time.' },
  'angirũ': { en: 'friend', parts: [['ã', null, 'soul'], ['irũ', null, 'companion']] },
  'pumbyry': { en: 'telephone, phone', parts: [['pu', null, 'sound'], ['mbyry', null, 'far away']], note: 'Sound from far away: the same idea as the Greek tele-phone.' },
  'tembiporu': { en: 'dishes, tools', parts: [['tembi', null, 'the thing for'], ['poru', null, 'to use']] },
  'temimbo\'e': { en: 'student', parts: [['temi', null, 'the one who is'], ['mbo\'e', null, 'taught']] },
  'arakõi': { en: 'Monday', parts: [['ára', null, 'day'], ['kõi', null, 'two, from mokõi']], note: 'Day two. The week starts on Sunday, day one.' },
  'arateĩ': { en: 'Sunday', parts: [['ára', null, 'day'], ['teĩ', null, 'one, from peteĩ']] },
  'arapokõindy': { en: 'week', parts: [['ára', null, 'day'], ['pokõi', null, 'seven'], ['ndy', null, 'together']], note: 'Seven days together.' },
  'akãrasy': { en: 'headache', parts: [['akã', null, 'head'], ['rasy', null, 'pain']] },
  'ryerasy': { en: 'stomach ache', parts: [['rye', null, 'belly'], ['rasy', null, 'pain']] },
  'vy\'apavẽ': { en: 'congratulations, happy', parts: [['vy\'a', null, 'joy'], ['pavẽ', null, 'for all']] },
  'vy\'aguasu': { en: 'party, celebration', parts: [['vy\'a', null, 'joy'], ['guasu', null, 'big']], note: 'A big joy: a party.' },
  'Ñandejára': { en: 'God, our Lord', parts: [['ñande', null, 'our, yours too'], ['jára', null, 'owner, lord']] },
  'ysyrýpe': { en: 'to the river, in the river', parts: [['ysyry', null, 'river'], ['pe', null, 'to, in']], note: 'Ysyry is y, water, and syry, to flow.' },
  'yvytu': { en: 'wind', parts: [['yvy', null, 'earth'], ['pytu', null, 'breath']], note: 'Often explained as the breath of the earth.' },
  'asuka\'ỹre': { en: 'without sugar', parts: [['asuka', null, 'sugar'], ['\'ỹre', null, 'without']] },
  'mbyjakuéra': { en: 'stars', parts: [['mbyja', null, 'star'], ['kuéra', null, 'many']] },
};

// Word families, for Words › Families.
window.ROOTS = [
  { root: 'a-, re-, o-', en: 'I, you, he or she', note: 'The person goes in front of the verb.', words: [['aiko', null, 'I live'], ['reiko', null, 'you live'], ['oiko', null, 'he lives, she lives'], ['añe\'ẽ', null, 'I speak'], ['reñe\'ẽ', null, 'you speak'], ['oñe\'ẽ', null, 'he speaks, she speaks']] },
  { root: 'ja-, ro-', en: 'we', note: 'Ja- is we, you too. Ro- is we, but not you. Before a nose sound, ja- turns into ña-.', words: [['jaha', null, 'let\'s go, all of us'], ['roho', null, 'we\'re going, not you'], ['ñañe\'ẽ', null, 'we speak, you too'], ['roñe\'ẽ', null, 'we speak, not you']] },
  { root: 'nda-…-i', en: 'not', note: 'The no goes on both sides of the verb.', words: [['ndaikuaái', null, 'I don\'t know'], ['ndaipotái', null, 'I don\'t want'], ['ndarekói', null, 'I don\'t have'], ['ndaikatúi', null, 'I can\'t'], ['nantendéi', null, 'I don\'t understand']] },
  { root: '-pa', en: 'makes a question', words: [['moõpa', null, 'where?'], ['mávapa', null, 'who?'], ['mba\'épa', null, 'what?'], ['ikatúpa', null, 'can I?'], ['añetépa', null, 'really?']] },
  { root: '-se', en: 'want to', words: [['ahase', null, 'I want to go'], ['ajoguase', null, 'I want to buy'], ['aguatase', null, 'I want to walk'], ['añe\'ẽse', null, 'I want to speak']] },
  { root: '-ta', en: 'will', words: [['okýta', null, 'it\'s going to rain'], ['ajapóta', null, 'I\'ll do it'], ['aháta', null, 'I\'ll go'], ['jajotopáta', null, 'we\'ll meet']] },
  { root: '-ma', en: 'already', words: [['akarúma', null, 'I already ate'], ['ohóma', null, 'it already left'], ['ohasáma', null, 'it already passed'], ['pytũma', null, 'it\'s dark already']] },
  { root: '-ve, -iterei', en: 'more, very', words: [['iporã', null, 'beautiful'], ['iporãve', null, 'more beautiful'], ['iporãiterei', null, 'very beautiful'], ['hepyeterei', null, 'very expensive']] },
  { root: '-pe, -me', en: 'in, at, to', note: 'After a nose sound, -pe turns into -me.', words: [['tapépe', null, 'on the street'], ['kotýpe', null, 'in the room'], ['tupaópe', null, 'at church'], ['ñemuháme', null, 'at the market']] },
  { root: '-ha, -hára', en: 'the place, the person', words: [['karuha', null, 'restaurant, place to eat'], ['ñemuha', null, 'market, place to trade'], ['mbo\'ehára', null, 'teacher, the one who teaches'], ['pohanohára', null, 'doctor, the one who heals'], ['omba\'apóva', null, 'worker, the one who works']] },
  { root: 'y', en: 'water', note: 'Water is hidden in many words, and in place names all over South America.', words: [['y', null, 'water'], ['ysyry', null, 'river'], ['ytororõ', null, 'waterfall'], ['y\'uhéi', null, 'thirst'], ['Yguasu', null, 'Iguazú: big water']] },
  { root: 't-, r-, h-', en: 'words with an owner', note: 'Some words change their first letter: with no owner, with an owner, and his or hers.', words: [['óga', null, 'a house'], ['che róga', null, 'my house'], ['hóga', null, 'his house, her house'], ['téra', null, 'a name'], ['che réra', null, 'my name'], ['héra', null, 'his name, her name']] },
];

// The pronunciation guide comes from the spelling (app/lang.js: romanize), wherever a phrase has none.
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
