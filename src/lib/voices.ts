/** Choosing a text-to-speech voice. The rule: the right language or nothing, never an unrelated voice. */
export interface Voice { id: string; name: string; lang: string; enhanced?: boolean }

/** Three-letter and macro-language codes some speech engines report instead of the usual two letters. */
const ALIAS: Record<string, string> = { jpn: 'ja', kor: 'ko', spa: 'es', fra: 'fr', fre: 'fr', deu: 'de', ger: 'de', zho: 'zh', chi: 'zh', cmn: 'zh', ita: 'it', por: 'pt', ara: 'ar', arb: 'ar', eng: 'en' };

const parts = (tag: string) => tag.replace(/_/g, '-').toLowerCase().split('-');
export const baseLang = (tag: string) => { const [a] = parts(tag); return ALIAS[a] ?? a; };
/** Hong Kong voices are labelled Chinese but speak Cantonese, which the Mandarin course must not use. */
const isCantonese = (tag: string) => baseLang(tag) === 'yue' || (baseLang(tag) === 'zh' && parts(tag).includes('hk'));
/** Apple's joke voices (Bells, Zarvox…) and its older synthetic ones. */
const NOVELTY = /com\.apple\.(speech\.synthesis|eloquence)/;

/** Voices that speak a locale's language, best first. */
export function voicesFor(voices: readonly Voice[], locale: string): Voice[] {
  const want = baseLang(locale);
  const exact = parts(locale).join('-');
  const score = (v: Voice) => (parts(v.lang).join('-') === exact ? 4 : 0) + (v.enhanced ? 1 : 0) - (NOVELTY.test(v.id) ? 8 : 0) - (/-network$/.test(v.id) ? 2 : 0);
  return voices.filter((v) => baseLang(v.lang) === want && !isCantonese(v.lang)).sort((a, b) => score(b) - score(a));
}

/** Speech engines cut off or refuse very long text, so it is spoken a few sentences at a time. */
export function speechChunks(text: string, max = 180): string[] {
  const out: string[] = [];
  for (const s of text.split(/(?<=[.!?。！？؟\n])/)) {
    const last = out.at(-1);
    if (last !== undefined && last.length + s.length <= max) out[out.length - 1] = last + s;
    else out.push(s);
  }
  return out.map((s) => s.trim()).filter(Boolean);
}
