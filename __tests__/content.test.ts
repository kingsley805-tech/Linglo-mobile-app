import { explainLanguages, getCourse, getDialogue, getGrammar, getKanji, getLesson, getScripts, getSentence, getVocab, languageById, languages, lookup, startLanguage, unspaced } from '@/data';
import { getBlends } from '@/data/blends';
import { courseLevels } from '@/data/syllabus';
import es from '@/i18n/es.json';
import { buildLesson } from '@/features/lesson/build';
import { buildCheckpoint, buildTopic, topicCards } from '@/features/lesson/topic';
import { scenarios } from '@/features/tutor/context';
import { parseAnnotated, plain, tokenize } from '@/lib/tokenizer';

jest.mock('@/stores/srs', () => ({}));
jest.mock('@/stores/progress', () => ({}));
jest.mock('@/stores/settings', () => ({ useSettings: { getState: () => ({ nativeLang: 'en' }) } }));

/** Lessons written by the server when first opened. */
const isAiLesson = (id: string) => !!getLesson(id)?.unit.lessons[0].topic;
const ids = languages.map((l) => l.id);
/** Scripts a language's own text must be written in. */
const SCRIPT: Record<string, RegExp> = { ja: /[ぁ-んァ-ヶ一-鿿]/, zh: /[一-鿿]/, ko: /[가-힣ㄱ-ㅣ]/, ar: /[\u0600-\u06ff]/ };

test('every listed language can be started', () => {
  expect(ids).toEqual(['ja', 'ko', 'es', 'fr', 'de', 'zh', 'it', 'pt', 'ar', 'en']);
  for (const l of languages) expect([l.id, l.levels.length, startLanguage(l.id, 'en').level]).toEqual([l.id, 5, l.levels[0]]);
});
test('a language is never explained in itself', () => {
  for (const l of languages) {
    for (const n of ['en', 'es', 'hi']) {
      const s = startLanguage(l.id, n);
      expect(s.nativeLang).not.toBe(l.id);
      expect(explainLanguages(l.id).map((x) => x.id)).toContain(s.nativeLang);
    }
  }
  // Without a translation the English course would ask what "hello" means and offer "hello".
  for (const n of explainLanguages('en')) for (const v of getCourse('en').vocab) expect(v.meaning[n.id]).toBeTruthy();
});
test('no two courses share an id', () => {
  const all = languages.flatMap((l) => { const c = getCourse(l.id); return [...c.vocab, ...c.sentences, ...c.grammar, ...c.dialogues, ...c.units, ...c.units.flatMap((u) => u.lessons), ...getScripts(l.id).flatMap((s) => s.characters)].map((x) => x.id); });
  expect(all.filter((x, i) => all.indexOf(x) !== i)).toEqual([]);
});
test('role-play scenes open in every language', () => {
  for (const s of scenarios) for (const id of ids) expect([id, SCRIPT[id]?.test(s.opener[id]) ?? !!s.opener[id]]).toEqual([id, true]);
});
test('the dictionary keeps languages apart', () => {
  expect(lookup('pan', 'es')?.meaning).toBe('bread');
  expect(lookup('pan', 'it')).toBeUndefined();
  expect(lookup('Hola', 'es')?.meaning).toBe('hello');
});

describe.each(ids)('%s', (lang) => {
  const course = getCourse(lang);
  const lessons = course.units.flatMap((u) => u.lessons);

  test('every reference points at something', () => {
    const broken: string[] = [];
    const need = (ok: unknown, where: string) => { if (!ok) broken.push(where); };
    for (const l of lessons) {
      if (l.grammar) need(getGrammar(l.grammar), `${l.id} ${l.grammar}`);
      if (l.dialogue) need(getDialogue(l.dialogue), `${l.id} ${l.dialogue}`);
      for (const v of l.vocab ?? []) need(getVocab(v), `${l.id} ${v}`);
      for (const k of l.kanji ?? []) need(getKanji(k), `${l.id} ${k}`);
      for (const f of l.from ?? []) need(getLesson(f), `${l.id} ${f}`);
    }
    for (const g of course.grammar) for (const s of g.examples) need(getSentence(s), `${g.id} ${s}`);
    for (const d of course.dialogues) for (const x of d.lines) need(getSentence(x.sentence), `${d.id} ${x.sentence}`);
    for (const v of course.vocab) if (v.example) need(getSentence(v.example), `${v.id} ${v.example}`);
    expect(broken).toEqual([]);
  });
  test('its text is in its own script', () => {
    const re = SCRIPT[lang];
    const bad = [...course.vocab.map((v) => v.text), ...course.sentences.map((s) => plain(s.jp))].filter((x) => (re ? !re.test(x) : Object.values(SCRIPT).some((r) => r.test(x))));
    expect(bad).toEqual([]);
    expect(languageById(lang).locale.startsWith(`${lang}-`)).toBe(true);
  });
  test('an example sentence contains the word it illustrates', () => {
    // Verbs and adjectives change form, so compare from the first character.
    const wrong = course.vocab.filter((v) => v.example && !plain(getSentence(v.example)!.jp).toLowerCase().includes(v.text[0].toLowerCase())).map((v) => v.id);
    expect(wrong).toEqual([]);
  });
  test('every fill-in-the-blank completes a sentence the course teaches', () => {
    const known = new Set(course.sentences.map((s) => plain(s.jp)));
    const bad = lessons.flatMap((l) => l.exercises ?? []).flatMap((e) => (e.type === 'fill' && !known.has(e.before + e.options[e.answer] + e.after) ? [e.before + e.options[e.answer] + e.after] : []));
    expect(bad).toEqual([]);
  });
  test('every word in a sentence is in the dictionary, however it is split up', () => {
    const missing = new Set(course.sentences.flatMap((s) => parseAnnotated(s.jp).filter((t) => t.isWord && !lookup(t.text, lang)).map((t) => t.text)));
    expect([...missing]).toEqual([]);
    if (!unspaced(lang)) expect(course.sentences.filter((s) => plain(s.jp) !== tokenize(plain(s.jp), lang).map((t) => t.text).join(''))).toEqual([]);
  });
  test.each(lang === 'es' ? ['en'] : lang === 'en' ? ['es'] : ['en', 'es'])('every lesson builds in %s', (native) => {
    const hasNative = (t: Partial<Record<string, string>>) => !!t[native];
    expect([...course.vocab.map((v) => v.meaning), ...course.sentences.map((s) => s.translations), ...course.grammar.flatMap((g) => [g.meaning, g.explanation, g.tip])].every(hasNative)).toBe(true);
    for (const l of lessons.filter((x) => !isAiLesson(x.id))) {
      const steps = buildLesson(l, lang, native);
      expect([l.id, steps.length >= 4]).toEqual([l.id, true]);
      for (const e of steps) if ('options' in e) expect([l.id, new Set(e.options.map((o) => (typeof o === 'string' ? o : o.text))).size >= 2, e.answer >= 0]).toEqual([l.id, true, true]);
    }
  });
});

test.each(['es', 'fr', 'de', 'it', 'pt', 'en'])('%s has the whole alphabet, and everything in its chart is read out', (id) => {
  const [script] = getScripts(id);
  expect(script.groups[0].id).toBe('letters');
  const letters = script.characters.filter((c) => c.group === 'letters').map((c) => c.text);
  expect(letters).toEqual(expect.arrayContaining([...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']));
  expect(script.characters.every((c) => c.say)).toBe(true);
  // The speaker says the letter alone, never the example word as well.
  for (const c of script.characters) for (const x of c.examples) expect(c.say).not.toContain(`. ${x.text}`);
  // Each letter shows how its name sounds; nothing else in the chart claims to.
  for (const c of script.characters) expect(!!c.ipa?.trim()).toBe(c.group === 'letters');
});

test.each(['es', 'fr', 'de', 'it', 'pt', 'en', 'ja', 'ko', 'zh'])('%s has words to blend, each split into parts that rebuild it', (id) => {
  const words = getBlends(id);
  expect(words.length).toBeGreaterThanOrEqual(5);
  for (const w of words) {
    expect(w.parts.length).toBeGreaterThan(1);
    expect(w.parts.every((p) => p.trim() === p && p.length > 0)).toBe(true);
    if (w.readings) expect(w.readings.length).toBe(w.parts.length);
    expect(w.meaning.en && w.meaning.es).toBeTruthy();
  }
  // Scripts that need it are read out in romanisation; Latin ones never are.
  expect(words.every((w) => !!w.readings)).toBe(['ja', 'ko', 'zh'].includes(id));
});

test('every level has chapters, each ending in a checkpoint, and is named in both app languages', () => {
  const spanish = es as Record<string, string>;
  for (const id of ids) for (const l of courseLevels(id)) {
    const units = getCourse(id).units.filter((u) => u.level === l.level);
    expect([id, l.level, units.length > 0]).toEqual([id, l.level, true]);
    expect([l.name, l.about].filter((x) => !spanish[x])).toEqual([]);
    if (!l.ai) continue;
    for (const u of units) {
      expect(u.lessons.at(-1)!.from).toEqual(u.lessons.slice(0, -1).map((x) => x.id));
      // A grammar lesson is named by a phrase in the language being learned, which stays as it is.
      expect([u.title, u.subtitle, ...u.lessons.filter((x) => x.type !== 'grammar').map((x) => x.title)].filter((x) => !spanish[x])).toEqual([]);
    }
  }
});
test('an AI-written lesson becomes playable exercises, with the right answers marked', () => {
  const pack = {
    words: ['uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis'].map((text, i) => ({ text, reading: '', meaning: `m${i}` })),
    note: { title: 'T', text: 'N' },
    sentences: [0, 1, 2, 3].map((i) => ({ text: `a b ${i}`, reading: '', translation: `tr${i}`, words: i === 2 ? [] : ['a', 'b', `${i}`] })),
    blanks: [{ before: 'x ', after: ' z', options: ['right', 'w1', 'w2'], translation: 'tr' }],
  };
  const steps = buildTopic(pack);
  expect(new Set(steps.map((s) => s.type))).toEqual(new Set(['flash', 'mcq', 'listen', 'match', 'note', 'build', 'speak', 'fill']));
  for (const s of steps) {
    if (s.type === 'fill') expect(s.options[s.answer]).toBe('right');
    if (s.type === 'mcq') expect(s.options[s.answer].text).toBe(pack.words.find((w) => w.text === s.target)!.meaning);
    if (s.type === 'build') expect(s.tiles).toEqual(expect.arrayContaining(s.answer));
  }
  const check = buildCheckpoint([pack, pack]);
  expect(check.length).toBe(14);
  expect(check.some((s) => s.type === 'flash' || s.type === 'note')).toBe(false);
  expect(topicCards(pack, 'x', 'es', 'A2').map((c) => c.id)).toEqual([0, 1, 2, 3, 4, 5].map((i) => `word:x:${i}`));
});
