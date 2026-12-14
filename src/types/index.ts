/** Domain model. Content types mirror the JSON in src/data; user types mirror the stores and the SQLite schema. */

/** Text keyed by explanation language. English is always present; others are optional. */
export type L10n = { en: string } & Partial<Record<string, string>>;

export interface AudioFields {
  /** Path relative to the audio CDN / bundled clip map. null or absent = use TTS. */
  audio_normal?: string | null;
  audio_slow?: string | null;
}

export interface Language {
  id: string; // ISO 639-1
  name: string;
  nativeName: string;
  flag: string;
  locale: string; // BCP-47, used for TTS and speech recognition
  rtl?: boolean;
  levels: string[];
}

export interface Stroke { d: string; len: number; pts: [number, number][] }
export interface Glyph { scale: number; dx: number; dy: number; strokes: Stroke[] }
export interface Example { text: string; romaji: string; en: string | L10n }

export interface Character extends AudioFields {
  id: string;
  script: string;
  text: string;
  romaji: string;
  /** How a Latin letter's name is pronounced, in IPA; the chart shows it in brackets. */
  ipa?: string;
  group: string;
  row: string;
  col: number;
  mnemonic: string | L10n;
  /** What to speak aloud, when the character alone isn't pronounceable. */
  say?: string;
  similar: string[];
  examples: Example[];
  glyphs: Glyph[];
}

export interface Script {
  id: string;
  name: string;
  sample: string;
  groups: { id: string; label: string; columns: number }[];
  characters: Character[];
}

export interface KanjiItem extends AudioFields {
  id: string;
  text: string;
  meaning: L10n;
  on: string;
  kun: string;
  compounds: { text: string; reading: string; en: string }[];
  level: string;
  glyphs: Glyph[];
}

export interface VocabItem extends AudioFields {
  id: string;
  text: string;
  reading: string;
  meaning: L10n;
  pos: string;
  level: string;
  /** Sentence id used as the example. */
  example?: string;
}

/**
 * `jp` is the sentence in the target language, annotated: tokens separated by spaces, readings in brackets:
 * "私[わたし] は 学生[がくせい] です 。" Languages written with spaces mark them with a no-break space token.
 */
export interface Sentence extends AudioFields { id: string; jp: string; translations: L10n }

export interface GrammarPoint {
  id: string;
  title: string;
  meaning: L10n;
  explanation: L10n;
  /** Sentence ids. */
  examples: string[];
  tip: L10n;
  level: string;
}

export interface DialogueLine { speaker: string; sentence: string; yourTurn?: boolean }
export interface Dialogue { id: string; title: L10n; scene: L10n; lines: DialogueLine[] }

export type LessonType = 'alphabet' | 'grammar' | 'vocab' | 'conversation' | 'kanji' | 'politeness' | 'review' | 'topic';

export interface Lesson {
  id: string;
  type: LessonType;
  title: string;
  minutes: number;
  script?: string;
  rows?: string[];
  grammar?: string;
  vocab?: string[];
  dialogue?: string;
  kanji?: string[];
  /** What an AI-written lesson is about. */
  topic?: string;
  icon?: string;
  /** Review checkpoints draw exercises from these lessons. */
  from?: string[];
  /** Hand-written exercises, appended to the generated ones. */
  exercises?: Exercise[];
}

export interface Unit { id: string; day: number; level: string; title: string; subtitle: string; free: boolean; lessons: Lesson[] }

export interface Course {
  id: string;
  language: string;
  title: string;
  units: Unit[];
  grammar: GrammarPoint[];
  vocab: VocabItem[];
  sentences: Sentence[];
  dialogues: Dialogue[];
}

interface Base {
  /** Short rule shown in the feedback sheet. */
  tip?: string;
  /** Language being practised. Set on saved mistakes; older ones without it are Japanese. */
  lang?: string;
  /** Content id (vocab, char, kanji, grammar) this exercise tests. Drives SRS and mastery. */
  ref?: string;
}
export interface Option { text: string; speak?: string }

export type Exercise =
  | (Base & { type: 'mcq'; prompt: string; target?: string; options: Option[]; answer: number; say?: string })
  | (Base & { type: 'listen'; audio: string; options: Option[]; answer: number; prompt?: string })
  | (Base & { type: 'listenType'; audio: string; accept: string[]; hint?: string })
  | (Base & { type: 'build'; prompt: string; answer: string[]; tiles: string[] })
  | (Base & { type: 'fill'; before: string; after: string; options: string[]; answer: number; translation: string })
  | (Base & { type: 'match'; pairs: { left: string; right: string }[] })
  | (Base & { type: 'flash'; front: string; reading?: string; back: string })
  | (Base & { type: 'speak'; text: string; reading: string; translation: string })
  | (Base & { type: 'dialogue'; dialogueId: string })
  | (Base & { type: 'kanji'; kanjiId: string })
  | (Base & { type: 'trace'; charId: string; blind?: boolean })
  | (Base & { type: 'showChar'; charId: string })
  | (Base & { type: 'explain'; grammarId: string })
  | (Base & { type: 'note'; title: string; text: string; examples: { text: string; translation: string }[] });

// ---------- User data ----------
export type Rating = 1 | 2 | 3 | 4; // Again, Hard, Good, Easy
export type CardKind = 'char' | 'word' | 'kanji' | 'grammar';

export interface SRSCard {
  id: string;
  kind: CardKind;
  lang: string;
  level: string;
  deck: 'course' | 'saved';
  front: string;
  reading: string;
  back: string;
  state: 'new' | 'learning' | 'review';
  due: number; // epoch ms
  stability: number; // days
  difficulty: number; // 1..10
  reps: number;
  lapses: number;
  lastReview: number | null;
}

export interface SavedWord { id: string; lang: string; text: string; reading: string; translation: string; createdAt: number }
export interface StreakDay { xp: number; minutes: number; reviews: number; tested: number; recalled: number; frozen?: boolean }
export interface LessonProgress { completedAt: number; bestAccuracy: number; times: number }
export interface CharMastery { seen: number; score: number } // score 0..1, exponential moving average
export interface ChatMessage { id: string; thread: string; role: 'user' | 'assistant'; text: string; at: number; error?: boolean }

export interface UserProgress {
  xp: number;
  lessons: Record<string, LessonProgress>;
  days: Record<string, StreakDay>;
  mastery: Record<string, CharMastery>;
  mistakes: Exercise[];
  achievements: Record<string, number>; // id -> unlocked at
  freezes: number;
}
export interface Achievement { id: string; icon: string; title: string; description: string }

export interface TranslationResult {
  text: string;
  reading: string;
  translation: string;
  pos: string;
  meanings: string[];
  examples: { text: string; translation: string }[];
  source: 'dictionary' | 'ai';
}

/** An AI-written lesson. The right option of each blank comes first. */
export interface LessonPack {
  words: { text: string; reading: string; meaning: string }[];
  note: { title: string; text: string };
  sentences: { text: string; reading: string; translation: string; words: string[] }[];
  blanks: { before: string; after: string; options: string[]; translation: string }[];
}
