// Songs for the Song tab. The well-known songs in Guaraní have writers whose permission would be needed,
// so these are tunes that belong to everyone, with simple Guaraní words written for this course, and a psalm in our
// own words. A song by a Paraguayan writer who gives permission would be very welcome.
//   sections: lines of th (Guaraní), en (meaning), gloss: [English, Guaraní] pairs
//   words: key vocabulary, taught first and also added to Words as a unit
// Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: 'pai-martin', title: 'Pa\'i Martín', titleEn: 'Father Martin', artist: 'Traditional tune · Guaraní words made for this course',
    source: yt('Frere Jacques instrumental'), sourceLabel: 'Hear the tune on YouTube', video: '',
    about: 'You already know the tune: Frère Jacques. Here it is in Guaraní. The easiest place to start.',
    sections: [
      { name: 'Song', lines: [
        { th: 'Pa\'i Martín, Pa\'i Martín', en: 'Father Martin, Father Martin', gloss: [['Father', 'Pa\'i'], ['Martin', 'Martín']] },
        { th: 'reképa? reképa?', en: 'are you sleeping? are you sleeping?', gloss: [['are you sleeping', 'reképa']] },
        { th: 'embopu kampána, embopu kampána', en: 'ring the bell, ring the bell', gloss: [['ring', 'embopu'], ['bell', 'kampána']] },
        { th: 'ding, dong, ding, ding, dong, ding', en: 'ding, dong, ding, ding, dong, ding', gloss: [['ding', 'ding'], ['dong', 'dong']] },
      ] },
    ],
    words: [
      { id: 'song-sleeping', en: 'are you sleeping?', th: 'reképa?' },
      { id: 'song-ring', en: 'ring it, make it sound', th: 'embopu' },
      { id: 'song-bell', en: 'bell', th: 'kampána' },
    ],
  },
  {
    id: 'birthday', title: 'vy\'apavẽ ndéve', titleEn: 'Happy Birthday', artist: 'Traditional tune (public domain) · Guaraní words made for this course',
    source: yt('Happy Birthday instrumental'), sourceLabel: 'Hear the tune on YouTube', video: '',
    about: 'Happy Birthday, to the tune everyone knows. Learn it and surprise somebody.',
    sections: [
      { name: 'Song', lines: [
        { th: 'vy\'apavẽ ndéve, vy\'apavẽ ndéve', en: 'joy to you, joy to you', gloss: [['joy', 'vy\'apavẽ'], ['to you', 'ndéve']] },
        { th: 'vy\'apavẽ, che angirũ', en: 'joy, my friend', gloss: [['joy', 'vy\'apavẽ'], ['my', 'che'], ['friend', 'angirũ']] },
        { th: 'vy\'apavẽ ndéve', en: 'joy to you', gloss: [['joy', 'vy\'apavẽ'], ['to you', 'ndéve']] },
      ] },
    ],
    words: [
      { id: 'song-joy', en: 'joy to you, congratulations to you', th: 'vy\'apavẽ ndéve' },
    ],
  },
  {
    id: 'mbyjai', title: 'mbyja\'i', titleEn: 'Little Star', artist: 'Traditional tune · Guaraní words made for this course',
    source: yt('Twinkle Twinkle Little Star instrumental'), sourceLabel: 'Hear the tune on YouTube', video: '',
    about: 'A lullaby to the tune of Twinkle, Twinkle, Little Star, in our own simple words.',
    sections: [
      { name: 'Song', lines: [
        { th: 'mbyja\'i, remimbi', en: 'little star, you shine', gloss: [['little star', 'mbyja\'i'], ['shine', 'remimbi']] },
        { th: 'yvate, yvágape', en: 'up high, in the sky', gloss: [['up high', 'yvate'], ['in the sky', 'yvágape']] },
        { th: 'rohecha ko pyhare', en: 'I see you tonight', gloss: [['I see you', 'rohecha'], ['tonight', ['ko', 'pyhare']]] },
        { th: 'mávapa nde, mbyja\'i?', en: 'who are you, little star?', gloss: [['who', 'mávapa'], ['you', 'nde'], ['little star', 'mbyja\'i']] },
      ] },
    ],
    words: [
      { id: 'song-star', en: 'little star', th: 'mbyja\'i' },
      { id: 'song-shine', en: 'you shine', th: 'remimbi' },
      { id: 'song-sky', en: 'in the sky', th: 'yvágape' },
    ],
  },
  {
    id: 'salmo-23', title: 'Salmo 23', titleEn: 'Psalm 23', artist: 'The Bible, in our own simple words',
    source: yt('Salmo 23 guaraní'), sourceLabel: 'Hear it read in Guaraní on YouTube', video: '',
    about: 'The best-loved psalm, in simple Guaraní written for this course. It is not from a printed Bible.',
    sections: [
      { name: 'Song', lines: [
        { th: 'Ñandejára ha\'e che rerekua', en: 'the Lord is my shepherd', gloss: [['Lord', 'Ñandejára'], ['is', 'ha\'e'], ['my', 'che'], ['shepherd', 'rerekua']] },
        { th: 'mba\'eve ndofaltái chéve', en: 'I lack nothing', gloss: [['lack', 'ndofaltái'], ['nothing', 'mba\'eve']] },
        { th: 'chegueraha y renda porãme', en: 'he takes me to a good place with water', gloss: [['takes me', 'chegueraha'], ['good', 'porãme'], ['place', 'renda'], ['water', 'y']] },
        { th: 'aguata ramo jepe pytũmbýpe, ndakyhyjéi', en: 'even if I walk in the darkness, I\'m not afraid', gloss: [['even', 'jepe'], ['if', 'ramo'], ['I walk', 'aguata'], ['darkness', 'pytũmbýpe'], ['I\'m not afraid', 'ndakyhyjéi']] },
        { th: 'nde reime chendive', en: 'you are with me', gloss: [['you', 'nde'], ['are', 'reime'], ['with me', 'chendive']] },
      ] },
    ],
    words: [
      { id: 'song-shepherd', en: 'my shepherd', th: 'che rerekua' },
      { id: 'song-lack', en: 'I lack nothing', th: 'mba\'eve ndofaltái chéve' },
      { id: 'song-dark', en: 'in the darkness', th: 'pytũmbýpe' },
    ],
  },
];

// The pronunciation guide comes from the spelling (app/lang.js: romanize), wherever a phrase has none.
for (const s of window.SONGS) {
  for (const sec of s.sections) for (const l of sec.lines) l.rom = window.LANG.romanize(l.th);
  for (const w of s.words) w.rom = window.LANG.romanize(w.th);
}

// Each song's words are also a unit in Words.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
