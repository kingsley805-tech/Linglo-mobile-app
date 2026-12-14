import { toHiragana } from './kana';

export function levenshtein(a: string, b: string) {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}

/** Case, punctuation, spacing and kana-type insensitive form. */
export const normalize = (s: string) => toHiragana(s.normalize('NFKC').toLowerCase()).replace(/[^\p{L}\p{M}\p{N}ー]/gu, '');

/** 0..100 similarity of what was heard to the best of the accepted forms (e.g. kanji and kana spellings). */
export function pronunciationScore(heard: string, accepted: string[]) {
  const h = normalize(heard);
  if (!h) return 0;
  const scores = accepted.map((a) => {
    const n = normalize(a);
    return 1 - levenshtein(h, n) / Math.max(h.length, n.length, 1);
  });
  return Math.round(100 * Math.max(...scores));
}

export function shuffle<T>(xs: readonly T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export const sampleN = <T,>(xs: readonly T[], n: number) => shuffle(xs).slice(0, n);
