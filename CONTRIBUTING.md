# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Guaraní:** the Guaraní people speak in Paraguay, in the official spelling, with Spanish words where
  people really use them. Write the puso as a straight apostrophe (').
- **Capitals:** names keep their capital (*Paraguay*, *Ñandejára*). Everything else is lowercase, even
  at the start of a phrase, so a tapped word always finds its meaning in `app/lexicon.js`.
- **Pronunciation guide:** leave `rom` out: it is made from the spelling (`LANG.romanize` in
  `app/lang.js`). If the guide for a word is wrong, add the word to `EXCEPT` there.
- **Gender:** write both forms inline, `{male|female}` for the speaker and `{>to a man|to a woman}` for
  the listener (see `app/course.js`): `che {ra'y|memby}`, `nde {>ra'y|memby}`.
- **Check your work:** `node tools/check_course.js` catches mismatches and missing word meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
