/** Turns an AI-written lesson into exercises. */
import { sampleN, shuffle } from '@/lib/text';
import type { CardInit } from '@/stores/srs';
import type { Exercise, LessonPack, Option } from '@/types';

const REVIEW_LENGTH = 14;

function choices(right: string, pool: string[], n = 4): { options: Option[]; answer: number } {
  const all = shuffle([right, ...sampleN([...new Set(pool)].filter((x) => x !== right), n - 1)]);
  return { options: all.map((text) => ({ text })), answer: all.indexOf(right) };
}

export function buildTopic(p: LessonPack): Exercise[] {
  const out: Exercise[] = [];
  const meanings = p.words.map((w) => w.meaning);
  const texts = p.words.map((w) => w.text);
  for (let i = 0; i < p.words.length; i += 3) {
    const part = p.words.slice(i, i + 3);
    out.push(...part.map((w): Exercise => ({ type: 'flash', front: w.text, reading: w.reading, back: w.meaning })));
    out.push(...shuffle(part).map((w, k): Exercise => (k % 2
      ? { type: 'listen', audio: w.text, prompt: 'What do you hear?', ...choices(w.text, texts), tip: `${w.text} = ${w.meaning}` }
      : { type: 'mcq', prompt: 'What does this mean?', target: w.text, say: w.text, ...choices(w.meaning, meanings) })));
  }
  out.push({ type: 'match', pairs: sampleN(p.words, 5).map((w) => ({ left: w.text, right: w.meaning })) });
  out.push({ type: 'note', title: p.note.title, text: p.note.text, examples: p.sentences.slice(0, 2).map(({ text, translation }) => ({ text, translation })) });
  const translations = p.sentences.map((s) => s.translation);
  const tiles = p.sentences.flatMap((s) => s.words);
  p.sentences.forEach((s, i) => {
    if (i === p.sentences.length - 1) out.push({ type: 'speak', text: s.text, reading: s.reading, translation: s.translation });
    else if (i % 2 || s.words.length < 2) out.push({ type: 'listen', audio: s.text, prompt: 'What does this mean?', ...choices(s.translation, translations, 3) });
    else out.push({ type: 'build', prompt: s.translation, answer: s.words, tiles: shuffle([...s.words, ...sampleN([...new Set(tiles)].filter((w) => !s.words.includes(w)), 2)]) });
  });
  for (const b of p.blanks) {
    const options = shuffle(b.options);
    out.push({ type: 'fill', before: b.before, after: b.after, options, answer: options.indexOf(b.options[0]), translation: b.translation });
  }
  return out;
}

/** A checkpoint: a mix of everything graded in the chapter's lessons. */
export const buildCheckpoint = (packs: LessonPack[]): Exercise[] => sampleN(packs.flatMap(buildTopic).filter((e) => e.type !== 'flash' && e.type !== 'note'), REVIEW_LENGTH);

export const topicCards = (p: LessonPack, id: string, lang: string, level: string): CardInit[] =>
  p.words.map((w, i) => ({ id: `word:${id}:${i}`, kind: 'word', lang, level, front: w.text, reading: w.reading || w.text, back: w.meaning }));
