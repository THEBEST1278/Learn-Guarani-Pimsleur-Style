# Checking the Guaraní: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would a Guaraní speaker actually say it this way?** The course teaches everyday spoken Guaraní, not
   textbook Guaraní. If people would say it differently, change it.
2. **Gender forms.** Some phrases have a male and a female version, written like `{ra'y|memby}`
   (the speaker) or `{>ra'y|memby}` (the person spoken to). Please check both.
3. **The pronunciation guide.** It is made from the spelling, with the strong syllable in capitals and a small ⁿ
   for a vowel through the nose: *poh-RAHⁿ*, *ah-gwuh-JEH*. Does it give a fair idea of the sound? A wrong word
   can be fixed in `EXCEPT` in [app/lang.js](../app/lang.js).
4. **The English meaning** and the short notes the narrator reads.
5. **The computer voice.** Listen to the phrase in the app: if the voice says it badly, note it. A native
   recording ([RECORDING-GUIDE.md](RECORDING-GUIDE.md)) fixes it for good.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `how-are-you`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **Spelling and sounds** in [app/letters.js](../app/letters.js): the key words and how each sound is described.
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Sound pairs** in [app/tones.js](../app/tones.js): pairs of words one sound apart (*tupa* / *Tupã*).
- **Word families** in [app/etymology.js](../app/etymology.js): pieces that words share, and where words come from.
- **Songs** in [app/songs.js](../app/songs.js): simple words written for this course, and their meanings.

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `youre-welcome` | *ndaipóri mba'érepa*: what people say for "you're welcome", or is *mba'eve nde* or *ndaipóri problema* better? |
| `goodbye` | *jajoechapeve*: natural for goodbye? |
| `good-evening` | *mba'éichapa nde pyhare?*: used on arriving in the evening? |
| `sorry` | *chediskulpa*: is this spelling fine for the loan? Would you rather teach *cheñyrõ*? |
| `lower` | *emboguejymi chéve*: natural for asking a lower price? |
| `enough` | *aguyje, oĩma*: right for leaving the tereré round? |
| `no-sugar` | *asuka'ỹre*: or *asuka'ỹ*? And *ndaikói asuka*? |
| `juice` | *narã rykue*: or simply *húgo*? |
| `are-you-paraguayan` | *nde paraguáyopa? / paraguáyapa?*: or *nde paraguái*? Is it fine for a woman? |
| `older-brother` | *che ryke'y / che kyvy*: the family words for a man and a woman: all right? (also *reindy*, *ryke*) |
| `swim` | *jaha jajahu*: right for going swimming in the river, or only for bathing? |
| `happy-birthday` | *vy'apavẽ nde arambotýre*: what people say? |
| `christmas` | *vy'apavẽ Navidápe*: or *Arete guasu*? |
| `hopefully` | *hi'ãite!*: does it stand alone? |
| `stolen` | *oñemonda che pumbyry*: fine for "my phone was stolen", or *oñemonda chehegui*? |
| `dont-forget` | *ani nderesarái chehegui*: right form after *ani*? |
| `dont-whistle` | *ani retumuñe'ẽ pyhare*: *tumuñe'ẽ* or *turuñe'ẽ* for whistle? |
| `wont-forget` | *araka'eve ndacheresaraimo'ãi*: natural? |
| `cant-come` | *ndaikatúi aju*: natural? |
| `when-arrive` | *ag̃uahẽvo*: or *ag̃uahẽrõ*? |
| Spanish mix | Prices, the time and a few loans are in Spanish, as people say them. Too much anywhere, or too little? |
| Songs | The words of the songs and of the psalm were written for this course: do they sound like Guaraní? |
| Pronunciation | The guide writes *y* as *uh*, *ch* as *sh* and *g̃* as *ng*. Good defaults? |

## Please record these first

The computer voice is least clear on these 24 of the 423 main phrases (a speech recognizer could not write them
down), mostly single words. A native recording of these helps the most:

*heẽ*, *irundy*, *po*, *pa*, *sa*, *su*, *pirapire*, *ahase*, *ka'a*, *jakaru!*, *so'o*, *pira*, *kesu*, *ao*, *ambuémi*, *akañy*, *eike!*, *aguatase*, *jaha jajahu*, *jasy*, *pohã*, *vy'apavẽ!*, *hasy*, *jey*
