import { getSentence, lookup, pickL10n } from '@/data';
import { docRepo } from '@/db';
import { plain, readingOf } from '@/lib/tokenizer';
import type { TranslationResult } from '@/types';
import { ai, aiEnabled } from './ai';

const cacheId = (text: string, lang: string, native: string) => `tr:${lang}:${native}:${text}`;

function fromDictionary(text: string, lang: string, native: string): TranslationResult | null {
  const d = lookup(text, lang);
  if (!d) return null;
  const ex = d.example ? getSentence(d.example) : undefined;
  const meaning = d.l10n ? pickL10n(d.l10n, native) : d.meaning;
  const parts = meaning.split(/[;,]\s*/);
  return {
    text, reading: d.reading, translation: meaning, pos: d.pos, meanings: parts.length > 1 ? parts : [],
    examples: ex ? [{ text: plain(ex.jp), translation: pickL10n(ex.translations, native) }] : [], source: 'dictionary',
  };
}

/** Saved result, then AI, then the built-in dictionary. Where the dictionary has the learner's language it comes first: it is instant and free. */
export async function translate(text: string, sentence: string, lang: string, native: string): Promise<TranslationResult> {
  const id = cacheId(text, lang, native);
  const hit = docRepo.get(id);
  if (hit) return JSON.parse(hit.payload) as TranslationResult;
  const local = fromDictionary(text, lang, native);
  if (local && (native === 'en' || lookup(text, lang)?.l10n?.[native] || !aiEnabled)) return local;
  try {
    const result: TranslationResult = { ...(await ai.translate(text, sentence, lang, native)), text, source: 'ai' };
    docRepo.upsert({ id, kind: 'translation', payload: JSON.stringify(result), at: Date.now() });
    return result;
  } catch (e) {
    if (local) return local;
    throw e;
  }
}

/** Reading of a whole known sentence, for the sheet header. */
export const knownReading = (sentenceId: string) => {
  const s = getSentence(sentenceId);
  return s ? readingOf(s.jp) : '';
};

/** Lesson copy in the learner's language, translated once and cached. Falls back to English. */
export async function localize(text: string, native: string) {
  if (native === 'en' || !aiEnabled) return text;
  const id = `l10n:${native}:${text}`;
  const hit = docRepo.get(id);
  if (hit) return hit.payload;
  const out = (await ai.localize(text, native)).text;
  docRepo.upsert({ id, kind: 'translation', payload: out, at: Date.now() });
  return out;
}
