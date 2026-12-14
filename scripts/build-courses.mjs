/**
 * Builds the A1 courses from scripts/courses/*.mjs. Run with: npm run build:courses
 *
 * Every language teaches the same 72 words and 36 sentences, in the same order, so each language's list also serves as
 * the translation shown to people who read explanations in it. Grammar notes and sound charts are written per language.
 */
import fs from 'node:fs';

const IDS = ['es', 'fr', 'de', 'it', 'pt', 'ko', 'zh', 'ar', 'en'];
const langs = Object.fromEntries(await Promise.all(IDS.map(async (id) => [id, (await import(`./courses/${id}.mjs`)).default])));
const LEVEL = 'A1';

const UNITS = [
  { title: 'Hello', subtitle: 'Greet people and say who you are', words: ['First words', 'People'], example: { 0: 1, 10: 6 }, talk: 'First meeting' },
  { title: 'Food and drink', subtitle: 'Order what you like at a café', words: ['On the table', 'Eating out'], example: { 2: 10, 8: 8 }, talk: 'At the café' },
  { title: 'Shopping', subtitle: 'Numbers, prices and sizes', words: ['Numbers', 'At the shop'], example: { 5: 14, 8: 17 }, talk: 'At the shop' },
  { title: 'Home and family', subtitle: 'Talk about the people close to you', words: ['Family', 'At home'], example: { 2: 20, 6: 23 }, talk: 'Getting to know you' },
  { title: 'Around town', subtitle: 'Ask the way and get there', words: ['Places', 'Directions'], example: { 1: 25, 8: 27 }, talk: 'Finding the station' },
  { title: 'Making plans', subtitle: 'Say what you are doing and when', words: ['Time', 'Things to do'], example: { 0: 32, 7: 33 }, talk: 'Weekend plans' },
];
const WORDS = 12; // per unit, taught in two lessons
const POS = 'phrase phrase phrase phrase word word phrase phrase noun noun noun noun noun noun noun noun noun noun verb verb verb noun noun adjective number number number number number number noun noun adjective adjective adjective adjective noun noun noun noun noun noun noun noun noun noun verb verb noun noun noun noun noun noun word word adjective adjective verb noun word word word noun noun noun verb verb verb verb noun noun'.split(' ');

/** [speaker, sentence], * = the learner's line. */
const TALKS = [
  { scene: ['You meet Leo at a language exchange.', 'Conoces a Leo en un intercambio de idiomas.'], es: 'Primer encuentro', lines: 'Leo 1, You 2*, Leo 3, Leo 4, You 5*' },
  { scene: ['You are at a café. The waiter comes over.', 'Estás en una cafetería. Se acerca el camarero.'], es: 'En la cafetería', lines: 'Waiter 8, You 9*, You 7*, You 12*' },
  { scene: ['You found something you like in a small shop.', 'Has encontrado algo que te gusta en una tienda.'], es: 'En la tienda', lines: 'You 13*, Seller 14, You 16*' },
  { scene: ['Leo wants to know more about you.', 'Leo quiere saber más de ti.'], es: 'Conocerse mejor', lines: 'Leo 22, You 23*, Leo 20, You 24*, You 19*' },
  { scene: ['You stop someone in the street to ask the way.', 'Paras a alguien en la calle para preguntar el camino.'], es: 'Encontrar la estación', lines: 'You 25*, Local 26, You 28*, Local 29' },
  { scene: ['Leo calls to see if you are free.', 'Leo llama para ver si estás libre.'], es: 'Planes para el fin de semana', lines: 'Leo 31, You 32*, Leo 34, You 35*, Leo 36' },
];

const fail = (m) => { throw new Error(m); };
const NBSP = ' ';
const PUNCT = '¿¡.,?!…،؟。，？！';
const strip = (s) => s.replace(new RegExp(`\\|[^\\s${PUNCT}]+`, 'g'), '');
/** Plain text of an authored line. Chinese is written with spaces between words in the source only. */
const plainLine = (s, lang) => (lang === 'zh' ? strip(s).replace(/ /g, '') : strip(s));
const lines = (s) => s.trim().split('\n').map((x) => x.trim()).filter(Boolean);
const list = (s) => s.trim().split(/\s*;\s*/).filter(Boolean).map((w) => { const [text, reading] = w.split('|'); return { text, reading: reading ?? text }; });

for (const [id, l] of Object.entries(langs)) {
  l.w = list(l.words);
  l.s = lines(l.sentences);
  if (l.w.length !== UNITS.length * WORDS) fail(`${id}: ${l.w.length} words`);
  if (l.s.length !== 36) fail(`${id}: ${l.s.length} sentences`);
  if (l.grammar.length !== UNITS.length) fail(`${id}: ${l.grammar.length} grammar points`);
  const dup = l.w.map((w) => w.text.toLowerCase()).filter((t, i, a) => a.indexOf(t) !== i);
  if (dup.length) fail(`${id}: repeated words ${dup}`);
}
if (POS.length !== UNITS.length * WORDS) fail(`${POS.length} parts of speech`);

const l10n = (pick) => Object.fromEntries(['en', ...IDS.filter((x) => x !== 'en')].map((id) => [id, pick(id, langs[id])]));
const both = ([en, es]) => (es ? { en, es } : { en });
const meaning = (m) => (typeof m === 'string' ? { en: m } : both(m));

const summary = [];
for (const [lang, L] of Object.entries(langs)) {
  const romanised = ['ko', 'zh', 'ar'].includes(lang);
  const readings = new Map(romanised ? L.w.map((w) => [w.text, w.reading]) : []);
  const vocab = L.w.map((w, i) => {
    const at = UNITS[Math.floor(i / WORDS)].example[i % WORDS];
    return { id: `${lang}-v${i + 1}`, ...w, meaning: l10n((_, x) => x.w[i].text), pos: POS[i], level: LEVEL, ...(at && !L.noExample?.includes(i + 1) && { example: `${lang}-s${at}` }) };
  });

  // Sentences become space-separated tokens; a no-break space token marks a real gap between words.
  const words = []; // words of each sentence
  const sentences = L.s.map((line, i) => {
    const tokens = [];
    words.push([]);
    line.split(' ').forEach((chunk, k) => {
      const [, pre, body, , reading, post] = new RegExp(`^([${PUNCT}]*)([^|${PUNCT}]+)(\\|([^${PUNCT}]+))?([${PUNCT}]*)$`).exec(chunk) ?? fail(`${lang} s${i + 1}: can't read "${chunk}"`);
      if (k && lang !== 'zh') tokens.push(NBSP);
      if (pre) tokens.push(pre);
      if (reading) readings.set(body, reading);
      const r = readings.get(body);
      if (romanised && !r) fail(`${lang} s${i + 1}: no reading for ${body}`);
      tokens.push(r && r !== body ? `${body}[${r.replace(/ /g, NBSP)}]` : body);
      words.at(-1).push(body);
      if (post) tokens.push(post);
    });
    return { id: `${lang}-s${i + 1}`, jp: tokens.join(' '), translations: l10n((id, x) => plainLine(x.s[i], id)) };
  });

  const grammar = L.grammar.map((g, i) => ({ id: `${lang}-g${i + 1}`, title: g.title, level: LEVEL, meaning: both(g.meaning), explanation: both(g.about), examples: g.examples.map((n) => `${lang}-s${n}`), tip: both(g.tip) }));
  const fill = (g, i) => {
    const [n, word, ...wrong] = g.fill;
    const text = plainLine(L.s[n - 1], lang);
    const gap = new RegExp(`(?<![\\p{L}\\p{M}])${word}(?![\\p{L}\\p{M}])`, 'u');
    const m = (lang === 'zh' ? new RegExp(word) : gap).exec(text) ?? fail(`${lang} g${i + 1}: no "${word}" in "${text}"`);
    return { type: 'fill', before: text.slice(0, m.index), after: text.slice(m.index + word.length), options: [word, ...wrong], answer: 0, translation: plainLine(langs.en.s[n - 1], 'en'), ref: `${lang}-g${i + 1}` };
  };

  const dialogues = TALKS.map((t, i) => ({
    id: `${lang}-d${i + 1}`, title: { en: UNITS[i].talk, es: t.es }, scene: both(t.scene),
    lines: t.lines.split(', ').map((x) => { const [speaker, n] = x.split(' '); return { speaker, sentence: `${lang}-s${parseInt(n)}`, ...(n.endsWith('*') && { yourTurn: true }) }; }),
  }));

  // The alphabet, for languages that use the Latin one: every letter, read out by name.
  const letterNames = new Map((L.letters ?? '').split(';').filter((x) => x.trim()).map((x) => { const [, letter, name] = /^(\S+) (.+)$/.exec(x.trim()); return [letter, name]; }));
  // English voices read a capital letter as its name, and would mangle the spelled-out names.
  const sayLetter = (letter) => (lang === 'en' ? letter : letterNames.get(letter));
  /** A letter or letter group read out: its name, or the names of its letters. */
  const spellOut = (text) => L.spell?.[text] ?? ([...text.toUpperCase()].every((x) => letterNames.has(x)) ? [...text.toUpperCase()].map(sayLetter).join(', ') : '');
  const bare = (s) => (lang === 'de' || /ñ/i.test(s) ? s : s.normalize('NFD').replace(/\p{M}/gu, '')).toUpperCase();
  // How each name sounds, in IPA. Every letter needs one, and only letters have one.
  const ipa = new Map((L.ipa ?? '').split(';').filter((x) => x.trim()).map((x) => { const [, letter, sound] = /^(\S+) (.+)$/.exec(x.trim()); return [letter, sound]; }));
  const ipaWrong = [...[...letterNames.keys()].filter((x) => L.ipa && !ipa.has(x)), ...[...ipa.keys()].filter((x) => !letterNames.has(x))];
  if (ipaWrong.length) fail(`${lang} ipa: ${ipaWrong.join(' ')} missing or not a letter`);
  const LETTER_COLUMNS = 5;
  const letters = [...letterNames].map(([letter, name], k) => {
    const word = vocab.find((v) => bare(v.text).startsWith(letter));
    return {
      id: `${lang}-l-${letter.toLowerCase()}`, script: L.chart.id, text: letter, romaji: name, ...(ipa.has(letter) && { ipa: ipa.get(letter) }), say: sayLetter(letter), group: 'letters', row: `l${Math.floor(k / LETTER_COLUMNS)}`, col: k % LETTER_COLUMNS,
      mnemonic: { en: `This letter is called “${name}”.`, es: `Esta letra se llama «${name}».` }, similar: [], examples: word ? [{ text: word.text, romaji: word.text, en: word.meaning }] : [], glyphs: [],
    };
  });

  // Sound chart. Each chunk is one lesson; the chart itself is a grid of four.
  const scriptId = L.chart.id;
  const characters = [];
  const soundLessons = L.chart.chunks.map((chunk, n) => {
    const cells = lines(chunk).map((x) => x.split(/\s*;\s*/));
    const rows = [...new Set(cells.map((cell, k) => {
      const [text, romaji, say, hint, ex, exReading, exMeaning, hintEs, exEs] = cell;
      if (cell.length < 7) fail(`${lang} chart: ${cell}`);
      const row = `${n + 1}-${Math.floor(k / 4) + 1}`;
      characters.push({ id: `${lang}-c${characters.length + 1}`, script: scriptId, text, romaji, say: spellOut(text) || say || ex, group: 'basic', row, col: k % 4, mnemonic: hintEs ? { en: hint, es: hintEs } : hint, similar: [], examples: [{ text: ex, romaji: exReading || ex, en: exEs ? { en: exMeaning, es: exEs } : exMeaning }], glyphs: [] });
      return row;
    }))];
    return { id: `${lang}-u1-a${n + 1}`, type: 'alphabet', title: cells.slice(0, 5).map((x) => x[0]).join(' '), minutes: 4, script: scriptId, rows };
  });

  const units = UNITS.map((u, i) => {
    const id = `${lang}-u${i + 1}`;
    const v = vocab.slice(i * WORDS, (i + 1) * WORDS).map((x) => x.id);
    const lessons = [
      ...(i ? [] : soundLessons),
      { id: `${id}-v1`, type: 'vocab', title: u.words[0], minutes: 4, vocab: v.slice(0, 6) },
      { id: `${id}-g1`, type: 'grammar', title: L.grammar[i].title, minutes: 5, grammar: `${lang}-g${i + 1}`, exercises: [fill(L.grammar[i], i)] },
      { id: `${id}-v2`, type: 'vocab', title: u.words[1], minutes: 4, vocab: v.slice(6) },
      { id: `${id}-c1`, type: 'conversation', title: u.talk, minutes: 4, dialogue: `${lang}-d${i + 1}` },
    ];
    return { id, day: i + 1, level: LEVEL, title: u.title, subtitle: u.subtitle, free: true, lessons: [...lessons, { id: `${id}-r`, type: 'review', title: `Checkpoint ${i + 1}`, minutes: 5, from: lessons.map((x) => x.id) }] };
  });

  const glossary = Object.fromEntries(list(L.gloss.replace(/\n/g, ' ')).map(({ text }) => text.split('=').map((x) => x.trim())));
  const taught = new Set([...vocab.map((x) => x.text.toLowerCase()), ...Object.keys(glossary).map((x) => x.toLowerCase())]);
  const missing = [...new Set(words.flat().filter((x) => !taught.has(x.toLowerCase())))];
  if (missing.length) fail(`${lang}: no meaning for ${missing.join(' ')}`);

  fs.writeFileSync(`src/data/courses/${lang}.json`, JSON.stringify({
    course: { id: `${lang}-a1`, language: lang, title: L.title, units, grammar, vocab, sentences, dialogues },
    scripts: [{
      id: scriptId, name: letters.length ? 'Alphabet' : L.chart.name, sample: letters.length ? 'Aa' : L.chart.sample,
      groups: [...(letters.length ? [{ id: 'letters', label: 'Letters', columns: LETTER_COLUMNS }] : []), { id: 'basic', label: letters.length ? 'Special sounds' : 'Basic', columns: 4 }],
      characters: [...characters, ...letters],
    }],
    glossary: Object.entries(glossary).map(([text, en]) => [text, readings.get(text) ?? text, en]),
  }));
  summary.push(`${lang} ${units.reduce((n, u) => n + u.lessons.length, 0)} lessons`);
}
console.log(summary.join(', '));
