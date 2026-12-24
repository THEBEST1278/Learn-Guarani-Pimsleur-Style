// Spelling and sounds for the Letters tab: how Guaraní uses the Latin alphabet. Every letter is said, and
// each has one sound.
//   th: the spelling; name: a key word with it; sound: the sound, short; say: what the narrator says;
//   example: another word. The guides are made from the spelling.
// Every key word and example should be checked by a native speaker (docs/REVIEW.md).
(() => {
  const R = t => window.LANG.romanize(t);
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name, rom: R(name), kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, rom: R(th), en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: 'Sounds 1 · Six vowels',
        items: [
          S('vowel', 'a', 'aha', 'ah', 'a is ah, as in father', ex('hatã', 'strong')),
          S('vowel', 'e', 'ere', 'eh', 'e is eh, as in bed', ex('eme\'ẽ', 'give')),
          S('vowel', 'i', 'pira', 'ee', 'i is ee, as in ski', ex('ikatu', 'it\'s possible')),
          S('vowel', 'o', 'oky', 'oh', 'o is oh, short, with no glide at the end', ex('óga', 'house')),
          S('vowel', 'u', 'su', 'oo', 'u is oo, as in moon', ex('tuicha', 'big')),
          S('vowel', 'y', 'yvy', 'uh', 'y is the special one, always a vowel. Say ee, keep your lips just as they are, and pull your tongue back. Alone it is a whole word: water', ex('jasy', 'moon')),
        ],
      },
      {
        key: 'nasals', title: 'Sounds 2 · Through the nose',
        items: [
          S('nasal', 'ã', 'porã', 'ahⁿ', 'the wave on top sends the vowel through your nose. Say ah as if you had a cold', ex('akã', 'head')),
          S('nasal', 'ẽ', 'okẽ', 'ehⁿ', 'eh, through the nose', ex('heẽ', 'yes')),
          S('nasal', 'ĩ', 'peteĩ', 'eeⁿ', 'ee, through the nose', ex('michĩ', 'small')),
          S('nasal', 'õ', 'mokõi', 'ohⁿ', 'oh, through the nose', ex('ytororõ', 'waterfall')),
          S('nasal', 'ũ', 'angirũ', 'ooⁿ', 'oo, through the nose', ex('hũ', 'black')),
          S('nasal', 'ỹ', 'asuka\'ỹre', 'uhⁿ', 'the special y, through the nose. It is in the word for without', ex('okukuỹ', 'it falls off')),
        ],
      },
      {
        key: 'puso', title: 'Sounds 3 · The puso',
        items: [
          S('puso', '\'', 'so\'o', 'a catch', 'the little mark is a letter, called puso. Stop the air in your throat for an instant, as in uh-oh', ex('ka\'a', 'yerba mate')),
        ],
      },
      {
        key: 'consonants-1', title: 'Sounds 4 · Two letters, one sound',
        items: [
          S('consonant', 'mb', 'mbohapy', 'mb', 'm b is one sound: hum the m, and open into a b', ex('mbo\'e', 'to teach')),
          S('consonant', 'nd', 'nde', 'nd', 'n d is one sound: start on the n, and open into a d', ex('irundy', 'four')),
          S('consonant', 'ng', 'angirũ', 'ng', 'n g is the ng of finger', ex('hyngue', 'his ankle')),
          S('consonant', 'ch', 'che', 'sh', 'c h is sh, as in shoe', ex('chipa', 'chipa bread')),
        ],
      },
      {
        key: 'consonants-2', title: 'Sounds 5 · Single letters',
        items: [
          S('consonant', 'j', 'jaha', 'j', 'j is the j of jam', ex('jagua', 'dog')),
          S('consonant', 'h', 'heta', 'h', 'h is always said, as in hello', ex('ohóma', 'it already left')),
          S('consonant', 'ñ', 'ñandu', 'ny', 'n with a wave is ny, as in canyon', ex('añe\'ẽ', 'I speak')),
          S('consonant', 'v', 'avati', 'v', 'v is a soft v, with the lips barely touching', ex('óva', 'he moves house')),
          S('consonant', 'g', 'guasu', 'g', 'g is soft and loose, and before u it is almost a w: guasu is wah-soo', ex('jagua', 'dog')),
          S('consonant', 'g̃', 'ag̃ui', 'ng', 'g with a wave is the ng of singing, with no g after it', ex('ko\'ág̃a', 'now')),
          S('consonant', 'r', 'óra', 'r', 'r is one light tap of the tongue, as in the American butter', ex('réra', 'name')),
        ],
      },
    ],
  };
})();
