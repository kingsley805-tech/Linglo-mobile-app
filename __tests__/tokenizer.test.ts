import { parseAnnotated, plain, readingOf, tokenize } from '@/lib/tokenizer';

const lex = new Set(['私', 'は', '学生', 'です', 'これ', 'の', '本']);
const words = (s: string, lang: string, l = lex) => tokenize(s, lang, l).filter((t) => t.isWord).map((t) => t.text);

describe('tokenizer', () => {
  it('splits Japanese by longest lexicon match', () => {
    expect(words('私は学生です。', 'ja')).toEqual(['私', 'は', '学生', 'です']);
    expect(words('大学生', 'ja', new Set(['大学', '大学生', '生']))).toEqual(['大学生']);
  });
  it.each([
    ['私は学生です。', 'ja'], ['東京へ行きますか？', 'ja'], ['¿Cómo estás, María?', 'es'], ['저는 학생이에요.', 'ko'],
    ['مرحبا بك', 'ar'], ['我是学生。', 'zh'], ['', 'ja'], ['😀本😀', 'ja'],
  ])('never loses text: %s', (s, lang) => {
    const toks = tokenize(s, lang, lex);
    expect(toks.map((t) => t.text).join('')).toBe(s);
    for (const t of toks) expect(s.slice(t.start, t.start + t.text.length)).toBe(t.text);
  });
  it('marks punctuation as not tappable', () => {
    expect(tokenize('本。', 'ja', lex).map((t) => t.isWord)).toEqual([true, false]);
  });
  it('does not cut a particle out of an unknown hiragana word', () => {
    expect(tokenize('こはる', 'ja', new Set(['は'])).map((t) => t.text)).not.toEqual(['こ', 'は', 'る']);
  });
  it('falls back to script runs when Intl.Segmenter is missing (Hermes)', () => {
    const original = Intl.Segmenter;
    Object.defineProperty(Intl, 'Segmenter', { value: undefined, configurable: true, writable: true });
    try {
      expect(words('カメラを買う', 'ja', new Set(['を']))).toEqual(['カメラ', 'を', '買う']);
    } finally {
      Object.defineProperty(Intl, 'Segmenter', { value: original, configurable: true, writable: true });
    }
  });
  it('splits spaced languages on words, keeping apostrophes', () => {
    expect(words("L'ami n'est pas là.", 'fr')).toEqual(["L'ami", "n'est", 'pas', 'là']);
  });
  it('parses annotated sentences', () => {
    const s = '私[わたし] は 学生[がくせい] です 。';
    expect(plain(s)).toBe('私は学生です。');
    expect(readingOf(s)).toBe('わたしはがくせいです。');
    expect(parseAnnotated(s)[2]).toMatchObject({ text: '学生', reading: 'がくせい', start: 2, isWord: true });
  });
});
