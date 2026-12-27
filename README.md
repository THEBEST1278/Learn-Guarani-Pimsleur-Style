# Learn Guaraní by Ear

*ñañe'ẽ guaraníme*

A free, audio-first course in **Paraguayan Guaraní** for English speakers. It works like Pimsleur and Anki
combined: **you learn by listening and speaking, with no reading required at the start.**

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear: the same method and engine, adapted for Guaraní.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From week two: Letters.** Five minutes on how Guaraní uses the letters.
4. **When you have spare minutes: Listen.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## The method

- **Words** is audio flashcards with spaced repetition (like Anki). Every phrase has two cards:
  *What does this mean?* (Guaraní → English, trains the ear) and *How do you say…?* (English →
  Guaraní, trains the mouth). Due cards come back just before you'd forget them.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation between Kalo and Arami
  ([app/dialogues.js](app/dialogues.js)): the conversation at natural speed, each line built up from its
  end, saying the line before you hear it, lines coming back at growing intervals, and the conversation
  again at the end.
- **Letters** teaches how Guaraní uses the alphabet you already know ([app/letters.js](app/letters.js)):
  the six vowels with the special *y*, the same six through the nose (*ã*, *ẽ*, *ĩ*, *õ*, *ũ*, *ỹ*), the
  catch in the throat (*'*, the puso), and the spellings that sound different from English (*mb*, *nd*,
  *ng*, *ch*, *j*, *ñ*, *g̃*, *r*). **Read** shows phrases you already know by ear, written, to read aloud.
- **Listen** is practice the app marks for you, nothing self-rated: who a phrase is said to, sound
  pairs (*tupa* / *Tupã*, *ou* / *o'u*, *sy* / *su*), and new sentences made only of words
  you know.
- **Families** (Words › Families): the pieces Guaraní words are built from. The person goes in front
  (*aiko*, *reiko*, *oiko*), everything else at the end: *-se*, want to; *-ta*, will; *-ma*, already.
- **Songs:** the well-known songs in Guaraní have writers whose permission would be needed, so these are
  three tunes everyone knows, with simple Guaraní words written for this course, and Psalm 23.
- **Follow along:** while Guaraní plays, the text and its pronunciation guide are shown with the word
  being spoken lit up. Tap a word to hear it on its own and see what it means.

### The pronunciation guide

Guaraní is written as it is said: every letter counts, and each spelling has one sound. So the guide is
made from the spelling (`LANG.romanize` in [app/lang.js](app/lang.js)), split into syllables with the strong
one in capitals: *aguyje* is *ah-gwuh-JEH*. The strong syllable is the one with the accent; without one, the
vowel with a tilde; without that, the last. *y* is written *uh*, but it is a tighter sound: lips of *ee*,
tongue pulled back. A small *ⁿ* means the vowel goes through the nose: *porã* is *poh-RAHⁿ*. *'* is the puso.

### The spelling

The official spelling of the Academia de la Lengua Guaraní, with *g̃*, *ỹ* and the puso. Everyday Guaraní
mixes in Spanish (*jopara*), and so does the course where people really do: prices, the time, *kolektívo*,
*chediskulpa*.

### Him or her

Guaraní has no he or she and no masculine or feminine. What changes is family: "my son" is *che ra'y* from a
father and *che memby* from a mother, and brothers and sisters change too. The app asks two things and fills
in every phrase to match:

- **I speak as** a man or a woman: your own forms.
- **I'm talking to** a man or a woman: the listener's forms.

### The voices

There is no Guaraní voice from Microsoft or Apple. The computer voice is Meta's open MMS text-to-speech model
for Guaraní, [facebook/mms-tts-grn](https://huggingface.co/facebook/mms-tts-grn) (licence CC BY-NC 4.0).
Kalo is that voice; Arami is the same voice raised in pitch with [WORLD](https://github.com/mmorise/World)
(`tools/generate_audio.py`). Every take comes out a little different, so `tools/pick_takes.py` makes several
takes of each phrase, lets Meta's speech recognizer write down what it hears, and keeps the clearest. It is
still a computer: it can be flat, it hardly raises its voice for a question, and it may blur a short word.
Recordings by Guaraní speakers are the real fix, and the app is built for them.

### Native speaker audio

Wherever a native speaker has recorded a phrase, the app plays their recording instead of the computer
voice (learners can turn this off under More › Settings). Record on [record.html](record.html).

## Status

- **The engine** works for Guaraní: the MMS computer voices (Kalo and Arami), follow-along text with the
  pronunciation guide, both gender settings, native speaker audio, sync between devices.
- **A1, Units 1 to 28:** greetings, getting by, numbers, money, want / have / can, question words, tereré and
  drinks, food, the market, directions, getting around, about you, family, at home, free time, days, time,
  weather, feelings, health, the phone, holidays, faith, reactions, around town, problems, opinions,
  legends (the Pombero).
- **A2, Units 29 to 35:** I / you / the two kinds of we, the past, the future, want to / can / have to,
  not yet / never / always, and / but / because / if, telling a story.
- **Letters**, Sounds and Read, a printable chart; **Listen** (sound pairs, new sentences in 21 sets);
  12 word families; four songs.
- The same course taught in Spanish: [Aprende guaraní](https://github.com/THEBEST1278/Aprende-Guarani-Estilo-Pimsleur).

Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md).

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Guaraní the engine needs: codes, voices, gender forms, the pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          spelling and sounds, for the Letters tab
app/tones.js            the sound pairs for Listen › Tricky sounds (Guaraní has no tones)
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        word stories, and the word families (Words › Families)
app/songs.js            the songs
app/native-audio.js     which phrases have native recordings (written by tools/add_native.py)
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py; CC BY-NC 4.0, as the MMS model)
audio/native            native speaker recordings (tools/add_native.py)
docs/recording-*.md     what to record (tools/recording_list.js)
docs/RECORDING-GUIDE.md how to record your voice, step by step
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

Add an item to a unit in `app/course.js`:

```js
{ id: 'want-water', en: 'I want water', th: 'aipota y' },
```

`{male|female}` is the speaker's form, `{>to a man|to a woman}` the listener's. The pronunciation guide is made from the spelling. Then:

```sh
pip install torch transformers scipy pyworld "setuptools<81"      # and ffmpeg
node tools/check_course.js          # catch mistakes: gender marks, missing meanings
python tools/pick_takes.py          # choose the clearest take of each new phrase (slow, optional)
python tools/generate_audio.py      # computer voices for every new phrase and form
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

### Adding native recordings

See [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md). In short: record the phrases in
[docs/recording-male.md](docs/recording-male.md), name each file after the phrase's file name
(`1a2b3c4d5e.m4a`), put them in a folder and run:

```sh
python tools/add_native.py --voice male --by "Your name" path/to/folder
node tools/recording_list.js
sh tools/bump.sh
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Help tab links to it. To build it
yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

The app is plain static files: there is nothing to build. To publish with **GitHub Pages**: repository
**Settings › Pages**, source **Deploy from a branch**, branch `main`, folder `/ (root)`. On a free
GitHub plan the repository must be public. Personal links (`<site>/dana`) work through the 404 page.

**Sync between devices** runs on a small Cloudflare Worker (`worker/`). Its address is `syncUrl` in
`app/lang.js`, and it only accepts requests from the sites in `ALLOWED_ORIGINS` in
`worker/wrangler.toml`. A learner's progress is kept under the name in their personal link, so the same
link on a phone and a laptop shares progress, live. There are no passwords: the link is the key. On a new
device, the first screen also takes the name from a link (*Already learning on another device?*). To
redeploy: `cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. The computer voice recordings in `audio/male` and
`audio/female` are made with Meta's MMS model and share its licence, CC BY-NC 4.0: free to use, not for
commercial use. See [LICENSE](LICENSE).
