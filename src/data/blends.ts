import type { L10n } from '@/types';

/**
 * Words to practise blending: say each part slowly, then run them together.
 * Parts are syllables a voice can read on their own (whole kana, hangul blocks and hanzi; for English, words that make a compound).
 * `readings` gives the romanisation under each part when the script needs one.
 */
export interface Blend { parts: string[]; readings?: string[]; meaning: L10n }

const w = (parts: string, en: string, es: string, readings?: string): Blend => ({ parts: parts.split('·'), ...(readings && { readings: readings.split('·') }), meaning: { en, es } });

const BLENDS: Record<string, Blend[]> = {
  de: [w('Ma·ma', 'mum', 'mamá'), w('Schu·le', 'school', 'escuela'), w('Kaf·fee', 'coffee', 'café'), w('Ba·na·ne', 'banana', 'plátano'), w('Te·le·fon', 'telephone', 'teléfono'), w('Scho·ko·la·de', 'chocolate', 'chocolate')],
  es: [w('ca·sa', 'house', 'casa'), w('ga·to', 'cat', 'gato'), w('pe·rro', 'dog', 'perro'), w('pla·ya', 'beach', 'playa'), w('ma·ña·na', 'tomorrow', 'mañana'), w('cho·co·la·te', 'chocolate', 'chocolate')],
  fr: [w('ma·man', 'mum', 'mamá'), w('mer·ci', 'thank you', 'gracias'), w('bon·jour', 'hello', 'hola'), w('cho·co·lat', 'chocolate', 'chocolate'), w('pa·pil·lon', 'butterfly', 'mariposa'), w('bou·lan·ge·rie', 'bakery', 'panadería')],
  it: [w('ca·sa', 'house', 'casa'), w('gra·zie', 'thank you', 'gracias'), w('piz·za', 'pizza', 'pizza'), w('a·mi·co', 'friend', 'amigo'), w('ge·la·to', 'ice cream', 'helado'), w('ba·na·na', 'banana', 'plátano')],
  pt: [w('ca·sa', 'house', 'casa'), w('ca·fé', 'coffee', 'café'), w('a·mi·go', 'friend', 'amigo'), w('sa·pa·to', 'shoe', 'zapato'), w('ba·na·na', 'banana', 'plátano'), w('o·bri·ga·do', 'thank you', 'gracias')],
  en: [w('sun·set', 'sunset', 'atardecer'), w('cup·cake', 'cupcake', 'magdalena'), w('rain·bow', 'rainbow', 'arcoíris'), w('foot·ball', 'football', 'fútbol'), w('pan·cake', 'pancake', 'tortita'), w('but·ter·fly', 'butterfly', 'mariposa')],
  ja: [w('す·し', 'sushi', 'sushi', 'su·shi'), w('ね·こ', 'cat', 'gato', 'ne·ko'), w('さ·く·ら', 'cherry blossom', 'flor de cerezo', 'sa·ku·ra'), w('と·も·だ·ち', 'friend', 'amigo', 'to·mo·da·chi'), w('ひ·ら·が·な', 'hiragana', 'hiragana', 'hi·ra·ga·na'), w('あ·り·が·と·う', 'thank you', 'gracias', 'a·ri·ga·to·u')],
  ko: [w('한·국', 'Korea', 'Corea', 'han·guk'), w('김·치', 'kimchi', 'kimchi', 'gim·chi'), w('사·랑', 'love', 'amor', 'sa·rang'), w('친·구', 'friend', 'amigo', 'chin·gu'), w('학·교', 'school', 'escuela', 'hak·gyo'), w('감·사·합·니·다', 'thank you', 'gracias', 'gam·sa·ham·ni·da')],
  zh: [w('你·好', 'hello', 'hola', 'nǐ·hǎo'), w('谢·谢', 'thank you', 'gracias', 'xiè·xie'), w('中·国', 'China', 'China', 'zhōng·guó'), w('朋·友', 'friend', 'amigo', 'péng·you'), w('老·师', 'teacher', 'profesor', 'lǎo·shī'), w('再·见', 'goodbye', 'adiós', 'zài·jiàn')],
};

/** Blending practice for a language, or none. */
export const getBlends = (lang: string): Blend[] => BLENDS[lang] ?? [];
