// The language this app teaches. Everything the engine (app.js) needs to know about Guaraní is here.
(function () {
  // ---- The pronunciation guide, made from the spelling ------------------------------
  // Guaraní is written as it is said, one letter for each sound, so the guide is worked out from the
  // spelling: one guide word per Guaraní word, syllables split by hyphens, the strong syllable in capitals.
  // The strong syllable is the one with the accent; without one, the last vowel with a tilde; without
  // that, the last syllable. LAST: words with a tilde that are strong at the end all the same. FIRST:
  // names strong at the start. EXCEPT: Spanish words the rules get wrong (the whole guide).
  const LAST = new Set(['akãrasy', 'akãnundu', 'michĩeterei']), FIRST = new Set(['kalo', 'ana', 'dani']);
  const EXCEPT = { wifi: 'WEE-fee', las: 'lahs', luz: 'loos', ding: 'deeng', dong: 'dohng', san: 'sahn', juan: 'hwahn', sam: 'sahm', 'jesús': 'heh-SOOS', 'batería': 'bah-teh-REE-ah', 'unídosgui': 'oo-NEE-dohs-gwee', estados: 'ehs-TAH-dohs', 'españape': 'ehs-PAH-nyah-peh', 'trésma': 'TREHS-mah' };
  const VOWEL = { a: 'a', e: 'e', i: 'i', o: 'o', u: 'u', y: 'y' };
  const base = c => c.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const isV = u => u && u.v;
  const TILDE = /\u0303/, ACUTE = /\u0301/;

  // The sounds of a word: { v: vowel, nose, acute } or { c: consonant }, with p: true after the puso (').
  function units(w) {
    const out = [], s = w.toLowerCase().replace(/’/g, "'").replace(/g\u0303/g, '\u0001');
    let puso = false;
    for (let i = 0; i < s.length;) {
      const two = s.slice(i, i + 2), ch = s[i];
      if (ch === "'") { puso = true; i += 1; continue; }
      if (ch === '\u0001') { out.push({ c: 'g~' }); i += 1; continue; }
      const b = base(ch), d = ch.normalize('NFD');
      if (VOWEL[b]) {
        out.push({ v: b, nose: TILDE.test(d), acute: ACUTE.test(d), p: puso }); puso = false; i += 1; continue;
      }
      if (['mb', 'nd', 'ng', 'nt', 'ch', 'rr'].includes(two)) { out.push({ c: two }); i += 2; continue; }
      out.push({ c: ch }); i += 1;
    }
    return out;
  }

  function guideWord(w0) {
    const key = w0.toLowerCase();
    if (EXCEPT[key]) return EXCEPT[key];
    const u = units(w0);
    // u after g or k and before a vowel is a w: guasu, kuehe
    u.forEach((x, i) => { if (x.v === 'u' && !x.acute && !x.nose && i && /^(g|k|ng)$/.test(u[i - 1].c || '') && isV(u[i + 1]) && !u[i + 1].p) { x.w = x.v; delete x.v; } });
    const syl = []; let cur = [];
    for (let i = 0; i < u.length; i++) {
      const x = u[i];
      cur.push(x);
      if (!isV(x)) continue;
      const nx = u[i + 1], nn = u[i + 2];
      // a plain i after another vowel closes the syllable: ai, ei, oi, ui, yi
      if (nx && nx.v === 'i' && x.v !== 'i' && !nx.nose && !nx.acute && !nx.p) { cur.push(nx); i += 1; }
      // a consonant with another consonant (or the end) after it closes the syllable: only in Spanish words
      const c1 = u[i + 1], c2 = u[i + 2];
      if (c1 && !isV(c1) && !c1.w && (!c2 || (!isV(c2) && !c2.w && !/^[pbtdkgf][rl]$/.test((c1.c || '') + (c2.c || ''))))) { cur.push(c1); i += 1; }
      syl.push(cur); cur = [];
    }
    if (cur.length) { if (syl.length) syl[syl.length - 1].push(...cur); else syl.push(cur); }
    // The stress: an accent; else the last vowel with a tilde; else the last syllable.
    let st = syl.findIndex(s => s.some(x => x.acute));
    if (st < 0 && !LAST.has(key)) for (let i = syl.length - 1; i >= 0 && st < 0; i--) if (syl[i].some(x => x.nose)) st = i;
    if (FIRST.has(key)) st = 0;
    if (st < 0) st = syl.length - 1;
    const text = syl.map((s, i) => {
      const t = say(s);
      return i === st && syl.length > 1 ? t.toUpperCase().replace(/ᴺ/g, 'ⁿ') : t;
    });
    return text.map((t, i) => (i ? (t[0] === "'" ? t : '-' + t) : t)).join('');
  }

  // One syllable, in letters an English speaker reads the right way.
  //   a = ah, e = eh, i = ee, o = oh, u = oo, y = uh (the tight one: lips of ee, tongue pulled back)
  //   ai = eye, ei = ay, oi = oy; ⁿ after a vowel: said through the nose; ' = the puso, a catch in the throat
  //   ch = sh, ñ = ny, g̃ = ng, x and k = k, r = one light tap
  function say(s) {
    const V = { a: 'ah', e: 'eh', i: 'ee', o: 'oh', u: 'oo', y: 'uh' };
    const C = { ch: 'sh', 'ñ': 'ny', 'g~': 'ng', c: 'k', rr: 'rr' };
    let o = '';
    for (let i = 0; i < s.length; i++) {
      const x = s[i], y = s[i + 1];
      if (x.v) {
        if (x.p) o += "'";
        const glide = y && y.v === 'i' && { a: 'eye', e: 'ay', o: 'oy', u: 'ooy', y: 'uy' }[x.v];
        if (glide) { o += x.v === 'a' && /[a-z]$/.test(o) ? 'ai' : glide; i += 1; } else o += V[x.v];
        if (x.nose) o += 'ⁿ';
      } else o += x.w ? 'w' : C[x.c] || x.c;
    }
    return o;
  }

  const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\s.,!?…'’"«»-]/g, '');

  const api = {
    code: 'gn',
    // Browsers have no Guaraní voice and no Guaraní speech recognition. Paraguayan Spanish is the nearest
    // they have: it is used only if the recorded audio is missing, and for the optional
    // "check my answer with the microphone".
    bcp47: 'es-PY',
    name: 'Guaraní',
    dir: 'ltr',
    // The two people in every conversation. The male voice is Meta's Guaraní voice (MMS); the female voice
    // is the same voice raised in pitch, until native recordings replace them.
    speakers: { male: 'Kalo', female: 'Arami' },
    testPhrase: "mba'éichapa! mba'éichapa reiko?",
    // Anything that is not part of a word. The apostrophe stays (the puso is a letter), and so does the
    // tilde that sits on g̃ as a mark of its own.
    notLetters: /[^A-Za-zÀ-ÖØ-öø-ÿĨĩŨũẼẽỸỹ\u0303'’]/g,
    // A word, for counting words and spotting text in the language.
    wordRe: /[A-Za-zÀ-ÖØ-öø-ÿĨĩŨũẼẽỸỹ]/,
    // One guide word per Guaraní word, syllables split by hyphens, the strong one in capitals.
    romUnit: /[^\s]+/g,
    plainReading: false,
    stripPoints: s => s,
    speechNorm: fold,
    // Where synced progress is stored. Empty: sync is off.
    syncUrl: 'https://learn-guarani-sync.businessempire767.workers.dev',

    // The guide for a whole text: each word by the rules above (marks like {ra'y|memby} stay).
    romanize(text) {
      return text.replace(/[A-Za-zÀ-ÖØ-öø-ÿĨĩŨũẼẽỸỹ\u0303’']+/g, w => guideWord(w));
    },

    // Letters › Sounds: which characters of `text` make the sound of the card `it`, so they can light up.
    part(it, text) {
      const chars = [...text], low = chars.map(c => c.toLowerCase()), on = chars.map(() => false);
      if (it.kind === 'vowel' || it.kind === 'nasal') {
        const want = it.th.toLowerCase(), nose = it.kind === 'nasal';
        const i = low.findIndex(c => (nose ? c === want : c.normalize('NFD').replace(/\u0301/g, '') === want));
        if (i >= 0) on[i] = true;
        return on;
      }
      for (const sp of [it.th, ...(it.also || [])].map(x => [...x.toLowerCase()])) {
        for (let i = 0; i + sp.length <= chars.length; i++) {
          if (!sp.every((c, k) => low[i + k] === c)) continue;
          if (it.th === 'g' && (low[i + 1] === '\u0303' || low[i - 1] === 'n')) continue;   // g̃ and ng have their own
          if (it.th === 'h' && low[i - 1] === 'c') continue;
          sp.forEach((c, k) => { on[i + k] = true; });
        }
      }
      return on;
    },

    // The Letters tab: spelling and sounds (the Latin alphabet is already known).
    letters: {
      tab: 'Sounds of the letters',
      kinds: { vowel: 'vowel', nasal: 'nose vowel', puso: 'throat catch', consonant: 'spelling' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which spelling makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} cards: the six vowels, the same six through the nose, the catch in the throat, and the spellings that sound different from English, a few new ones each round`,
      spoken: false,            // a card's name is a key word, not the letter's name: "same as" shows the spelling
      today: 'Five minutes on spelling and sounds.',
    },

    // Guaraní has no he or she and no masculine or feminine. What changes is family: a man and a woman use
    // different words for their own children, brothers and sisters. Written inline:
    //   {ra'y|memby}       the speaker's form: male | female
    //   {>ra'y|memby}      the listener's form: to a man | to a woman
    // speakerFemale / listenerFemale pick the side. The pronunciation guide uses the same marks.
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
