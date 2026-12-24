// Guaraní has no tones, so the engine's tone tools (from the Thai course) stay switched off. What is used
// here is SOUNDS, the pairs for Listen › Tricky sounds: words that differ in one sound, and KINDS, their labels.
//   { key, kind, title, words: [[Guaraní, guide, meaning], ...] }
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');
  const W = (th, en) => [th, LANG.romanize(th), en];
  const SOUNDS = [
    { key: 'nose-1', kind: 'nose', title: 'mouth or nose', words: [W('tupa', 'bed'), W('Tupã', 'God')] },
    { key: 'nose-2', kind: 'nose', title: 'mouth or nose', words: [W('pyta', 'heel'), W('pytã', 'red')] },
    { key: 'nose-3', kind: 'nose', title: 'mouth or nose', words: [W('kua', 'hole'), W('kuã', 'finger')] },
    { key: 'nose-4', kind: 'nose', title: 'mouth or nose', words: [W('piri', 'reed mat'), W('pirĩ', 'shiver')] },
    { key: 'nose-5', kind: 'nose', title: 'mouth or nose', words: [W('oke', 'he sleeps'), W('okẽ', 'door')] },
    { key: 'nose-6', kind: 'nose', title: 'mouth or nose', words: [W('aka', 'quarrel'), W('akã', 'head')] },
    { key: 'puso-1', kind: 'puso', title: 'with or without the catch', words: [W('ou', 'he comes'), W('o\'u', 'he eats it, he drinks it')] },
    { key: 'puso-2', kind: 'puso', title: 'with or without the catch', words: [W('poi', 'to let go'), W('po\'i', 'thin')] },
    { key: 'puso-3', kind: 'puso', title: 'with or without the catch', words: [W('ai', 'sore'), W('a\'i', 'little, poor thing')] },
    { key: 'y-1', kind: 'y', title: 'y or i, y or u', words: [W('sy', 'mother'), W('su', 'thousand')] },
    { key: 'y-2', kind: 'y', title: 'y or i, y or u', words: [W('ry', 'juice of'), W('ru', 'father of')] },
    { key: 'y-3', kind: 'y', title: 'y or i, y or u', words: [W('pyta', 'heel'), W('pita', 'to smoke')] },
    { key: 'y-4', kind: 'y', title: 'y or i, y or u', words: [W('ky\'a', 'dirty'), W('ku\'a', 'waist')] },
    { key: 'stress-1', kind: 'stress', title: 'which part is strong', words: [W('ápe', 'here'), W('ape', 'back, shell')] },
  ];
  const KINDS = { nose: 'Mouth or nose', puso: 'The puso', y: 'The special y', stress: 'Strong part' };
  const api = {
    check: () => null,
    SOUNDS, KINDS,
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, CONTRASTS: [], CHANGES: [],
    CHART: { heads: [], rows: {}, cols: [] },
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
