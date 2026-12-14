/**
 * Content repository. Everything the UI knows about courses comes through here, so the source
 * (bundled JSON, downloaded pack, remote API) can change without touching a screen.
 */
import type { Character, Course, KanjiItem, L10n, Language, Lesson, Script, Unit } from '@/types';
import { hasKanji } from '@/lib/kana';
import { parseAnnotated, plain, readingOf } from '@/lib/tokenizer';
import ar from './courses/ar.json';
import de from './courses/de.json';
import en from './courses/en.json';
import es from './courses/es.json';
import fr from './courses/fr.json';
import it from './courses/it.json';
import jaCourse from './courses/ja.json';
import ko from './courses/ko.json';
import pt from './courses/pt.json';
import zh from './courses/zh.json';
import kanjiJa from './kanji-ja.json';
import languagesJson from './languages.json';
import lexiconJa from './lexicon-ja.json';
import essentialsJson from './essentials.json';
import jaScripts from './scripts/ja.json';
import { courseLevels, topicUnits } from './syllabus';

/** Languages people can read explanations in. */
export const nativeLanguages = [
  ['en', 'English', '🇬🇧'], ['es', 'Español', '🇪🇸'], ['fr', 'Français', '🇫🇷'], ['de', 'Deutsch', '🇩🇪'], ['pt', 'Português', '🇧🇷'],
  ['it', 'Italiano', '🇮🇹'], ['hi', 'हिन्दी', '🇮🇳'], ['id', 'Bahasa Indonesia', '🇮🇩'], ['vi', 'Tiếng Việt', '🇻🇳'], ['zh', '中文', '🇨🇳'], ['ko', '한국어', '🇰🇷'], ['ar', 'العربية', '🇸🇦'],
].map(([id, name, flag]) => ({ id, name, flag }));

/** Course files written by scripts/build-courses.mjs. To add a language: build its file, import it above and list it here. */
interface Pack { course: Course; scripts: Script[]; glossary: string[][] }
const packs = { ko, es, fr, de, zh, it, pt, ar, en } as unknown as Record<string, Pack>;
const courses: Record<string, Course> = { ja: jaCourse as unknown as Course };
const scripts: Record<string, Script[]> = { ja: jaScripts.scripts as unknown as Script[] };
for (const [id, p] of Object.entries(packs)) { courses[id] = p.course; scripts[id] = p.scripts; }
/** Hand-written chapters for every level, after each first course. See scripts/build-essentials.mjs. */
interface Essentials { units: Unit[]; vocab: Course['vocab']; sentences: Course['sentences']; grammar: Course['grammar']; glossary: string[][] }
const essentials = essentialsJson as unknown as Record<string, Essentials>;
for (const [id, c] of Object.entries(courses)) {
  const e = essentials[id];
  const levels = courseLevels(id).map((l) => l.level);
  // The first course is all first level; the written chapters of a level come next, then its AI-written ones.
  const before = (level: string) => (level === levels[0] ? c.units.length : 0);
  const written = (level: string) => (e?.units ?? []).filter((u) => u.level === level).map((u, i) => ({ ...u, day: before(level) + i + 1 }));
  const ai = topicUnits(id, (level) => before(level) + written(level).length);
  courses[id] = {
    ...c,
    units: [...c.units, ...levels.flatMap((level) => [...written(level), ...ai.filter((u) => u.level === level)])],
    vocab: [...c.vocab, ...(e?.vocab ?? [])], sentences: [...c.sentences, ...(e?.sentences ?? [])], grammar: [...c.grammar, ...(e?.grammar ?? [])],
  };
}

/** Every language with a course. Its levels are the ones the course covers. */
export const languages = (languagesJson as Omit<Language, 'levels'>[]).map((l): Language => ({ ...l, levels: [...new Set(courses[l.id].units.map((u) => u.level))] }));
export const languageById = (id: string) => languages.find((l) => l.id === id) ?? languages[0];
/** Written without spaces between words. */
export const unspaced = (lang: string) => lang === 'ja' || lang === 'zh';

/**
 * Languages a course can be explained in: anything but itself. English words fall back to English where a translation
 * is missing, so the English course is limited to languages its words are translated into.
 */
export const explainLanguages = (target: string) => nativeLanguages.filter((l) => l.id !== target && (target !== 'en' || l.id in courses));
/** Settings for starting a language. Moves the explanations to another language if they'd be in the one being learned. */
export function startLanguage(targetLang: string, nativeLang: string) {
  const ok = explainLanguages(targetLang).some((l) => l.id === nativeLang);
  return { targetLang, level: languageById(targetLang).levels[0], nativeLang: ok ? nativeLang : targetLang === 'en' ? 'es' : 'en' };
}

const EMPTY: Course = { id: '', language: '', title: '', units: [], grammar: [], vocab: [], sentences: [], dialogues: [] };
export const getCourse = (lang: string): Course => courses[lang] ?? EMPTY;
export const getScripts = (lang: string): Script[] => scripts[lang] ?? [];
export const kanjiItems = kanjiJa as unknown as KanjiItem[];

const index = <T extends { id: string }>(xs: T[]) => new Map(xs.map((x) => [x.id, x]));
const all = Object.values(courses);
const chars = index(Object.values(scripts).flat().flatMap((s) => s.characters));
const kanji = index(kanjiItems);
const vocab = index(all.flatMap((c) => c.vocab));
const grammar = index(all.flatMap((c) => c.grammar));
const sentences = index(all.flatMap((c) => c.sentences));
const dialogues = index(all.flatMap((c) => c.dialogues));
const lessons = new Map(all.flatMap((c) => c.units.flatMap((unit) => unit.lessons.map((lesson): [string, { lesson: Lesson; unit: Unit; course: Course }] => [lesson.id, { lesson, unit, course: c }]))));

export const getChar = (id: string): Character | undefined => chars.get(id);
export const getKanji = (id: string) => kanji.get(id);
export const getVocab = (id: string) => vocab.get(id);
export const getGrammar = (id: string) => grammar.get(id);
export const getSentence = (id: string) => sentences.get(id);
export const getDialogue = (id: string) => dialogues.get(id);
export const getLesson = (id: string) => lessons.get(id);
export const charsForLesson = (l: Lesson, lang: string) =>
  getScripts(lang).find((s) => s.id === l.script)?.characters.filter((c) => l.rows?.includes(c.row)) ?? [];

/** Text in the learner's explanation language, English otherwise. */
export const pickL10n = (t: L10n | string, lang: string) => (typeof t === 'string' ? t : t[lang] ?? t.en);
/** What to say aloud for a content id, e.g. a letter's name; `text` itself otherwise. */
export const spoken = (ref: string | undefined, text: string) => (ref && chars.get(ref)?.say) || text;

/** Hand-written exercises quote sentence translations in English; this finds the same sentence in the learner's language. */
const byEnglish = new Map(all.flatMap((c) => c.sentences.map((s): [string, L10n] => [s.translations.en, s.translations])));
export const localizeEnglish = (en: string, lang: string) => { const t = byEnglish.get(en); return t ? pickL10n(t, lang) : en; };

// ---------- Offline dictionary ----------
export interface DictEntry { text: string; reading: string; meaning: string; pos: string; example?: string; l10n?: L10n }
const en_ = (m: string | L10n) => (typeof m === 'string' ? { meaning: m } : { meaning: m.en, l10n: m });

/** Words are looked up per language: "pan" must never find its way from Spanish into Italian. */
function buildDict(lang: string) {
  const dict = new Map<string, DictEntry>();
  const put = (e: DictEntry) => { const k = e.text.toLowerCase(); if (!dict.has(k)) dict.set(k, e); };
  const course = getCourse(lang);
  const letters = getScripts(lang).flatMap((s) => s.characters);
  const kanjis = lang === 'ja' ? kanjiItems : [];
  for (const v of course.vocab) put({ text: v.text, reading: v.reading, meaning: v.meaning.en, pos: v.pos, example: v.example, l10n: v.meaning });
  if (lang === 'ja') for (const [text, reading, meaning, pos] of lexiconJa) put({ text, reading: reading || text, meaning, pos });
  // The English course's glossary is in Spanish, since an English meaning would only repeat the word.
  for (const [text, reading, meaning] of [...(packs[lang]?.glossary ?? []), ...(essentials[lang]?.glossary ?? [])]) put({ text, reading, pos: 'word', ...(lang === 'en' ? en_({ en: text, es: meaning }) : { meaning }) });
  for (const c of letters) for (const e of c.examples) put({ text: e.text, reading: lang === 'ja' ? e.text : e.romaji, pos: 'word', ...en_(e.en) });
  for (const k of kanjis) for (const c of k.compounds) put({ text: c.text, reading: c.reading, meaning: c.en, pos: 'noun' });
  for (const s of course.sentences) {
    const e = { reading: readingOf(s.jp), meaning: s.translations.en, pos: 'sentence', l10n: s.translations };
    put({ text: plain(s.jp), ...e });
    put({ text: plain(s.jp).replace(/[。、]+$/, ''), ...e });
  }
  for (const k of kanjis) put({ text: k.text, reading: k.kun.replace(/\(.*\)/, ''), meaning: k.meaning.en, pos: 'kanji', l10n: k.meaning });
  if (lang === 'ja') for (const c of letters) put({ text: c.text, reading: c.text, meaning: `the sound "${c.romaji}"`, pos: 'character' });
  return dict;
}
const memo = <T,>(make: (lang: string) => T) => { const m = new Map<string, T>(); return (lang: string): T => { if (!m.has(lang)) m.set(lang, make(lang)); return m.get(lang)!; }; };
const dictFor = memo(buildDict);

export const lookup = (text: string, lang: string) => { const d = dictFor(lang); const k = text.trim().toLowerCase(); return d.get(k) ?? d.get(k.replace(/^[¿¡]+|[。、？！.,?!؟،]+$/g, '')); };
/** Words the tokenizer should keep whole. Only languages written without spaces need them. */
export const lexicon = memo((lang): ReadonlySet<string> => new Set(!unspaced(lang) ? [] : [
  ...[...dictFor(lang).values()].filter((d) => d.pos !== 'sentence' && d.pos !== 'character' && (d.text.length > 1 || d.pos === 'particle' || hasKanji(d.text))).map((d) => d.text),
  ...getCourse(lang).sentences.flatMap((s) => parseAnnotated(s.jp).filter((t) => t.isWord).map((t) => t.text)),
]));
