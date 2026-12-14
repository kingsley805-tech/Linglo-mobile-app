/** Kana helpers: katakana to hiragana and Hepburn-style romaji, so content only needs to store kana readings. */
const BASE: Record<string, string> = {};
const add = (kana: string, romaji: string) => [...kana].forEach((k, i) => (BASE[k] = romaji.split(' ')[i]));
add('あいうえお', 'a i u e o'); add('かきくけこ', 'ka ki ku ke ko'); add('さしすせそ', 'sa shi su se so');
add('たちつてと', 'ta chi tsu te to'); add('なにぬねの', 'na ni nu ne no'); add('はひふへほ', 'ha hi fu he ho');
add('まみむめも', 'ma mi mu me mo'); add('やゆよ', 'ya yu yo'); add('らりるれろ', 'ra ri ru re ro'); add('わをん', 'wa o n');
add('がぎぐげご', 'ga gi gu ge go'); add('ざじずぜぞ', 'za ji zu ze zo'); add('だぢづでど', 'da ji zu de do');
add('ばびぶべぼ', 'ba bi bu be bo'); add('ぱぴぷぺぽ', 'pa pi pu pe po'); add('ぁぃぅぇぉ', 'a i u e o');
const GLIDE: Record<string, string> = { ゃ: 'ya', ゅ: 'yu', ょ: 'yo' };

export const toHiragana = (s: string) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 96));
export const hasKanji = (s: string) => /[㐀-鿿々]/.test(s);

export function toRomaji(input: string) {
  const s = toHiragana(input);
  let out = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === 'っ') {
      const next = BASE[s[i + 1]];
      if (next) out += next.startsWith('ch') ? 't' : next[0];
    } else if (GLIDE[c] && out) {
      const g = GLIDE[c];
      if (/(sh|ch|j)i$/.test(out)) out = out.slice(0, -1) + g[1];
      else if (out.endsWith('i')) out = out.slice(0, -1) + g;
      else out += g;
    } else if (c === 'ー') {
      out += out.at(-1) ?? '';
    } else out += BASE[c] ?? input[i];
  }
  return out;
}

const PARTICLE: Record<string, string> = { は: 'wa', へ: 'e', を: 'o' };
/** Romaji for a token; standalone は/へ/を are read as particles. */
export const tokenRomaji = (token: string, reading?: string) => PARTICLE[token] ?? toRomaji(reading || token);
