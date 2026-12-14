/**
 * Splits text into tappable tokens. Invariant: joining every token's `text` gives back the input.
 *  - ja/zh: longest match against a lexicon, then Intl.Segmenter where the JS engine has it, then script-boundary runs.
 *  - everything else: words and the gaps between them.
 * A server-side tokenizer can replace this: callers only depend on Token[].
 */
export interface Token { text: string; start: number; isWord: boolean; reading?: string }

const WORD = /[\p{L}\p{M}\p{N}]+(?:['’-][\p{L}\p{M}\p{N}]+)*/gu;
const IS_WORD = /[\p{L}\p{N}]/u;
const MAX_WORD = 14;

type Cls = 'kanji' | 'hira' | 'kata' | 'other' | 'punct';
function classOf(ch: string): Cls {
  if (/[㐀-鿿々]/.test(ch)) return 'kanji';
  if (/[ぁ-ゖ]/.test(ch)) return 'hira';
  if (/[ァ-ヶー]/.test(ch)) return 'kata';
  return IS_WORD.test(ch) ? 'other' : 'punct';
}

function segmentUnknown(run: string, lang: string): string[] {
  const Seg = (Intl as { Segmenter?: typeof Intl.Segmenter }).Segmenter;
  if (Seg) return [...new Seg(lang, { granularity: 'word' }).segment(run)].map((s) => s.segment);
  const out: string[] = [];
  let prev: Cls | null = null;
  for (const ch of run) {
    const c = classOf(ch);
    // okurigana: hiragana after kanji stays attached to it
    if (out.length && (c === prev || (c === 'hira' && prev === 'kanji'))) out[out.length - 1] += ch;
    else out.push(ch);
    prev = c;
  }
  return out;
}

function tokenizeCJK(text: string, lang: string, lexicon: ReadonlySet<string>): string[] {
  const out: string[] = [];
  let unknown = '';
  const flush = () => {
    if (unknown) out.push(...segmentUnknown(unknown, lang));
    unknown = '';
  };
  let i = 0;
  while (i < text.length) {
    let match = '';
    for (let n = Math.min(MAX_WORD, text.length - i); n > 0; n--) {
      const cand = text.slice(i, i + n);
      if (!lexicon.has(cand)) continue;
      // A one-kana match in the middle of unknown hiragana is more likely part of a word than a particle.
      if (n === 1 && unknown && classOf(cand) === 'hira' && classOf(unknown.at(-1)!) === 'hira') continue;
      match = cand;
      break;
    }
    if (match) {
      flush();
      out.push(match);
      i += match.length;
      continue;
    }
    const ch = String.fromCodePoint(text.codePointAt(i)!);
    if (classOf(ch) === 'punct') {
      flush();
      out.push(ch);
    } else unknown += ch;
    i += ch.length;
  }
  flush();
  return out;
}

export function tokenize(text: string, lang: string, lexicon: ReadonlySet<string> = new Set()): Token[] {
  let parts: string[] = [];
  if (lang === 'ja' || lang === 'zh') parts = tokenizeCJK(text, lang, lexicon);
  else {
    let last = 0;
    for (const m of text.matchAll(WORD)) {
      if (m.index > last) parts.push(text.slice(last, m.index));
      parts.push(m[0]);
      last = m.index + m[0].length;
    }
    if (last < text.length) parts.push(text.slice(last));
  }
  let start = 0;
  return parts.map((p) => {
    const t = { text: p, start, isWord: IS_WORD.test(p) };
    start += p.length;
    return t;
  });
}

/** Parses authored sentences: "私[わたし] は 学生[がくせい] です 。" */
export function parseAnnotated(src: string): Token[] {
  let start = 0;
  return src.split(' ').filter(Boolean).map((p) => {
    const m = /^(.+?)\[(.+)\]$/.exec(p);
    // A no-break space stands for a real one: between words, or inside a reading.
    const text = (m ? m[1] : p).replace(/\u00a0/g, ' ');
    const t: Token = { text, start, isWord: IS_WORD.test(text), ...(m ? { reading: m[2].replace(/\u00a0/g, ' ') } : {}) };
    start += text.length;
    return t;
  });
}
export const plain = (annotated: string) => parseAnnotated(annotated).map((t) => t.text).join('');
export const readingOf = (annotated: string) => {
  const ts = parseAnnotated(annotated);
  // Pinyin and other romanised readings need spaces, even where the language itself has none.
  const spaced = ts.some((t) => t.reading && /\p{Script=Latin}/u.test(t.reading)) && !ts.some((t) => t.text === ' ');
  return ts.map((t) => t.reading ?? t.text).join(spaced ? ' ' : '');
};
