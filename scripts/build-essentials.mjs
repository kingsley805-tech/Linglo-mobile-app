/**
 * Builds src/data/essentials.json: the hand-written chapters of every level, after each language's first course.
 * The first level's are in scripts/courses/essentials.mjs and essentials-more.mjs (days, months, weather, colours,
 * numbers, time, questions, people, body, verbs, adjectives) and levels/a1.mjs; the levels above are in levels/a2.mjs
 * to levels/c1.mjs. Run with: npm run build:essentials
 */
import fs from 'node:fs';
import * as first from './courses/essentials.mjs';
import * as more from './courses/essentials-more.mjs';

/** The files in scripts/courses/levels, in course order. */
const LEVEL_FILES = ['a1', 'a2', 'b1', 'b2', 'c1'];

/** Two files that share one numbering: the second's words and sentences are numbered on from the first's. */
const join = (a, b) => ({
  UNITS: [...a.UNITS, ...b.UNITS], POS: [...a.POS, ...b.POS], EXAMPLES: { ...a.EXAMPLES, ...b.EXAMPLES },
  LANGS: Object.fromEntries(Object.entries(a.LANGS).map(([id, x]) => {
    const y = b.LANGS[id];
    return [id, { words: `${x.words};\n${y.words}`, sentences: `${x.sentences}\n${y.sentences}`, grammar: [...x.grammar, ...y.grammar], gloss: [x.gloss, y.gloss].filter(Boolean).join('; ') }];
  })),
});
/**
 * Every other file counts its words from 0 and its sentences from 1, and its units say their level (1 to 5; the first
 * level when left out). Here they are numbered on from the files before them.
 */
const PARTS = [join(first, more), ...(await Promise.all(LEVEL_FILES.map((f) => import(`./courses/levels/${f}.mjs`))))];
const UNITS = [];
const POS = [];
const EXAMPLES = {};
const LANGS = Object.fromEntries(Object.keys(first.LANGS).map((id) => [id, { words: [], sentences: [], grammar: [], gloss: [] }]));
let SENTENCES = 0;
for (const part of PARTS) {
  const words = POS.length;
  const sentences = SENTENCES;
  const shift = (n) => n + sentences;
  UNITS.push(...part.UNITS.map((u) => ({ level: 1, ...u })));
  POS.push(...part.POS);
  for (const [w, s] of Object.entries(part.EXAMPLES)) EXAMPLES[Number(w) + words] = shift(s);
  for (const [id, L] of Object.entries(LANGS)) {
    const x = part.LANGS[id];
    if (!x) throw new Error(`${id} is missing from a course file`);
    L.words.push(x.words.trim().replace(/;$/, ''));
    L.sentences.push(x.sentences);
    L.grammar.push(...x.grammar.map((g) => ({ ...g, examples: g.examples.map(shift), fill: Array.isArray(g.fill) ? [shift(g.fill[0]), ...g.fill.slice(1)] : g.fill })));
    if (x.gloss) L.gloss.push(x.gloss.trim().replace(/;$/, ''));
  }
  SENTENCES += part.LANGS.en.sentences.trim().split('\n').filter((l) => l.trim()).length;
}
for (const L of Object.values(LANGS)) { L.words = L.words.join(';\n'); L.sentences = L.sentences.join('\n'); L.gloss = L.gloss.join('; '); }

const fail = (m) => { throw new Error(m); };
const NBSP = '\u00a0';
const PUNCT = '¿¡.,?!…،؟。，？！';
const IDS = Object.keys(LANGS);
const COUNT = UNITS.reduce((n, u) => n + u.lessons.reduce((k, [, c]) => k + c, 0), 0);
const lines = (s) => s.trim().split('\n').map((x) => x.trim()).filter(Boolean);
const list = (s) => s.trim().split(/\s*;\s*/).filter(Boolean).map((w) => { const [text, reading] = w.split('|'); return { text: text.trim(), reading: (reading ?? text).trim() }; });
const strip = (s) => s.replace(new RegExp(`\\|[^\\s${PUNCT}]+`, 'g'), '');
/** The sentence as it is read. Chinese and Japanese are written with spaces between words in the source only. */
const plainLine = (s, lang) => (lang === 'ja' ? s.replace(/\[[^\]]*\]/g, '').replace(/ /g, '') : lang === 'zh' ? strip(s).replace(/ /g, '') : strip(s));
/** Level 1 to 5 as the course names it. */
const levelOf = (lang, n) => (lang === 'ja' ? `N${6 - n}` : ['A1', 'A2', 'B1', 'B2', 'C1'][n - 1]);

for (const [id, L] of Object.entries(LANGS)) {
  L.w = list(L.words);
  L.s = lines(L.sentences);
  if (L.w.length !== COUNT) fail(`${id}: ${L.w.length} words, not ${COUNT}`);
  if (L.s.length !== SENTENCES) fail(`${id}: ${L.s.length} sentences`);
  if (L.grammar.length !== UNITS.length) fail(`${id}: ${L.grammar.length} grammar points`);
}
if (POS.length !== COUNT) fail(`${POS.length} parts of speech`);

const l10n = (pick) => Object.fromEntries(IDS.map((id) => [id, pick(id, LANGS[id])]));
const both = ([en, es]) => (es ? { en, es } : { en });

/** Readings the main course already gives, so a word needs its reading written only once. */
async function knownReadings(lang) {
  const out = new Map();
  if (!['ko', 'zh', 'ar'].includes(lang)) return out;
  const main = (await import(`./courses/${lang}.mjs`)).default;
  for (const w of list(main.words)) out.set(w.text, w.reading);
  for (const m of `${main.sentences}`.matchAll(new RegExp(`([^\\s|${PUNCT}]+)\\|([^\\s${PUNCT}]+)`, 'g'))) out.set(m[1], m[2]);
  return out;
}

const out = {};
for (const [lang, L] of Object.entries(LANGS)) {
  const pre = `${lang}-e`;
  const romanised = ['ko', 'zh', 'ar'].includes(lang);
  const gloss = list(L.gloss.replace(/\n/g, ' ')).map(({ text, reading }) => {
    const [word, meaning] = `${text}${reading !== text ? `|${reading}` : ''}`.split('=');
    const [t, r] = word.split('|');
    return { text: t.trim(), reading: (r ?? t).trim(), meaning: meaning.trim() };
  });
  const readings = await knownReadings(lang);
  if (romanised) { for (const w of L.w) readings.set(w.text, w.reading); for (const g of gloss) readings.set(g.text, g.reading); }

  // The unit each word is taught in, for its level.
  const unitOfWord = UNITS.flatMap((u, i) => u.lessons.flatMap(([, n]) => Array(n).fill(i)));
  const vocab = L.w.map((w, i) => ({
    id: `${pre}v${i + 1}`, ...w, meaning: l10n((_, x) => x.w[i].text), pos: POS[i], level: levelOf(lang, UNITS[unitOfWord[i]].level),
    ...(EXAMPLES[i] && { example: `${pre}s${EXAMPLES[i]}` }),
  }));

  // Sentences become space-separated tokens, as in the main course; a no-break space token marks a gap between words.
  const sentences = L.s.map((line, i) => {
    const translations = l10n((id, x) => plainLine(x.s[i], id));
    if (lang === 'ja') return { id: `${pre}s${i + 1}`, jp: line, translations };
    const tokens = [];
    line.split(' ').forEach((chunk, k) => {
      const [, before, body, , reading, after] = new RegExp(`^([${PUNCT}]*)([^|${PUNCT}]+)(\\|([^${PUNCT}]+))?([${PUNCT}]*)$`).exec(chunk) ?? fail(`${lang} s${i + 1}: can't read "${chunk}"`);
      if (k && lang !== 'zh') tokens.push(NBSP);
      if (before) tokens.push(before);
      if (reading) readings.set(body, reading);
      const r = readings.get(body);
      if (romanised && !r) fail(`${lang} s${i + 1}: no reading for ${body}`);
      tokens.push(r && r !== body ? `${body}[${r.replace(/ /g, NBSP)}]` : body);
      if (after) tokens.push(after);
    });
    return { id: `${pre}s${i + 1}`, jp: tokens.join(' '), translations };
  });

  const grammar = L.grammar.map((g, i) => ({ id: `${pre}g${i + 1}`, title: g.title, level: levelOf(lang, UNITS[i].level), meaning: both(g.meaning), explanation: both(g.about), examples: g.examples.map((n) => `${pre}s${n}`), tip: both(g.tip) }));
  const fill = (g, i) => {
    const ref = `${pre}g${i + 1}`;
    if (!Array.isArray(g.fill)) {
      const n = g.examples.find((k) => plainLine(L.s[k - 1], lang) === g.fill.before + g.fill.options[0] + g.fill.after) ?? fail(`${lang} g${i + 1}: the blank fills no sentence`);
      return { type: 'fill', ...g.fill, answer: 0, translation: plainLine(LANGS.en.s[n - 1], 'en'), ref };
    }
    const [n, word, ...wrong] = g.fill;
    const text = plainLine(L.s[n - 1], lang);
    const gap = new RegExp(`(?<![\\p{L}\\p{M}\\p{N}])${word}(?![\\p{L}\\p{M}])`, 'u');
    const m = (lang === 'zh' ? new RegExp(word) : gap).exec(text) ?? fail(`${lang} g${i + 1}: no "${word}" in "${text}"`);
    return { type: 'fill', before: text.slice(0, m.index), after: text.slice(m.index + word.length), options: [word, ...wrong], answer: 0, translation: plainLine(LANGS.en.s[n - 1], 'en'), ref };
  };

  let w = 0;
  const units = UNITS.map((u, i) => {
    const id = `${pre}u${i + 1}`;
    const words = u.lessons.map(([, n]) => { const ids = vocab.slice(w, w + n).map((x) => x.id); w += n; return ids; });
    const lessons = [
      { id: `${id}-v1`, type: 'vocab', title: u.lessons[0][0], minutes: 4, vocab: words[0] },
      { id: `${id}-g1`, type: 'grammar', title: L.grammar[i].title, minutes: 5, grammar: `${pre}g${i + 1}`, exercises: [fill(L.grammar[i], i)] },
      { id: `${id}-v2`, type: 'vocab', title: u.lessons[1][0], minutes: 4, vocab: words[1] },
    ];
    return { id, day: 0, level: levelOf(lang, u.level), title: u.title, subtitle: u.subtitle, free: true, lessons: [...lessons, { id: `${id}-r`, type: 'review', title: 'Checkpoint', minutes: 5, from: lessons.map((x) => x.id) }] };
  });

  out[lang] = { units, vocab, sentences, grammar, glossary: gloss.map((g) => [g.text, g.reading, g.meaning]) };
}
fs.writeFileSync('src/data/essentials.json', JSON.stringify(out));
console.log(`essentials: ${IDS.length} languages, ${UNITS.length} chapters, ${COUNT} words each`);
