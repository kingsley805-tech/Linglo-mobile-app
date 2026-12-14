/** Turns lesson definitions into an ordered list of exercises. Content authors only list what a lesson teaches. */
import { charsForLesson, getChar, getDialogue, getGrammar, getKanji, getLesson, getSentence, getScripts, getVocab, getCourse, languageById, spoken, localizeEnglish, kanjiItems, pickL10n } from '@/data';
import { parseAnnotated, plain, readingOf } from '@/lib/tokenizer';
import { sampleN, shuffle } from '@/lib/text';
import { useSettings } from '@/stores/settings';
import type { CardInit } from '@/stores/srs';
import type { Character, Exercise, Lesson, Option, SRSCard, VocabItem } from '@/types';

const REVIEW_LENGTH = 14;
/** Exercises that teach rather than test. They never appear in reviews and don't count toward accuracy. */
export const PASSIVE: ReadonlySet<Exercise['type']> = new Set(['explain', 'showChar', 'flash', 'dialogue', 'kanji', 'note']);

function choices(correct: string, pool: string[], speak = false, n = 4): { options: Option[]; answer: number } {
  const wrong = sampleN([...new Set(pool)].filter((p) => p !== correct), n - 1);
  const all = shuffle([correct, ...wrong]);
  return { options: all.map((text) => (speak ? { text, speak: text } : { text })), answer: all.indexOf(correct) };
}
/** Letters are spoken by name or through an example word, so their options need that instead of the letter. */
const sayAloud = (q: { options: Option[]; answer: number }, pool: Character[]) => ({ ...q, options: q.options.map((o) => ({ ...o, speak: pool.find((c) => c.text === o.text)?.say ?? o.text })) });

/** Authored exercises list the right option first for readability, so shuffle before showing them. */
function shuffled(ex: Exercise, native: string): Exercise {
  if (ex.type === 'mcq' || ex.type === 'listen') {
    const right = ex.options[ex.answer];
    const options = shuffle(ex.options);
    return { ...ex, options, answer: options.indexOf(right) };
  }
  if (ex.type === 'fill') {
    const right = ex.options[ex.answer];
    const options = shuffle(ex.options);
    return { ...ex, options, answer: options.indexOf(right), translation: localizeEnglish(ex.translation, native) };
  }
  return ex;
}

// ---------- Characters ----------
/** Distractors that sound different from `c`, look-alikes first. */
const charPool = (c: Character, all: Character[]) => {
  const ok = all.filter((x) => x.romaji !== c.romaji);
  return [...ok.filter((x) => c.similar.includes(x.text)), ...shuffle(ok.filter((x) => x.group === c.group && !c.similar.includes(x.text)))].slice(0, 6);
};
const all = (lang: string, script: string) => getScripts(lang).find((s) => s.id === script)?.characters ?? [];

const hint = (c: Character) => pickL10n(c.mnemonic, useSettings.getState().nativeLang);

export const charEx = {
  listen: (c: Character, lang: string): Exercise => ({ type: 'listen', audio: c.say ?? c.text, prompt: 'Which character do you hear?', ...choices(c.text, charPool(c, all(lang, c.script)).map((x) => x.text)), ref: c.id }),
  toRomaji: (c: Character, lang: string): Exercise => ({ type: 'mcq', prompt: 'How do you read this?', target: c.text, ...choices(c.romaji, charPool(c, all(lang, c.script)).map((x) => x.romaji)), ref: c.id, tip: hint(c) }),
  fromRomaji: (c: Character, lang: string): Exercise => ({ type: 'mcq', prompt: `Which one is "${c.romaji}"?`, ...sayAloud(choices(c.text, charPool(c, all(lang, c.script)).map((x) => x.text)), all(lang, c.script)), ref: c.id, tip: hint(c) }),
  draw: (c: Character): Exercise => ({ type: 'trace', charId: c.id, blind: true, ref: c.id }),
};

/** show → hear → trace → quiz. Long groups trace only a few so the lesson stays short. */
export function buildCharacters(chars: Character[], lang: string): Exercise[] {
  const out: Exercise[] = [];
  const traceAll = chars.length <= 5;
  for (const c of chars) {
    out.push({ type: 'showChar', charId: c.id, ref: c.id });
    if (traceAll && c.glyphs.length) out.push({ type: 'trace', charId: c.id });
  }
  const quiz = chars.length <= 6 ? chars : sampleN(chars, 8);
  out.push(...shuffle(quiz).map((c) => charEx.listen(c, lang)));
  const unique = [...new Map(chars.map((c) => [c.romaji, c])).values()];
  if (unique.length >= 3) out.push({ type: 'match', pairs: sampleN(unique, 5).map((c) => ({ left: c.text, right: c.romaji })) });
  out.push(...shuffle(quiz).map((c, i) => (i % 2 ? charEx.fromRomaji(c, lang) : charEx.toRomaji(c, lang))));
  return out;
}

// ---------- Vocabulary ----------
const vocabMeaning = (v: VocabItem, pool: VocabItem[], native: string): Exercise => ({ type: 'mcq', prompt: 'What does this mean?', target: v.text, say: v.text, ...choices(pickL10n(v.meaning, native), pool.map((x) => pickL10n(x.meaning, native))), ref: v.id });
const vocabListen = (v: VocabItem, pool: VocabItem[], native: string): Exercise => ({ type: 'listen', audio: v.text, prompt: 'What do you hear?', ...choices(v.text, pool.map((x) => x.text)), ref: v.id, tip: `${v.text} = ${pickL10n(v.meaning, native)}` });

function buildVocab(ids: string[], lang: string, native: string): Exercise[] {
  const items = ids.map(getVocab).filter((v): v is VocabItem => !!v);
  const pool = [...items, ...getCourse(lang).vocab];
  const out: Exercise[] = [];
  for (let i = 0; i < items.length; i += 3) {
    const part = items.slice(i, i + 3);
    out.push(...part.map((v): Exercise => ({ type: 'flash', front: v.text, reading: v.reading, back: pickL10n(v.meaning, native), ref: v.id })));
    out.push(...shuffle(part).map((v, k) => (k % 2 ? vocabListen(v, pool, native) : vocabMeaning(v, pool, native))));
  }
  out.push({ type: 'match', pairs: sampleN(items, 5).map((v) => ({ left: v.text, right: pickL10n(v.meaning, native) })) });
  const [a, b] = sampleN(items, 2);
  out.push({ type: 'listenType', audio: a.text, accept: [...new Set([a.text, a.reading])], ref: a.id, hint: pickL10n(a.meaning, native) });
  if (b) out.push({ type: 'speak', text: b.text, reading: b.reading, translation: pickL10n(b.meaning, native), ref: b.id });
  const ex = items.map((v) => v.example).find((e): e is string => !!e);
  if (ex) out.push(...sentenceDrill(ex, lang, native));
  return out;
}

// ---------- Sentences ----------
function sentenceDrill(id: string, lang: string, native: string, kinds: ('build' | 'listen' | 'speak')[] = ['build']): Exercise[] {
  const s = getSentence(id);
  if (!s) return [];
  const text = plain(s.jp);
  const meaning = pickL10n(s.translations, native);
  const others = getCourse(lang).sentences.filter((x) => x.id !== id);
  const words = parseAnnotated(s.jp).filter((t) => t.isWord).map((t) => t.text);
  return kinds.map((k): Exercise => {
    if (k === 'listen') return { type: 'listen', audio: text, prompt: 'What does this mean?', ...choices(meaning, others.map((o) => pickL10n(o.translations, native)), false, 3) };
    if (k === 'speak' || words.length < 2) return { type: 'speak', text, reading: readingOf(s.jp), translation: meaning };
    const extra = sampleN([...new Set(others.flatMap((o) => parseAnnotated(o.jp).filter((t) => t.isWord).map((t) => t.text)))].filter((w) => !words.includes(w)), 2);
    return { type: 'build', prompt: meaning, answer: words, tiles: shuffle([...words, ...extra]) };
  });
}

function buildGrammar(l: Lesson, lang: string, native: string): Exercise[] {
  const g = getGrammar(l.grammar ?? '');
  if (!g) return [];
  const tip = pickL10n(g.tip, native);
  const [a, b, c] = g.examples;
  const steps: Exercise[] = [
    { type: 'explain', grammarId: g.id, ref: g.id },
    ...(l.exercises ?? []).map((e) => shuffled(e, native)),
    ...sentenceDrill(a, lang, native, ['build']),
    ...(b ? sentenceDrill(b, lang, native, ['listen', 'build']) : []),
    ...(c ? sentenceDrill(c, lang, native, ['speak']) : []),
  ];
  return steps.map((e) => ({ ...e, tip: e.tip ?? tip, ref: e.ref ?? g.id }));
}

function buildDialogue(id: string, lang: string, native: string): Exercise[] {
  const d = getDialogue(id);
  if (!d) return [];
  const lines = sampleN(d.lines, 3).map((x) => x.sentence);
  return [{ type: 'dialogue', dialogueId: id }, ...lines.flatMap((s, i) => sentenceDrill(s, lang, native, [i === 1 ? 'build' : 'listen']))];
}

function buildKanji(ids: string[], native: string): Exercise[] {
  const ks = ids.flatMap((id) => getKanji(id) ?? []);
  const readings = kanjiItems.flatMap((k) => k.compounds.map((c) => c.reading));
  const out: Exercise[] = ks.map((k) => ({ type: 'kanji', kanjiId: k.id, ref: k.id }));
  for (const k of shuffle(ks)) {
    out.push({ type: 'mcq', prompt: 'What does this kanji mean?', target: k.text, ...choices(pickL10n(k.meaning, native), kanjiItems.map((x) => pickL10n(x.meaning, native))), ref: k.id });
    const c = sampleN(k.compounds, 1)[0];
    out.push({ type: 'mcq', prompt: 'How do you read this?', target: c.text, ...choices(c.reading, readings), ref: k.id, tip: `${c.text} (${c.reading}) = ${c.en}` });
  }
  if (ks.length >= 3) out.push({ type: 'match', pairs: ks.map((k) => ({ left: k.text, right: pickL10n(k.meaning, native) })) });
  return out;
}

export function buildLesson(l: Lesson, lang: string, native: string): Exercise[] {
  switch (l.type) {
    case 'alphabet': return buildCharacters(charsForLesson(l, lang), lang);
    case 'vocab': return buildVocab(l.vocab ?? [], lang, native);
    case 'grammar':
    case 'politeness': return buildGrammar(l, lang, native);
    case 'conversation': return buildDialogue(l.dialogue ?? '', lang, native);
    case 'kanji': return buildKanji(l.kanji ?? [], native);
    case 'topic': return []; // written by AI: see topic.ts
    case 'review': {
      const pool = (l.from ?? []).flatMap((id) => { const x = getLesson(id); return x ? buildLesson(x.lesson, lang, native) : []; });
      return sampleN(pool.filter((e) => !PASSIVE.has(e.type) && e.type !== 'trace'), REVIEW_LENGTH);
    }
  }
}

// ---------- What a lesson adds to spaced repetition ----------
export const charCard = (c: Character, lang: string): CardInit => ({ id: `char:${c.id}`, kind: 'char', lang, level: languageById(lang).levels[0], front: c.text, reading: c.romaji, back: c.romaji });

export function cardsForLesson(l: Lesson, lang: string, native: string): CardInit[] {
  if (l.type === 'alphabet') return charsForLesson(l, lang).map((c) => charCard(c, lang));
  if (l.type === 'vocab') return (l.vocab ?? []).flatMap((id) => { const v = getVocab(id); return v ? [{ id: `word:${v.id}`, kind: 'word' as const, lang, level: v.level, front: v.text, reading: v.reading, back: pickL10n(v.meaning, native) }] : []; });
  if (l.type === 'kanji') return (l.kanji ?? []).flatMap((id) => { const k = getKanji(id); return k ? [{ id: `kanji:${k.id}`, kind: 'kanji' as const, lang, level: k.level, front: k.text, reading: `${k.on}・${k.kun}`, back: pickL10n(k.meaning, native) }] : []; });
  const g = l.grammar ? getGrammar(l.grammar) : undefined;
  return g ? [{ id: `grammar:${g.id}`, kind: 'grammar', lang, level: g.level, front: g.title, reading: '', back: pickL10n(g.meaning, native) }] : [];
}

// ---------- Drills built from review cards ----------
export function listeningDrill(cards: SRSCard[]): Exercise[] {
  const usable = cards.filter((c) => c.kind === 'word' || c.kind === 'char');
  return sampleN(usable, 12).map((c) => ({ type: 'listen', audio: c.kind === 'char' ? spoken(c.id.slice(5), c.front) : c.front, prompt: 'What do you hear?', ...choices(c.front, usable.filter((x) => x.kind === c.kind && x.reading !== c.reading).map((x) => x.front)), tip: `${c.front} = ${c.back}`, ref: c.kind === 'char' ? c.id.slice(5) : undefined }));
}
export const speakingDrill = (cards: SRSCard[]): Exercise[] =>
  sampleN(cards.filter((c) => c.kind === 'word'), 10).map((c) => ({ type: 'speak', text: c.front, reading: c.reading, translation: c.back }));

/** Is this ref a character? Used to update chart mastery. */
export const isCharRef = (ref?: string) => !!ref && !!getChar(ref);
